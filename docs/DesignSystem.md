# Design System

## Brand

SafeWalk should feel calm, practical, and trustworthy. It should not feel like a loud alarm app outside Crisis Mode.

## Design Principles

- Mobile-first.
- Clear mode separation.
- Large touch targets.
- Minimal text during active walking.
- Red only for emergency contexts.
- Status should be communicated with text, not colour alone.

## Colours

### Safe Teal

- Primary: `#0f766e`
- Deep teal: `#0b625b`
- Light teal background: `#edf8f5`

### Neutral

- Text: `#1f2933`
- Secondary text: `#536866`
- Card background: `#ffffff`
- App background: `#f6fbf9`

### Emergency

- Emergency red: `#dc2626`
- Deep red: `#991b1b`
- Light red background: `#fff1f1`

## Typography

Current implementation uses system-like sans-serif fonts:

```css
Arial, Helvetica, sans-serif
```

Headings are compact and high-contrast. Body text should remain readable on mobile.

## Buttons

### Primary

Used for safe, forward-moving actions.

Examples:

- Start My Safe Walk
- Plan Another Walk

### Success

Used for arrival/check-in.

Example:

- I'm Safe

### Secondary

Used for non-primary actions.

Examples:

- End Walk
- Edit

### Emergency

Used only for Crisis Mode or emergency access.

Examples:

- SOS
- Hold SOS
- Emergency Mode

## Cards

Cards group related content. Active Mode reduces card count to lower cognitive load.

## Input Fields

Inputs use large tap targets and visible focus states.

## Spacing

Spacing should support quick scanning on phone screens. Avoid long stacked pages in active or crisis contexts.

## Status Colours

Status uses both text and colour:

- Safe: teal.
- Safe Walk Active: teal.
- Check-In Missed: red treatment.
- Alert Triggered: red treatment.

## Emergency Colours

Red is reserved for emergency controls and alert states.

## Accessibility

Current accessibility rules:

- Maintain visible focus states.
- Keep keyboard interaction working.
- Add `aria-live` to important status changes.
- Do not rely only on colour.
- Keep touch targets large.

## Motion

Current motion:

- Subtle screen fade and upward transition.

Motion should remain gentle and should not distract during Crisis Mode.

## Voice & Tone

Tone should be:

- Calm.
- Reassuring.
- Practical.
- Clear.

Avoid dramatic language outside Crisis Mode.

## Mobile Design Rules

- Design for approximately 430px max width.
- Keep important actions near thumb reach.
- Use large buttons for walking and crisis flows.
- Avoid dense information while active walk is running.
