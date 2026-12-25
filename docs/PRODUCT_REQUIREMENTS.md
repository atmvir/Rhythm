# Rhythm — Product Requirements

## Product goal
Build a dependable, offline-first Android companion for tasks, focus, study, routines, and planning. The interface should reduce cognitive load, make the next action obvious, and avoid guilt-based streaks or punitive productivity mechanics.

## Core principles
- Local-first: core workflows work without an account or network.
- User control: imported schedules and extracted items remain drafts until explicitly confirmed.
- Low friction: fast capture, sensible defaults, editable plans, and clear empty states.
- Honest state: never imply a reminder, backup, or timer is active unless it is actually configured.
- Accessibility: readable typography, touch-friendly controls, RTL support, and calm visual hierarchy.

## P0 — First usable release
1. Tasks: create, edit, complete, archive, delete; title, notes, priority, category, due date.
2. Focus timer: configurable focus/break durations, start, pause, resume, skip, reset, and session history.
3. Today dashboard: today's tasks, next planned block, and focus action.
4. Offline persistence with schema migrations.
5. Persian and English UI, RTL/LTR, dark/light themes.
6. Basic backup and restore with validation and confirmation.

## P1 — Complete planning workflows
- Subtasks, recurrence, task reminders, and task history.
- Subjects, study sessions, duration tracking, and study goals.
- Day/week planning with movable time blocks and conflict visibility.
- Routines and habit checklists with history.
- Goals and milestones.
- Daily, weekly, and monthly calendar views with Jalali and Gregorian display.
- Local notifications with permission and delivery-state handling.
- Statistics for completed work and focus/study time.
- TXT and ICS import/export; PDF/DOCX extraction where technically reliable.

## P2 — Optional assistance
- Scheduling suggestions and conflict-aware rescheduling.
- Suggestions must be explainable, optional, and never silently move user commitments.

## Import safety
1. Select a supported file.
2. Parse into a preview/draft.
3. Show uncertain fields and conflicts.
4. Let the user edit or discard entries.
5. Persist only after explicit confirmation.

## Acceptance baseline
A release is not complete until core flows pass automated tests and are manually verified on an Android device. See TESTING_PLAN.md.
