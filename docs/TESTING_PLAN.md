# Rhythm — Testing and Verification Plan

## Current verification status

- The Android workflow now performs install, native dependency-tree inspection, Expo diagnostics, prebuild, and release APK compilation.
- A previous Android build reached native C++ compilation but failed because the installed Worklets C++ API required a version define not supplied by the SDK 58 native module. The app now pins `react-native-worklets@0.13.3`, matching the Expo SDK 58 bundled dependency, and CI prints the resolved Worklets/Expo Modules Core versions before building.
- The corrected build has not yet been confirmed successful.
- No physical Android device verification or automated app test suite has been completed.

## Automated checks
- Clean dependency install with a reproducible committed lockfile.
- Native dependency-tree verification (`npm ls react-native-worklets expo-modules-core`).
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
