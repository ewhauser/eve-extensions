# Changelog

## [0.9.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.8.0...eve-openai-connectors-v0.9.0) (2026-12-11)


### Features

* support Eve 1.11.0 ([#156](https://github.com/ewhauser/eve-extensions/issues/156)) ([7d65b3e](https://github.com/ewhauser/eve-extensions/commit/7d65b3e43563092d2ec3c1212d0ccdcb1d1fd627))
* support Eve 1.5.0 ([#153](https://github.com/ewhauser/eve-extensions/issues/153)) ([aa07b31](https://github.com/ewhauser/eve-extensions/commit/aa07b312d796cad3eb11a95b05abf072d1e22cdc))
* support Eve 1.9.0 ([#155](https://github.com/ewhauser/eve-extensions/issues/155)) ([eab631e](https://github.com/ewhauser/eve-extensions/commit/eab631e82c3244331c2cbed495069dc24897bcf2))

## [0.8.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.7...eve-openai-connectors-v0.8.0) (2026-11-21)


### Features

* support Eve 1.1.0 ([#150](https://github.com/ewhauser/eve-extensions/issues/150)) ([2a60e18](https://github.com/ewhauser/eve-extensions/commit/2a60e18c77fc9c42f439e3009f52c36a7a6853bb))

## [0.7.7](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.6...eve-openai-connectors-v0.7.7) (2026-11-06)


### Bug Fixes

* support Eve 0.91.0 across extensions ([#148](https://github.com/ewhauser/eve-extensions/issues/148)) ([fd8591b](https://github.com/ewhauser/eve-extensions/commit/fd8591b5031437ea54ceff43dc541751f084f1ad))

## [0.7.6](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.5...eve-openai-connectors-v0.7.6) (2026-10-30)


### Bug Fixes

* support Eve 0.90.0 across extensions ([09a8060](https://github.com/ewhauser/eve-extensions/commit/09a8060d5c08ed055c1d431f3d3661e7862778b0))

## [0.7.5](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.4...eve-openai-connectors-v0.7.5) (2026-10-23)


### Bug Fixes

* upgrade compatibility to Eve 0.83.0 ([#144](https://github.com/ewhauser/eve-extensions/issues/144)) ([a701bb5](https://github.com/ewhauser/eve-extensions/commit/a701bb537b7ba91223b8254d9efbd9a30e18e68a))

## [0.7.4](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.3...eve-openai-connectors-v0.7.4) (2026-10-16)


### Bug Fixes

* document Eve 0.80.1 compatibility validation ([#142](https://github.com/ewhauser/eve-extensions/issues/142)) ([85830db](https://github.com/ewhauser/eve-extensions/commit/85830db48eef4248abec69afbefc1dfb6754dad5))

## [0.7.3](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.2...eve-openai-connectors-v0.7.3) (2026-10-09)


### Bug Fixes

* upgrade Eve to 0.75.1 and preserve compatibility ([#139](https://github.com/ewhauser/eve-extensions/issues/139)) ([b1f9ac4](https://github.com/ewhauser/eve-extensions/commit/b1f9ac42566929bf932af55e7d5d87e185c3a39a))

## [0.7.2](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.1...eve-openai-connectors-v0.7.2) (2026-10-06)


### Bug Fixes

* **openai-connectors:** restore mounted projection hooks ([#135](https://github.com/ewhauser/eve-extensions/issues/135)) ([f6edd9b](https://github.com/ewhauser/eve-extensions/commit/f6edd9bbdf513fc75c9c8d0c2396239e3c9fe16f))
* release Eve 0.71.2 compatibility updates ([#138](https://github.com/ewhauser/eve-extensions/issues/138)) ([bffa361](https://github.com/ewhauser/eve-extensions/commit/bffa361e518c84e8787fe8597d99fb8e3186dc79))

## [0.7.1](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.7.0...eve-openai-connectors-v0.7.1) (2026-09-21)


### Bug Fixes

* upgrade Eve to 0.63.0 and resolve compatibility issues ([#120](https://github.com/ewhauser/eve-extensions/issues/120)) ([e5f505b](https://github.com/ewhauser/eve-extensions/commit/e5f505b0a52f42bbdda9cc38b2d0c55d6c6b8328))

## [0.7.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.6.2...eve-openai-connectors-v0.7.0) (2026-09-02)


### Breaking Changes

* Replace the extension-owned MCP/search/materialization runtime with one native Eve dynamic MCP connection.
* Remove provider-native discovery modes, private naming markers, legacy integration hooks, and the `tools`/`connectors` subpath exports.
* Carry only the Eve 0.49 tool-name mapping and approval-annotation patches until those general primitives ship upstream.


### Features

* **openai-connectors:** release native Eve connections ([#114](https://github.com/ewhauser/eve-extensions/issues/114)) ([002ab55](https://github.com/ewhauser/eve-extensions/commit/002ab556ca89f30009c3e2b167f7833fd5b9c2f7))

## [0.6.2](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.6.1...eve-openai-connectors-v0.6.2) (2026-08-30)


### Bug Fixes

* **openai-connectors:** make client tool search durable ([#101](https://github.com/ewhauser/eve-extensions/issues/101)) ([3b5bcfb](https://github.com/ewhauser/eve-extensions/commit/3b5bcfbfc9d2f286da137d24e53cb8dcd390606c))

## [0.6.1](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.6.0...eve-openai-connectors-v0.6.1) (2026-08-29)


### Bug Fixes

* **openai-connectors:** make approvals durable on Eve 0.45 ([#99](https://github.com/ewhauser/eve-extensions/issues/99)) ([75699ce](https://github.com/ewhauser/eve-extensions/commit/75699ce65b9d7ac837aa470fb785c54b29086abe))

## [0.6.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.5.1...eve-openai-connectors-v0.6.0) (2026-08-14)


### Features

* **openai-connectors:** support Eve 0.38.0 ([#65](https://github.com/ewhauser/eve-extensions/issues/65)) ([13d627e](https://github.com/ewhauser/eve-extensions/commit/13d627ed428547befb3a86f5ae284c58d56ae8e6))

## [0.5.1](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.5.0...eve-openai-connectors-v0.5.1) (2026-08-14)


### Bug Fixes

* **openai-connectors:** bind extension config namespace ([#63](https://github.com/ewhauser/eve-extensions/issues/63)) ([38cc1d8](https://github.com/ewhauser/eve-extensions/commit/38cc1d8994ae73c7c067a9e2a98ac5d8ae6bf881))

## [0.5.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.4.0...eve-openai-connectors-v0.5.0) (2026-08-14)


### Features

* **openai-connectors:** release service-qualified namespaces ([#61](https://github.com/ewhauser/eve-extensions/issues/61)) ([6ac7342](https://github.com/ewhauser/eve-extensions/commit/6ac73425fa07bb8835a4f3034136698ae7e5db99))

## [0.4.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.3.0...eve-openai-connectors-v0.4.0) (2026-08-13)


### Features

* **openai-connectors:** expose bounded integration hooks ([#58](https://github.com/ewhauser/eve-extensions/issues/58)) ([6194770](https://github.com/ewhauser/eve-extensions/commit/6194770ca89a32a79e6759ee4b7e4c567d4b0403))

## [0.3.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.2.1...eve-openai-connectors-v0.3.0) (2026-08-13)


### Features

* **openai-connectors:** persist discovered tool working set ([#54](https://github.com/ewhauser/eve-extensions/issues/54)) ([4680018](https://github.com/ewhauser/eve-extensions/commit/4680018ce230fd40f416570e0b1417b01c5c8541))

## [0.2.1](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.2.0...eve-openai-connectors-v0.2.1) (2026-08-12)


### Bug Fixes

* **openai-connectors:** intern shared catalogs ([#32](https://github.com/ewhauser/eve-extensions/issues/32)) ([f804def](https://github.com/ewhauser/eve-extensions/commit/f804def078d432eff210617279346149f069b653))

## [0.2.0](https://github.com/ewhauser/eve-extensions/compare/eve-openai-connectors-v0.1.0...eve-openai-connectors-v0.2.0) (2026-08-11)


### Features

* add OpenAI plugin compiler for Eve ([#14](https://github.com/ewhauser/eve-extensions/issues/14)) ([9a94917](https://github.com/ewhauser/eve-extensions/commit/9a949177892da90765780d70da413039090279b2))
