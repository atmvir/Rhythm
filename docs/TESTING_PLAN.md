# Rhythm — Testing and Verification Plan

## Current verification status

- Source files and workflow definitions have been committed.
- No local dependency installation, Expo diagnostics, Android build, automated test run, or physical-device verification has been completed in this environment.
- The first GitHub Actions run must be inspected before treating the scaffold as build-verified.

## Automated checks
- Clean dependency install from the committed lockfile.
- Lint and formatting checks.
- Expo project diagnostics.
- Unit tests for domain rules, date handling, recurrence, timer state, and import validation.
- Component tests for forms, task actions, timer controls, and RTL layouts.
- Database tests for migrations, CRUD, constraints, and backup/restore.

## Critical scenarios
1. Create, edit, complete, reopen, and delete a task; verify persistence after app restart.
2. Start a focus session, background the app, wait, resume, and verify remaining time is timestamp-correct.
3. Force-close and reopen during a focus session; verify recovery behavior.
4. Deny notification permission; confirm tasks and timer remain usable and UI explains the limitation.
5. Change timezone and cross midnight; confirm date-only tasks do not shift unexpectedly.
6. Test Jalali month/year boundaries and leap-year conversion.
7. Import malformed and valid TXT/ICS files; verify preview, editing, duplicate handling, and explicit confirmation.
8. Restore an invalid backup; verify existing user data remains intact.
9. Switch Persian/English and RTL/LTR; inspect navigation, forms, dates, and mixed-script text.
10. Exercise small screens, large text, keyboard navigation where supported, and empty states.

## Android device verification
- Install the generated artifact on a real Android device.
- Verify launch, navigation, persistence, background/resume behavior, notifications, and file picker.
- Record Android version, device model, build identifier, and any known limitations in release notes.

## Completion criteria
Do not mark a feature done because it compiles. Require tests for its core behavior and manual device verification for platform-dependent behavior.
