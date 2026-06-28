# Changelog

All notable changes to this project will be documented in this file.

This project follows the spirit of [Keep a Changelog](https://keepachangelog.com/).

## [0.1.0] - Current MVP

### Added

- State-driven SafeWalk app shell.
- Planning Mode.
- Active Walk Mode.
- Crisis Mode.
- Arrived Safely Mode.
- Trusted contact localStorage persistence.
- Active walk localStorage persistence.
- Active walk refresh recovery.
- Missed check-in state.
- Hold-to-trigger SOS demo.
- Silent Alert Demo.
- Local feedback chips.
- Feedback export.
- Reset demo data.
- User testing guide.
- Project documentation.

### Changed

- Simplified Active Walk screen around destination and countdown.
- Reduced duplicated status text.
- Moved tester tools into a collapsible section.
- Updated demo notice copy.
- Improved mobile-first spacing and visual hierarchy.
- Refactored app rendering into mode-specific functions.

### Fixed

- Invalid phone numbers are rejected.
- Corrupted localStorage data is handled safely.
- Duplicate SOS triggering is prevented after alert state.
- SOS countdown grammar handles singular/plural seconds.
- Completed walks clear active walk data.

### Known Issues

- No real emergency functionality.
- No backend persistence.
- No location services.
- No multi-contact management.
- Feedback export relies on browser clipboard support or visible fallback text.

### Future Work

- Improve tester workflow.
- Add a formal settings screen.
- Prepare backend API contracts.
- Add multi-contact support.
- Conduct accessibility audit.
