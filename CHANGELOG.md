# Stromae DSFR

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Fixed critical & high CVEs on dependencies

## [2.13.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.13.2) - 2026-12-01

### Fixed

- Added question mark in the submit answer modal title

## [2.13.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.13.1) - 2026-11-30

### Added

- multimode: send a `QUESTIONNAIRE_VALIDATED` event when the respondent validates the questionnaire (a failure of the events API does not block the validation)

### Changed

- multimode: align events with the events API contract, each event now has an `eventType`, a `correlationId`, an `aggregateType` (`QUESTIONNAIRE`) and a `mode` (`CAWI`) in its payload
- multimode: leaf states event renamed to `QUESTIONNAIRE_LEAF_STATES_UPDATED`

### Fixed

- multimode: typo in multimode events type (`MUTLIMODE_*` instead of `MULTIMODE_*`)
- multimode: sending the `QUESTIONNAIRE_UPDATED` event no longer resets the changed data, which could prevent collected data from being saved on page change

## [2.13.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.13.0) - 2026-11-25

### Changed

- Update nginx/nginx-unprivileged version

### Added

- Added missing HTTP headers to improve security (CSP, X-Frame-Options, Cross-Origin-Resource-Policy, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security)
- Added gzip compression to improve performance
- Required prop for suggester component
- Added required prop when the suggester question is mandatory (a11y)

## [2.12.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.12.2) - 2026-11-10

### Changed

- upgrade dependencies : Lunatic 4.0.2

## [2.12.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.12.1) - 2026-11-04

### Fixed

- Fixed CVEs on dependencies

## [2.12.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.12.0) - 2026-11-04

### Changed

- Data are now cleaned only when changing page when a filter is triggered, avoiding losing data when changing a value that triggers unvoluntarely the filter. Before it was not the case for questionnaire with sequence pagination. Added by Lunatic 3.14.0
- upgrade dependencies : Lunatic 4.0.0

## [2.11.5](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.5) - 2026-10-26

### Fixed

- Fixed CVEs on dependencies

### Changed

- Base DockerFile `nginxinc/nginx-unprivileged` to `nginx/nginx-unprivileged` & upgrade version to `1.31.8-alpine`

## [2.11.4](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.4) - 2026-10-22

### Fixed

- Fixed CVEs on devDependencies
- Updated docker base image

## [2.11.3](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.3) - 2026-10-06

### Fixed

- prevent crash on duration component when value is undefined (default case), fix of [Lunatic](https://github.com/InseeFr/Lunatic/pull/1335)

## [2.11.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.2) - 2026-10-02

### Fixed

- controls in roundabout or Loop are now handled correctly, fix by [@inseefr/lunatic@3.15.5](https://github.com/InseeFr/Lunatic/releases/tag/3.13.5)

## [2.11.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.1) - 2026-09-28

### Changed

- Improve CI/CD, bump to latest meta-component

## [2.11.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.11.0) - 2026-09-25

### Changed

- Replace the toast with a badge to indicate whether the form has been saved.

### Fixed

- fix french label for warning

## [2.10.5](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.10.1) - 2026-09-18

### Added

- Add link back to questionnaire and link to portal in site map page.
- Confirmation modal when the user remove a row in a loop.
- Add skip link component at the top of the page

### Fixed

- Use rowId instead of questionId for aria-labelledby in RadioGroup and Table component.

## [2.10.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.10.1) - 2026-07-02

### Changed

- Update accessibility page following latest accessibility audit.

## [2.10.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.10.0) - 2026-06-26

### Fixed

- The server now send a _409 conflict_ error when data is sent but the questionnaire was already validated (so it cannot be updated anymore). A custom error message is displayed to explain this to the user and they will be redirected to portal page.

## [2.9.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.9.0) - 2026-06-15

### Changed

- Disable assistance button when not in collect mode or when assistance url is not provided.

## [2.8.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.8.0) - 2026-05-20

### Changed

- Authentication:
  - retrive scopes for jwt token
  - new env variable: `VITE_OIDC_SCOPES` (default value `"profile,roles"`)
  - added authentication check on visualization page

- Added a new environment variable `VITE_TRUST_URI_DOMAINS` to specify trusted domains for visualization requests

## [2.7.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.7.0) - 2026-04-14

### Added

- Added autosave feature based on time interval (every minute by default) in collect mode
  - [NEW] environnement variable : `VITE_AUTOSAVE_INTERVAL`: interval in `ms` for auto-save feature (default: `60000` = 1 min)

### Fixed

- Pairwise: do not display error when person is empty. Fixed by Launtic 3.13.4
- Suggester: selected labels are now properly refreshed when the store is successfully indexed. Fixed By Lunatic 3.12.2
- Suggester synonyms now handle uppercase. Fixed by Lunatic 3.12.1
- Suggester synonyms now sort correctly the results. Fixed by Lunatic 3.12.2
- Cleaning is now working correctly for questions in loop with a list of responses options based on a variable. Fixed by Lunatic 3.13.0
- The dropdown options (with html encoding) are displayed correctly now.
- Cleaning variables from options based on a variable. Fixed by Lunatic 3.13.1 and 3.13.3

### Changed

- Upgrade react-dsfr from 1.13.6 to 1.31.1

## [2.6.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.6.0) - 2026-02-26

### Added

- Radio, Dropdown and CheckboxOne can now have options based on a variable. Added by Lunatic 3.12.0.
- Enable Pairwise component to be paginated in a loop. Added by Lunatic 3.12.0.

## [2.5.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.5.0) - 2026-02-20

### Changed

- Switched i18n library from i18nifty to i18next.
- deps: migrate to oidc-spa v10 (10.0.8) for improving authentication

## [2.4.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.4.2) - 2026-02-09

### Changed

- Upgrade Lunatic from 3.11.0 to [3.11.1](https://github.com/InseeFr/Lunatic/blob/3.0/CHANGELOG.md#3111---2026-02-09)

## [2.4.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.4.1) - 2026-02-02

### Changed

- Upgrade Lunatic from 3.10.0 to [3.11.0](https://github.com/InseeFr/Lunatic/blob/3.0/CHANGELOG.md#3110---2026-02-02)

## [2.4.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.4.0) - 2026-01-30

### Changed

- Upgrade React to v19
- Upgrade Lunatic from 3.7.6 to [3.10.0](https://github.com/InseeFr/Lunatic/blob/3.0/CHANGELOG.md#3100---2026-01-27)

## [2.3.5](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.5) - 2026-01-16

### Build

- Switch node 20 to node 24
- Upgrade gh-actions version

### Fixed

- Fixed CVEs on devDependencies (orval)

## [2.3.4](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.4) - 2025-12-30

### Changed

- Browser tab title now dynamically updates based on the questionnaire name for better user orientation.
- Some improvments for Lunatic Suggeter (bump Lunatic to [3.7.6](https://github.com/InseeFr/Lunatic/releases/tag/3.7.6))

## [2.3.3](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.3) - 2025-12-15

### Fixed

- Fixed an accessibility issue with layout tables being incorrectly announced by screen readers. (Added `role="presentation"` to presentational tables.)

## [2.3.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.2) - 2025-12-10

- Updated docker base image

## [2.3.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.1) - 2025-12-10

### Added

- Added cells data on leaf state update events

### Fixed

- Fixed an issue where collected data wasn't synced properly after going back online from offline mode.
- Fixed an accessibility issue with footer (alt attribute)
- Fixed an accessibility issue with collapse/expand buttons.
- Fixed an issue where user is block because of self cleaning variable

## [2.3.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.3.0) - 2025-11-26

### Added

- Added an environment variable to download data in collect mode (enabled in test/review builds, disabled in production).
- In collect and review mode, the `surveyUnitLabel` param in url has been renamed into `surveyUnitCompositeName`.
- In collect and review mode, provide the surveyUnit composite name when downloading the deposit proof.
- Update static page of accessibility

### Fixed

- Fixed authentication by downgrading `oidc-spa` (cross-domain issues) (already done in 2.2.4 but it must be a minor version, not a patch)
- Fixed an issue where aria-hidden stayed true on hover for tooltips.

## [2.2.4](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.2.4) - 2025-11-25

### Fixed

- Fixed an issue with authentication which prevented opening the app from a different domain in the same tab.

## [2.2.3](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.2.3) - 2025-11-14

### Fixed

- Fix a rare issue where thousand separator does not exist in user locale which made input number crash.

## [2.2.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.2.2) - 2025-11-06

## [2.2.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.2.1) - 2025-11-04

## [2.2.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.2.0) - 2025-11-04

## [2.1.3](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.1.3) - 2025-10-23

### Fixed

- Fixed a typo.

## [2.1.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.1.2) - 2025-10-14

### Build

- Updated Docker base image.

## [2.1.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.1.1) - 2025-10-09

### Fixed

- Block questionnaire validation when api call has failed.

## [2.1.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.1.0) - 2025-09-22

### Fixed

- Fixed an issue on multimode.

## [2.0.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/2.0.0) - 2025-09-18

### Added

- Multimode and articulation.
- Allow to download articulation in visualization.

### Changed

- Display survey unit label in header.

### Fixed

- Use base64 encoded query params for collect & review pages.

## [1.6.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.6.1) - 2025-09-05

## [1.6.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.6.0) - 2025-09-02

### Changed

- INSEE logo has been updated.

## [1.5.2](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.5.2) - 2025-08-25

### Fixed

- Textarea handle readonly attribute.

## [1.5.1](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.5.1) - 2025-08-18

### Changed

- Tooltip design in question labels has been improved to be more readable.

### Fixed

- Fixed some issues with loops.

## [1.5.0](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.5.0) - 2025-07-23

### Changed

- API now use interrogation id instead of survey unit id.
- Put idInterrogation in event paradata instead of idSU.

### Fixed

- Fixed some issues on roundabout and loops.
- Improved performance.

## [1.4.7](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.4.7) - 2025-07-04

### Changed

- When readonly, text inputs, number inputs and suggesters are displayed as a simple text so that their readonly status is clearer to the respondents.
- Added a data-testid to modal buttons to allow E2E health check test not to rely on button class names.

### Fixed

- Fixed some issues on roundabout and loop controls.
- Removed a few forgotten developpment logs.

## [1.4.6](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.4.6) - 2025-06-23

### Changed

- Improved Lunatic performance.
- When a modality that ask for clarification is checked, automatically put a focus on the related input.
- Improved pairwise questions display.
- In visualization, data download now includes calculated variables.

## [1.4.5](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.4.5) - 2025-06-12

### Changed

- Improved Lunatic performance.

### Fixed

- Do not ask for pairwise connection for individuals who do not have been filled in.

## [1.4.4](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.4.4) - 2025-06-11

### Changed

- On leaving the app, the user is redirect to the portal instead of being logged out.

### Fixed

- Correctly compute pairwise data.
- Correctly display max length in clarification inputs.
- Do not redirect the user on header and footer click.
- Do not calculate variables that are flagged to be ignored by Lunatic.

## [1.4.3](https://github.com/InseeFr/stromae-dsfr/releases/tag/1.4.3) - 2025-05-28

### Changed

- Do not update the survey state as long as no data has been filled yet.

### Fixed

- Correctly handle suggesters that are readonly.
