# Release Notes - Version 0.1

## Overview

SafeWalk 0.1 is a static, mobile-first MVP for testing a personal safety companion concept. It uses local browser storage only and sends no real emergency messages or calls.

## Highlights

- Four mode state-driven application.
- Local trusted contact setup.
- Timed Safe Walk flow.
- Crisis Mode demo.
- Arrived Safely feedback chips.
- User testing utilities.

## New Features

- Planning Mode.
- Active Walk Mode.
- Crisis Mode.
- Arrived Safely Mode.
- Trusted contact local persistence.
- Active walk refresh recovery.
- Missed check-in state.
- Hold-to-trigger SOS demo.
- Feedback chips stored locally.
- Feedback export.
- Reset demo data.

## UX Improvements

- Simplified Active Walk screen.
- Large countdown timer.
- Reduced visual weight of safety tips.
- Calm demo messaging.
- Collapsible Tester Tools.
- Mobile-first layout.

## Accessibility Improvements

- Focus moves to the current mode heading.
- `aria-live` status and alert messaging.
- Keyboard-accessible actions.
- Visible focus states.
- Text-based status indicators.

## Bug Fixes

- Added phone validation.
- Hardened corrupted localStorage handling.
- Prevented duplicate SOS alert triggering.
- Improved SOS countdown grammar.

## Known Limitations

- No backend.
- No real emergency calls.
- No SMS.
- No maps.
- No real location sharing.
- Timer depends on browser behavior.
- Data is stored only on the current device/browser.

## Next Milestone

Version 0.2 should focus on improving tester workflows, validation, and frontend reliability before introducing any real service layer.
