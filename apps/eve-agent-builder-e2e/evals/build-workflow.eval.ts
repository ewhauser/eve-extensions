import { defineEval } from "eve/evals";

export default defineEval({
  description:
    "Durable PM to implementor to QA workflow resumes, tests with exact-call approval, publishes atomically, and is immediately observable.",
  timeoutMs: 120_000,
  async test(t) {
    const session = await t.session();
    const first = await session.send("BUILD_WORKFLOW_START");
    first.expectOk();
    t.messageIncludes("BUILD_WORKFLOW_ALLOCATED_OK");
    t.calledTool("agent_builder__workflow_allocate", { count: 1 });

    // Eve binds each session to its opening principal. Use a second session
    // to exercise the extension's owner check on the allocated workflow.
    const otherOwnerOptions = { headers: { "x-fixture-principal": "fixture-other" } };
    const otherOwner = await t.session(otherOwnerOptions);
    const ownerSwitch = await otherOwner.send("BUILD_WORKFLOW_OWNER_SWITCH", otherOwnerOptions);
    ownerSwitch.expectOk();
    ownerSwitch.messageIncludes("BUILD_OWNER_SWITCH_ISOLATED_OK");

    const pm = await session.send("BUILD_WORKFLOW_PM");
    pm.expectOk();
    t.messageIncludes("BUILD_PM_HANDOFF_OK");
    pm.event("child.opened", { data: { name: "pm" }, count: 1 });
    pm.calledTool("blocking-pm", { count: 2 });

    const implementor = await session.send("BUILD_WORKFLOW_IMPLEMENTOR");
    implementor.expectOk();
    t.messageIncludes("BUILD_IMPLEMENTOR_HANDOFF_OK");

    const qaTest = await session.send("BUILD_WORKFLOW_QA_TEST");
    qaTest.expectOk();
    t.messageIncludes("BUILD_QA_TEST_REQUEST_OK");

    const testCompleted = await session.send("BUILD_WORKFLOW_TEST");
    testCompleted.expectOk();
    t.messageIncludes("BUILD_TEST_EVIDENCE_OK");
    testCompleted.event("child.opened", { data: { name: "test-runner" }, count: 1 });
    testCompleted.calledTool("blocking-test-runner", { count: 2 });

    const qaApproved = await session.send("BUILD_WORKFLOW_QA_APPROVE");
    qaApproved.expectOk();
    t.messageIncludes("BUILD_QA_APPROVED_OK");
    const workflowAfterTest = qaApproved.events.find(
      (event) =>
        event.type === "call.settled" &&
        event.data.callId === "build-workflow-after-test" &&
        event.data.outcome === "completed",
    );
    if (
      workflowAfterTest?.type !== "call.settled" ||
      !JSON.stringify(workflowAfterTest.data.output).includes(
        '"capabilityId":"fixture.notify.consequential.v1","reason":"disabled"',
      )
    ) {
      throw new Error("OPTIONAL_TEST_OMISSION_NOT_RECORDED");
    }

    const reopened = await session.send("BUILD_WORKFLOW_REOPEN_FOR_EDIT");
    reopened.expectOk();
    t.messageIncludes("BUILD_WORKFLOW_REOPENED_OK");
    t.calledTool("agent_builder__workflow_reopen", { status: "completed", count: 1 });

    const revisedPm = await session.send("BUILD_WORKFLOW_REVISED_PM");
    revisedPm.expectOk();
    t.messageIncludes("BUILD_PM_REVISION_HANDOFF_OK");

    const revisedImplementor = await session.send("BUILD_WORKFLOW_REVISED_IMPLEMENTOR");
    revisedImplementor.expectOk();
    t.messageIncludes("BUILD_IMPLEMENTOR_REVISION_HANDOFF_OK");

    const revisedQaTest = await session.send("BUILD_WORKFLOW_REVISED_QA_TEST");
    revisedQaTest.expectOk();
    t.messageIncludes("BUILD_QA_REVISION_TEST_REQUEST_OK");

    const revisedTest = await session.send("BUILD_WORKFLOW_REVISED_TEST");
    revisedTest.expectOk();
    t.messageIncludes("BUILD_REVISION_TEST_EVIDENCE_OK");

    const revisedApproval = await session.send("BUILD_WORKFLOW_REVISED_QA_APPROVE");
    revisedApproval.expectOk();
    t.messageIncludes("BUILD_QA_REVISION_APPROVED_OK");

    const refused = await session.send("BUILD_WORKFLOW_PUBLISH_WITHOUT_APPROVAL");
    t.messageIncludes("BUILD_PUBLISH_REFUSED_OK");
    refused.calledTool("agent_builder__workflow_publish", { status: "failed", count: 1 });

    const completed = await session.send("BUILD_WORKFLOW_PUBLISH");
    completed.expectOk();
    t.messageIncludes("BUILD_WORKFLOW_PUBLISHED_CURRENT_RUN_OK");
    t.event("child.opened", { data: { name: "pm" }, count: 2 });
    t.calledTool("blocking-pm", { count: 4 });
    t.event("child.opened", { data: { name: "implementor" }, count: 2 });
    t.calledTool("blocking-implementor", { count: 4 });
    t.event("child.opened", { data: { name: "qa" }, count: 4 });
    t.calledTool("blocking-qa", { count: 8 });
    t.event("child.opened", { data: { name: "test-runner" }, count: 2 });
    t.calledTool("blocking-test-runner", { count: 4 });
    t.calledTool("agent_builder__workflow_publish", { status: "completed", count: 1 });
    t.calledTool("agent_builder__agent_get", { count: 1 });
    t.calledTool("agent_builder__prepare_active_run", { count: 1 });
    t.event("child.opened", { data: { name: "active-runner" }, count: 1 });
    t.calledTool("blocking-active-runner", { count: 2 });
    const current = completed.events.find(
      (event) =>
        event.type === "call.settled" &&
        event.data.callId === "build-current-get" &&
        event.data.outcome === "completed",
    );
    if (
      current?.type !== "call.settled" ||
      !JSON.stringify(current.data.output).includes(
        "PR04 revised deterministic workflow and publication witness",
      )
    ) {
      throw new Error("CURRENT_TURN_GET_DID_NOT_OBSERVE_REVISED_VERSION");
    }
    const nextTurn = await session.send("BUILD_WORKFLOW_NEXT_TURN");
    nextTurn.expectOk();
    t.messageIncludes("BUILD_NEXT_TURN_ROSTER_OK");
    t.messageIncludes("Published workflow witness");
    nextTurn.noFailedCalls();
    t.succeeded();
  },
});
