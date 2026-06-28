# Architecture

## Project Structure

SafeWalk is currently a static frontend application using plain HTML, CSS, and JavaScript.

## Application State

The app uses a shared `state` object in `script.js`.

Current state includes:

- `mode`
- `contact`
- `isEditingContact`
- `destination`
- `selectedMinutes`
- `activeWalk`
- UI messages
- SOS state

## Planning Mode

Planning Mode is the default screen.

It includes:

- Trusted contact setup or ready state.
- Destination input.
- Check-in duration buttons.
- Start Safe Walk button.
- Tester tools.

## Active Walk Mode

Active Walk Mode appears after a valid destination and duration are selected.

It includes:

- Destination-focused heading.
- Large countdown timer.
- "I'm Safe" action.
- "End Walk" action.
- Reduced-weight tip.
- Emergency Mode access.

## Crisis Mode

Crisis Mode is a dedicated screen.

It includes:

- Large hold-to-trigger SOS button.
- Call Emergency demo action.
- Silent Alert Demo action.
- Sound Alarm demo action.
- Cancel/close control.

No real emergency messages, calls, or alerts are sent.

## Arrived Mode

Arrived Safely Mode appears after the user checks in.

It includes:

- Success confirmation.
- "Tracking is now off."
- Optional local feedback chips.
- Plan Another Walk action.

## Mode Switching

Mode switching is centralized through `setMode(mode)`.

Current modes:

- `planning`
- `active`
- `crisis`
- `arrived`

Each mode renders a separate screen through a dedicated render function.

## Rendering Flow

1. `render()` updates the root app element.
2. `renderCurrentScreen()` chooses a mode-specific renderer.
3. The selected mode renderer returns HTML.
4. Event delegation handles user actions through `data-action`.

## Timer System

The active walk timer stores:

- `startTime`
- `endTime`
- `duration`
- `status`

Remaining time is calculated from `endTime - Date.now()`.

This allows refresh recovery without saving a live countdown value.

## localStorage

Current keys:

- `safewalkContact`
- `safewalkActiveWalk`
- `safewalkFeedback`

Corrupted localStorage data is removed safely.

## SOS Hold Logic

SOS hold state is handled with:

- `sosTimerId`
- `sosProgressId`
- `sosIsHolding`
- `activeSosButton`

Holding for 3 seconds triggers the demo alert state. Releasing early cancels the hold.

## Accessibility

Current accessibility support:

- Keyboard activation for buttons.
- Focus movement to the main screen heading after mode changes.
- `aria-live` for status and alert messages.
- `aria-disabled` for disabled controls.
- Visible focus styles.

## Folder Structure

```text
WomenSafetyApp/
├── index.html
├── styles.css
├── script.js
├── USER_TESTING.md
└── docs/
```

## Current File Structure

```text
index.html        App mount point
styles.css        Visual system and responsive layout
script.js         State, rendering, events, persistence, timers
USER_TESTING.md   Lightweight user testing guide
docs/             Project documentation
```
