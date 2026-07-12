<div align="center">

# 🌙 Lumi SafeWalk

### Walk alone. Never feel alone.

A calm companion experience designed to help people feel safer, supported, and less alone while walking.

![MVP](https://img.shields.io/badge/status-MVP-9FC7FF?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML-5-EA7A57?style=for-the-badge)
![CSS](https://img.shields.io/badge/CSS-3-7AA7FF?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7D774?style=for-the-badge)
![Multilingual](https://img.shields.io/badge/multilingual-5_languages-B7BFFF?style=for-the-badge)
![Privacy First](https://img.shields.io/badge/privacy--first-prototype-A8E6C1?style=for-the-badge)

</div>

Lumi combines journey support, gentle check-ins, uneasy-mode assistance, multilingual interaction, and a warm welcome-home experience in a privacy-first prototype.

---

## Overview

Lumi SafeWalk is a browser-based MVP for people who may feel uneasy walking alone, including international students, women, travellers, people living away from family, and anyone who wants a calmer sense of support on the way home.

Unlike a traditional safety app that only focuses on emergencies, Lumi focuses on reassurance before something goes wrong. It is designed to feel like a calm companion rather than an alarm dashboard.

Current safety and communication features are prototype or demo implementations unless otherwise stated.

---

## Product Mission

> Walk alone. Never feel alone.

Traditional safety apps often focus mainly on what happens after an emergency.

Lumi is designed to improve how people feel before and during a journey by providing:

- calm reassurance
- emotional support
- low-cognitive-load actions
- easy access to help when needed
- a warm arrival experience

**Safety features protect people. Companionship changes how people feel.**

---

## Current Features

- 🌙 **Lumi companion experience**  
  Calm, non-judgemental language designed to feel supportive rather than robotic.

- 🏠 **Quick Home journey**  
  Start a common journey with minimal interaction.

- 🚶 **Journey flow**  
  Start, continue, and complete a simulated journey experience.

- 😟 **Uneasy Mode**  
  One-tap access to grounding prompts and simplified support actions.

- 🏡 **Welcome Home experience**  
  A warm arrival screen that treats arrival as an emotional moment, not only a completed status.

- 🔊 **Arrival voice greeting**  
  Optional browser-native speech playback using the Web Speech API, where supported.

- 🌍 **Multilingual interface**  
  English, 简体中文, Español, 日本語, and 한국어.

- 👥 **Trusted contact prototype**  
  Save and use demo contact details within the prototype flow.

- 🚨 **Emergency demo flow**  
  Clear prototype warnings and confirmation steps without falsely claiming real emergency contact.

- 🔒 **Privacy-first prototype**  
  Preferences and demo state are stored locally in the browser.

---

## Prototype Limitations

> **Important:** Lumi SafeWalk is not a replacement for emergency services. In a real emergency, contact the local emergency number.

- This is an MVP and browser prototype.
- It does not currently contact emergency services.
- It does not currently provide guaranteed live GPS tracking.
- It does not currently send real emergency messages or live-location updates.
- Browser voice support depends on the device and browser.
- Local preferences may be cleared if browser storage is reset.

---

## Supported Languages

| Language | Code |
| --- | --- |
| English | `en` |
| 简体中文 | `zh-CN` |
| Español | `es` |
| 日本語 | `ja` |
| 한국어 | `ko` |

The selected language is stored locally and can be changed within the app.

---

## Screenshots

Screenshots coming soon.

<!--
<div align="center">
  <img src="docs/screenshots/language-selection.png" width="240" alt="Lumi SafeWalk language selection screen">
  <img src="docs/screenshots/home.png" width="240" alt="Lumi SafeWalk home screen">
  <img src="docs/screenshots/active-journey.png" width="240" alt="Lumi active journey screen">
  <img src="docs/screenshots/uneasy-mode.png" width="240" alt="Lumi Uneasy Mode screen">
  <img src="docs/screenshots/companion.png" width="240" alt="Lumi companion screen">
  <img src="docs/screenshots/welcome-home.png" width="240" alt="Lumi Welcome Home screen">
  <img src="docs/screenshots/settings.png" width="240" alt="Lumi settings screen">
</div>
-->

Planned screenshot areas:

- Language selection
- Home
- Active journey
- Uneasy Mode
- Lumi companion
- Welcome Home
- Settings

---

## Run Locally

```bash
git clone <repository-url>
cd LumiSafeWalk
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173) in your browser.

Opening `index.html` directly may be restricted by browser security policies, especially for local storage, speech, and other browser APIs. Using a local static server is recommended for the most reliable prototype experience.

---

## Roadmap

### Completed

- [x] Companion-first onboarding
- [x] Quick Home journey
- [x] Journey flow
- [x] Uneasy Mode
- [x] Welcome Home experience
- [x] Optional arrival voice greeting
- [x] Five-language interface
- [x] Trusted contact prototype
- [x] Emergency demo flow
- [x] Responsive mobile UI
- [x] LocalStorage persistence

### Next

- [ ] Add repository screenshots
- [ ] Deploy a live demo
- [ ] Conduct structured user testing
- [ ] Improve browser voice compatibility
- [ ] Refine accessibility testing
- [ ] Add a formal Privacy Policy
- [ ] Terms of Use
- [ ] Remove development-only UI from production mode

### Future

- [ ] Native iOS app
- [ ] Native Android app
- [ ] Real GPS integration
- [ ] Live location sharing
- [ ] Push notifications
- [ ] Secure backend
- [ ] Real trusted-contact messaging
- [ ] AI memory and personalisation
- [ ] Apple Watch support
- [ ] Wear OS support
- [ ] Offline safety mode

---

## Accessibility

Lumi is being designed with accessibility in mind. Accessibility is an ongoing design and testing priority, especially because the app may be used while someone is stressed, moving, or in low-light conditions.

- Large touch targets
- Readable typography
- Keyboard-friendly controls
- Visible focus states
- Strong colour contrast
- Reduced motion support
- Screen-reader-friendly labels
- Multilingual accessibility text
- Sound is optional and never the only way information is communicated

---

## Privacy

Lumi is currently an MVP prototype designed around consent and user control.

- Preferences are currently stored in browser `localStorage`.
- Users control language, sound, voice, and demo contact preferences.
- No automatic location sharing occurs in the current prototype.
- No emergency contact is notified automatically.
- No emergency service is contacted by this browser MVP.
- Lumi should not be treated as a secure production safety platform.

**Privacy-first is a design intention, not a claim of completed production-grade security.**

Future production features should continue to make sharing explicit, reversible, and easy to understand.

---

## Philosophy

Technology should not replace human care.

Technology should make people feel accompanied.

Lumi exists to make walking alone feel a little less lonely.

---

## Contributing

Lumi SafeWalk is currently an early-stage MVP.

Feedback is welcome, especially in the areas of:

- user experience
- accessibility
- translation quality
- safety language
- browser compatibility
- bug reports

Please open a GitHub Issue before submitting a major change.

---

## User Testing

The repository includes [`USER_TESTING.md`](USER_TESTING.md) for structured prototype testing notes.

Future testing should focus on:

- international students
- people living away from family
- people who regularly walk alone
- users with limited English confidence
- users testing the app at night or in low-light conditions

Key testing questions:

- Can the user start a Home journey in one or two taps?
- Can the user find Uneasy Mode immediately?
- Does the interface feel calm rather than alarming?
- Does the Welcome Home moment feel reassuring?
- Are the translations natural and easy to understand?
- Does the app reduce cognitive load while walking?

---

## License

A formal license file has not yet been added.

---

<div align="center">

Built around one simple belief.

**No one should have to feel alone on the way home.**

</div>
