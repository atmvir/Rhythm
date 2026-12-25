# Rhythm

Rhythm is an offline-first Android productivity companion focused on reducing cognitive load. The first implementation milestone provides a Persian RTL task list, a Today dashboard, and a timestamp-based focus timer backed by SQLite.

## Current implementation status

### Available in the current development build
- Create and delete tasks.
- Complete and reopen tasks.
- View open tasks and completed tasks.
- Today dashboard with a short list of current tasks.
- Focus, short-break, and long-break timer modes.
- Pause, resume, and reset the focus timer.
- Local SQLite persistence for tasks and timer state.
- Timer remaining time is recalculated from timestamps after backgrounding or reopening.

### Not implemented yet
Calendar/Jalali support, study planning, routines and habits, goals, recurring tasks, task deadlines/reminders, scheduled notifications, import parsing, statistics, backup/restore, and theme/language settings are still planned. Do not treat the current build as feature-complete.

## Technology

- JavaScript (ES modules)
- React Native with Expo SDK 58
- Expo Router
- Expo SQLite
- GitHub Actions for Android APK builds

SDK 58 is the selected stable baseline. SDK 59 is currently in beta and is intentionally not used for this first implementation.

## Requirements

- Node.js 22.13 or newer
- Java 17 for local Android builds
- Android SDK / Android Studio for local native builds

## Install and run

```bash
npm install
npx expo-doctor
npx expo start
```

Open the project using an Android development build or an Android emulator. For a local native Android build:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```

The generated debug APK is located at `android/app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions

- `.github/workflows/android.yml` runs on pushes to `main`, pull requests, and manual dispatch. It runs Expo diagnostics, generates the Android project, builds a release APK, and uploads it as a workflow artifact.
- `.github/workflows/release.yml` builds and publishes an APK when a `v*` tag is pushed.

The release workflow uses the repository's `GITHUB_TOKEN`; no Expo account token is required for the current Gradle-based APK build.

## Project structure

```text
app/
  _layout.js
  (tabs)/
    _layout.js
    index.js
    tasks.js
    focus.js
    settings.js
src/
  db/
    database.js
  theme.js
docs/
.github/
  workflows/
```

## Product and engineering documents

- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Technical decisions](docs/TECHNICAL_DECISIONS.md)
- [Implementation roadmap](docs/IMPLEMENTATION_PLAN.md)
- [Testing plan](docs/TESTING_PLAN.md)

## Reliability notes

The focus timer uses persisted end timestamps rather than relying solely on a JavaScript interval. This keeps elapsed time correct when the app is backgrounded or the process is restarted. Android may still restrict background execution and notification delivery; scheduled notifications and device-level verification are separate implementation tasks.

A successful CI build is not proof of correct device behavior. Release acceptance requires installation and manual verification on a real Android device.
