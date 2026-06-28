# Architecture Decision Log

## 2026-06-28

### Decision

Use a state-driven frontend architecture.

### Reason

SafeWalk has distinct emotional modes that should behave like separate mobile screens. A shared state object and mode-based render functions make the app easier to reason about and extend.

### Alternative Considered

Manually hiding and showing static page sections.

### Impact

The app is easier to maintain, test, and expand, but the render function must be kept organized as the MVP grows.

## 2026-06-28

### Decision

Use four application modes: Planning, Active Walk, Crisis, and Arrived Safely.

### Reason

Each mode represents a different user context and emotional state. Separating them reduces cognitive load.

### Alternative Considered

A single long scrolling page with all controls visible.

### Impact

The user flow is clearer and more mobile-app-like. Future features should be assigned to a mode intentionally.

## 2026-06-28

### Decision

Use hold-to-trigger SOS instead of a single tap.

### Reason

A hold interaction reduces accidental emergency activation and gives users time to cancel.

### Alternative Considered

A normal tap button for SOS.

### Impact

The interaction is safer for a demo emergency flow, but it requires clear visual feedback and accessible keyboard support.

## 2026-06-28

### Decision

Use localStorage for MVP persistence.

### Reason

The current MVP has no backend. localStorage is enough to test trusted contacts, active walk restoration, and local feedback.

### Alternative Considered

No persistence, or adding a backend service.

### Impact

The MVP remains lightweight and easy to run locally. Data is device/browser-specific and should not be treated as secure or permanent.
