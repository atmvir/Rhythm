# Rhythm — Implementation Roadmap

## Progress snapshot (2026-12-25)
- Repository documentation and initial JavaScript/Expo app scaffold are committed.
- Initial Today, task-list, focus-timer, and settings screens are committed.
- SQLite task and focus-state tables are implemented in source.
- Android APK and tagged-release GitHub Actions workflows are committed; their first successful run is not yet verified.
- No APK or GitHub Release has been verified yet.

## Phase 0 — Repository foundation
- [x] Initialize repository documentation.
- [x] Add app scaffold and package scripts.
- [ ] Configure linting and formatting; CI workflow is committed but awaits a verified run.
- [ ] Add architecture and contribution notes.

## Phase 1 — App shell
- [ ] Configure navigation, localization, RTL/LTR, themes, and design tokens.
- [ ] Build reusable buttons, inputs, sheets, cards, and empty states.
- [ ] Verify layouts on small and large Android screens.

## Phase 2 — Local data and tasks
- [ ] Create SQLite schema and migration runner.
- [ ] Implement task/category repositories and domain validation.
- [ ] Build task capture, editing, completion, filters, and Today dashboard.
- [ ] Add repository and UI tests.

## Phase 3 — Focus timer
- [ ] Implement timestamp-based timer state machine.
- [ ] Add pause/resume/skip/reset and configurable durations.
- [ ] Persist sessions and recover state after backgrounding/restart.
- [ ] Verify notification behavior and timer accuracy on device.

## Phase 4 — Planning and study
- [ ] Add subjects and study sessions.
- [ ] Add day/week time blocks and conflict indicators.
- [ ] Add routines, goals, milestones, and calendar views.
- [ ] Add Jalali/Gregorian boundary tests.

## Phase 5 — Notifications and data portability
- [ ] Add permission-aware local reminders.
- [ ] Add validated backup/restore.
- [ ] Add TXT/ICS import/export and review-before-save flow.
- [ ] Evaluate PDF/DOCX extraction and clearly surface uncertain parsing.

## Phase 6 — Quality and release
- [ ] Add statistics and accessibility pass.
- [ ] Run automated test suite and Expo diagnostics.
- [ ] Build release APK/AAB through GitHub Actions.
- [ ] Install and verify on a physical Android device.
- [ ] Publish versioned release notes and build artifacts.

## Delivery rule
A checkbox is marked complete only after implementation exists and the relevant verification has passed. A successful CI build alone does not prove that the app behaves correctly on a device.
