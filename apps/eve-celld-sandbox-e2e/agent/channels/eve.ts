import { UnauthenticatedError, localDev } from "eve/channels/auth";
import { eveChannel } from "eve/channels/eve";

const authenticateLocalDev = localDev();

export default eveChannel({
  auth(request) {
    const token = process.env.EVE_CELLD_FIXTURE_TOKEN;
    if (!token) return authenticateLocalDev(request);
    if (request.headers.get("authorization") !== `Bearer ${token}`) {
      throw new UnauthenticatedError();
    }
    return {
      attributes: {},
      authenticator: "celld-fixture",
      issuer: "eve-celld-sandbox-e2e",
      principalId: "celld-fixture-user",
      principalType: "user",
      subject: "celld-fixture-user",
    };
  },
});
