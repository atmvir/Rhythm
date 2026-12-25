# Rhythm — Initial Technical Decisions

## Direction

- SDK baseline: Expo SDK 58 stable, React Native 0.88.2, and React 19.3.0. SDK 59 was in beta at project initialization and is not selected for the initial production baseline.
- Primary client: Android.
- Language: JavaScript (ES modules); do not introduce TypeScript unless explicitly reconsidered.
- Candidate app platform: React Native with Expo, using the currently supported stable SDK at implementation time.
- Navigation: Expo Router.
- Local database: SQLite through the Expo-supported SQLite package.
- Notifications and file access: Expo-supported native modules, after verifying current SDK compatibility.
- Native Worklets: pin `react-native-worklets` to the Expo SDK 58 bundled version `0.13.3`; do not allow npm to auto-resolve a newer optional peer version.
- Tests: Jest plus React Native Testing Library; add integration tests around persistence and domain logic.
- CI: GitHub Actions for install, dependency-tree verification, lint, tests, Expo diagnostics, and Android build.

## Architecture boundaries
- `src/features/<feature>`: feature UI and feature-specific application logic.
- `src/domain`: pure domain rules and date/time calculations.
- `src/db`: schema, migrations, repositories, and database adapters.
- `src/services`: notifications, import/export, backup, and platform integrations.
- `src/shared`: design system, reusable components, localization, and utilities.
- Keep UI components independent from direct SQL statements.

## Persistence and time
- Persist user data locally; core functionality must not require a remote backend.
- Store timestamps as UTC instants.
- Store date-only values separately as ISO calendar dates; do not convert date-only values through UTC.
- Keep Jalali conversion at the presentation/input boundary; use a well-tested library and test leap years and month boundaries.
- A running focus session is represented by start/end timestamps and state, not only an in-memory decrementing counter. Recalculate remaining time after app resume or process restart.

## Reliability
- Use explicit database migrations.
- Validate imported and restored data before writing.
- Make backup restore transactional where possible; preserve the existing database if validation fails.
- Reconcile scheduled notifications after edits, reboot/resume where supported, and permission changes.
- Handle denied notification permissions without breaking tasks or timer use.

## Dependency policy
Do not guess package versions. Select versions compatible with the chosen stable Expo SDK, commit the lockfile, and run dependency-tree verification plus Expo diagnostics before implementation is considered ready.
