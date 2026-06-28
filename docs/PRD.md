# Product Vision

SafeWalk is a mobile-first personal safety companion that helps a user prepare for a walk, run a check-in timer, and access a clear crisis demo flow.

# Mission

Help people feel more supported while walking alone by making check-ins, trusted contacts, and emergency-mode access simple and calm.

# Product Philosophy

- Calm before urgency.
- Simple screens over dense controls.
- Clear status text, not colour alone.
- Demo safety features must never imply real emergency dispatch.
- Mobile-first interactions with large touch targets.

# Problem Statement

People walking alone may want a simple way to set a check-in timer and prepare a trusted contact without managing a complex app. The MVP explores this workflow without sending real alerts, calls, or location data.

# Target Users

- People walking alone at night or in unfamiliar areas.
- Students moving between campus, transport, and home.
- Friends or family who want a lightweight check-in ritual.
- Early testers evaluating the product concept.

# User Personas

## Solo Commuter

Needs a quick way to start a timed walk and check in after arriving.

## Student Walker

Wants a calm app that does not feel intimidating but gives fast access to emergency controls.

## Product Tester

Needs to reset demo data, test flows repeatedly, and export local feedback.

# User Journey

1. User opens SafeWalk in Planning Mode.
2. User adds or confirms a trusted contact.
3. User enters a destination and selects a check-in time.
4. User starts Safe Walk.
5. User monitors a large countdown in Active Walk Mode.
6. User either checks in safely, ends the walk, or opens Crisis Mode.
7. If the user checks in, Arrived Safely Mode confirms tracking is off.

# Functional Requirements

## Current Implementation

- Render four state-driven modes: Planning, Active Walk, Crisis, Arrived Safely.
- Save trusted contact locally.
- Restore trusted contact after refresh.
- Start a timed Safe Walk when destination and duration are selected.
- Persist active walk locally.
- Restore active walk after refresh.
- Mark missed check-in if timer expires.
- Provide Crisis Mode with hold-to-trigger SOS demo.
- Allow local feedback chip storage after arrival.
- Provide tester tools for copying feedback data and resetting demo data.

## Planned Features

- More robust contact management.
- Real settings screen.
- Better test-session export workflow.

## Future Ideas

- Backend accounts.
- Real SMS or notification workflows.
- Live location sharing.
- Maps and route awareness.

# Non-functional Requirements

- Runs as plain HTML, CSS, and JavaScript.
- No backend required.
- Mobile-first layout around phone viewport width.
- Accessible keyboard interaction for primary controls.
- Status updates include readable text.
- localStorage failures or corrupted data should not crash the app.

# Current MVP Scope

- Static frontend prototype.
- Demo-only safety flows.
- Local persistence only.
- User-testing utilities.
- Documentation for future collaboration.

# Out of Scope

- Real emergency calling.
- Real SMS.
- Real location sharing.
- Authentication.
- Maps.
- AI features.
- Push notifications.
- Backend API.

# Success Metrics

## Current MVP

- Users can start a Safe Walk without guidance.
- Users understand demo mode.
- Users can find Crisis Mode quickly.
- Users understand check-in and end-walk outcomes.
- Testers can reset app data between sessions.

## Future Product

- Completion rate of Safe Walk setup.
- Check-in completion rate.
- Time to locate emergency controls.
- User trust and calmness ratings from testing.

# Risks

- Users may misunderstand demo emergency behavior as real.
- Crisis Mode language may feel too alarming.
- localStorage persistence is device-only.
- No real safety intervention exists in the MVP.
- Timer accuracy depends on browser execution.

# Future Opportunities

- Real trusted-contact alerts.
- Live location sharing.
- Emergency escalation options.
- Safety history and trip summaries.
- Community-informed route risk signals.
