# API And Data Models

SafeWalk currently has no backend API. All persistence is local to the browser through `localStorage`.

## Current localStorage Keys

### `safewalkContact`

Stores one trusted contact.

### `safewalkActiveWalk`

Stores the current active walk.

### `safewalkFeedback`

Stores optional Arrived Safely feedback chips.

## Trusted Contact

### Current

```json
{
  "name": "Mum",
  "phone": "0400000000"
}
```

### Validation

- `name` must be a non-empty string.
- `phone` must contain at least 7 digits.

## Active Walk

### Current

```json
{
  "destination": "Home",
  "duration": 15,
  "startTime": 1710000000000,
  "endTime": 1710000900000,
  "status": "active",
  "safetyTip": "Stay in well-lit areas when possible."
}
```

### Status Values

- `active`
- `missed`

## Feedback

### Current

```json
[
  {
    "feedback": "Route felt safe",
    "createdAt": 1710000000000
  }
]
```

## Application State

### Current

```js
{
  mode: "planning",
  contact: null,
  isEditingContact: false,
  destination: "",
  selectedMinutes: 0,
  activeWalk: null,
  contactMessage: "",
  planningMessage: "",
  activeMessage: "",
  crisisMessage: "",
  sosMessage: "",
  sosTriggered: false,
  feedbackMessage: "",
  testerMessage: ""
}
```

## Future API Design

### Future

SafeWalk may later introduce backend APIs for:

- User accounts.
- Trusted contacts.
- Walk sessions.
- Alert events.
- Location sharing.
- Feedback analytics.

## Example Request/Response

### Future Example: Create Walk

Request:

```http
POST /api/walks
Content-Type: application/json
```

```json
{
  "destination": "Home",
  "duration": 15,
  "trustedContactIds": ["contact_123"]
}
```

Response:

```json
{
  "id": "walk_123",
  "status": "active",
  "endTime": "2026-01-01T10:15:00Z"
}
```

## Future Backend Notes

- Real alerts require explicit consent and clear safety disclaimers.
- Phone numbers and location data must be treated as sensitive data.
- Audit logs may be needed for alert events.
- Backend reliability is critical before real emergency workflows are enabled.
