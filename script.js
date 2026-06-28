const app = document.getElementById("app");

const CONTACT_STORAGE_KEY = "safewalkContact";
const WALK_STORAGE_KEY = "safewalkActiveWalk";
const FEEDBACK_STORAGE_KEY = "safewalkFeedback";

const safetyTips = [
  "Stay in well-lit areas when possible.",
  "Keep one ear free so you can stay aware of your surroundings.",
  "Let someone you trust know where you're heading.",
  "Trust your instincts. If something feels wrong, move to a safer place.",
];

const state = {
  mode: "planning",
  contact: null,
  isEditingContact: false,
  destination: "",
  selectedMinutes: 0,
  activeWalk: null,
  contactMessage: "",
  planningMessage: "Add where you're going and choose a check-in time.",
  activeMessage: "",
  crisisMessage: "Hold for 3 seconds when you want to send the demo alert.",
  sosMessage: "Hold for 3 seconds.",
  sosTriggered: false,
  feedbackMessage: "",
  testerMessage: "",
};

let walkTimerId;
let sosTimerId;
let sosProgressId;
let sosIsHolding = false;
let activeSosButton = null;

loadState();
render();
startWalkCountdown();

// One shared event listener keeps the app state-driven and easy to extend.
app.addEventListener("click", function (event) {
  const action = event.target.closest("[data-action]");

  if (!action) {
    return;
  }

  const actionName = action.dataset.action;

  if (actionName === "edit-contact") {
    state.isEditingContact = true;
    state.contactMessage = "";
    render();
  }

  if (actionName === "add-contact") {
    state.isEditingContact = true;
    state.contactMessage = "";
    state.contact = null;
    render();
  }

  if (actionName === "import-contact") {
    state.contactMessage = "Contact import is not available in this demo.";
    render();
  }

  if (actionName === "select-time") {
    state.selectedMinutes = Number(action.dataset.minutes);
    updateStartMessage();
    render();
  }

  if (actionName === "start-walk") {
    startSafeWalk();
  }

  if (actionName === "check-in") {
    arriveSafely();
  }

  if (actionName === "cancel-walk") {
    cancelWalk();
  }

  if (actionName === "plan-new-walk") {
    planNewWalk();
  }

  if (actionName === "open-crisis") {
    openCrisisMode();
  }

  if (actionName === "exit-crisis") {
    exitCrisisMode();
  }

  if (actionName === "silent-alert") {
    state.crisisMessage =
      "Silent alert prepared. Your trusted contact would receive your live location in a real version.";
    render();
  }

  if (actionName === "call-emergency") {
    state.crisisMessage = "Demo mode: emergency calling is not connected yet.";
    render();
  }

  if (actionName === "sound-alarm") {
    state.crisisMessage = "Demo mode: an alarm sound would play here.";
    render();
  }

  if (actionName === "save-feedback") {
    saveFeedback(action.dataset.feedback);
  }

  if (actionName === "export-feedback") {
    exportFeedback();
  }

  if (actionName === "reset-demo") {
    resetDemoData();
  }
});

app.addEventListener("submit", function (event) {
  if (event.target.id !== "contactForm") {
    return;
  }

  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();

  if (!name || !phone) {
    state.contactMessage = "Please enter a name and phone number.";
    render();
    return;
  }

  if (!isValidPhone(phone)) {
    state.contactMessage = "Please enter a valid phone number.";
    render();
    return;
  }

  state.contact = { name, phone };
  state.isEditingContact = false;
  state.contactMessage = "Trusted contact saved.";
  saveContact();
  render();
});

app.addEventListener("input", function (event) {
  if (event.target.id === "destinationInput") {
    state.destination = event.target.value;
    updateStartMessage();
    updateStartButton();
  }
});

app.addEventListener("pointerdown", function (event) {
  const button = event.target.closest("[data-action='hold-sos']");

  if (button) {
    startSosHold(button);
  }
});

document.addEventListener("pointerup", cancelSosHold);
document.addEventListener("pointercancel", cancelSosHold);

app.addEventListener("keydown", function (event) {
  const button = event.target.closest("[data-action='hold-sos']");

  if (button && (event.key === " " || event.key === "Enter")) {
    event.preventDefault();
    startSosHold(button);
  }
});

app.addEventListener("keyup", function (event) {
  if (event.target.closest("[data-action='hold-sos']")) {
    cancelSosHold();
  }
});

// Mode switching happens in one place so future screens can be added safely.
function setMode(mode) {
  state.mode = mode;
  render();
  focusCurrentHeading();
}

function render() {
  app.className = "app mode-" + state.mode;

  app.innerHTML = `
    ${state.mode === "crisis" ? "" : renderHeader()}
    ${renderStatusBanner()}
    ${renderDemoNotice()}
    <div class="screen-shell">
      ${renderCurrentScreen()}
    </div>
    ${state.mode === "planning" ? renderTesterTools() : ""}
    ${shouldShowStickySos() ? renderStickySos() : ""}
  `;
}

function focusCurrentHeading() {
  const focusHeading = function () {
    const heading = app.querySelector("[data-screen-title]");

    if (heading) {
      heading.focus();
    }
  };

  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(focusHeading);
  } else {
    setTimeout(focusHeading, 0);
  }
}

function renderHeader() {
  return `
    <header class="app-header">
      <h1>SafeWalk</h1>
      <p class="subtitle">A calm check-in for the journey ahead.</p>
    </header>
  `;
}

function renderStatusBanner() {
  const status = getStatusText();
  const isAlert = status !== "Status: Safe" && status !== "Status: Safe Walk Active";

  return `<p class="status-banner ${isAlert ? "alert" : ""}" aria-live="polite">${status}</p>`;
}

function renderDemoNotice() {
  return `
    <p class="demo-banner">
      Demo only. No real emergency messages or calls will be sent.
    </p>
  `;
}

function renderCurrentScreen() {
  if (state.mode === "active" && !state.activeWalk) {
    state.mode = "planning";
  }

  if (state.mode === "active") {
    return renderActiveScreen();
  }

  if (state.mode === "crisis") {
    return renderCrisisScreen();
  }

  if (state.mode === "arrived") {
    return renderArrivedScreen();
  }

  return renderPlanningScreen();
}

function renderPlanningScreen() {
  return `
    <section class="screen planning-screen">
      <section class="card">
        <h2 data-screen-title tabindex="-1">Plan Your Walk</h2>
        <p class="section-helper">Set the basics before you head out.</p>
      </section>

      <section class="card">
        <h2>Trusted Contact</h2>
        ${renderContactArea()}
        <p class="helper-message" aria-live="polite">${state.contactMessage}</p>
      </section>

      <section class="card">
        <h2>Safe Walk</h2>
        <p class="section-helper">Choose where you're going and when you'd like to check in.</p>

        <div class="form-field">
          <label for="destinationInput">Destination</label>
          <input
            id="destinationInput"
            type="text"
            placeholder="Where are you going?"
            autocomplete="off"
            value="${escapeHtml(state.destination)}"
          />
        </div>

        <p class="field-title">Estimated time</p>
        <div class="timer-options" aria-label="Choose estimated walk time">
          ${[15, 30, 60].map(renderTimerButton).join("")}
        </div>

        <button
          id="startWalkButton"
          class="primary-button ${canStartWalk() ? "ready" : ""}"
          type="button"
          data-action="start-walk"
          ${canStartWalk() ? "" : "disabled"}
          aria-disabled="${String(!canStartWalk())}"
        >
          Start My Safe Walk
        </button>
        <p id="walkSetupMessage" class="helper-message" aria-live="polite">${state.planningMessage}</p>
      </section>
    </section>
  `;
}

function renderContactArea() {
  if (state.contact && !state.isEditingContact) {
    return `
      <div class="contact-ready-card">
        <p class="ready-title">Your trusted contact is ready</p>
        <div class="contact-card">
          <div>
            <strong>${escapeHtml(state.contact.name)}</strong>
            <p>${escapeHtml(state.contact.phone)}</p>
          </div>
          <span>Configured</span>
        </div>
        <div class="small-action-row">
          <button class="secondary-small-button" type="button" data-action="edit-contact">
            Edit
          </button>
          <button class="secondary-small-button" type="button" data-action="add-contact">
            Add New
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="contact-card">
      <div>
        <strong>${state.contact ? escapeHtml(state.contact.name) : "Trusted Contact"}</strong>
        <p>${state.contact ? escapeHtml(state.contact.phone) : "Add someone you trust before you start."}</p>
      </div>
      <span>${state.contact ? "Configured" : "Not configured"}</span>
    </div>

    <form id="contactForm" class="form-stack">
      <div class="form-field">
        <div class="field-row">
          <label for="contactName">Trusted contact name</label>
          <button class="secondary-small-button" type="button" data-action="import-contact">
            Import
          </button>
        </div>
        <input
          id="contactName"
          type="text"
          placeholder="Example: Mum"
          autocomplete="name"
          value="${state.contact ? escapeHtml(state.contact.name) : ""}"
        />
      </div>

      <div class="form-field">
        <label for="contactPhone">Phone number</label>
        <input
          id="contactPhone"
          type="tel"
          placeholder="Example: 0400 000 000"
          autocomplete="tel"
          value="${state.contact ? escapeHtml(state.contact.phone) : ""}"
        />
      </div>

      <button class="primary-button" type="submit">Save Contact</button>
    </form>
  `;
}

function renderTimerButton(minutes) {
  const isSelected = state.selectedMinutes === minutes;

  return `
    <button
      class="timer-button ${isSelected ? "selected" : ""}"
      type="button"
      data-action="select-time"
      data-minutes="${minutes}"
      aria-pressed="${String(isSelected)}"
    >
      ${minutes} min
    </button>
  `;
}

function renderActiveScreen() {
  const walk = state.activeWalk;

  return `
    <section class="screen active-screen">
      <section class="card active-walk ${walk.status === "missed" ? "alert-state" : ""}">
        <p class="active-eyebrow">Walking to</p>
        <h2 data-screen-title tabindex="-1">${escapeHtml(walk.destination)}</h2>
        <p class="active-copy">We’re keeping track of your check-in timer.</p>

        <div class="countdown-hero">
          <strong id="timeRemaining">${getRemainingTime()}</strong>
          <span>remaining</span>
        </div>

        <div class="button-stack">
          <button class="success-button hero-action" type="button" data-action="check-in">
            I'm Safe
          </button>
          <button class="secondary-button" type="button" data-action="cancel-walk">
            End Walk
          </button>
        </div>
        <p class="helper-message" aria-live="polite">${state.activeMessage}</p>
      </section>

      <section class="safety-tip-card">
        <h2>💚 Tip</h2>
        <p>${escapeHtml(walk.safetyTip)}</p>
      </section>

      <section class="emergency-card compact-emergency">
        <button
          class="sos-button"
          type="button"
          data-action="open-crisis"
          aria-label="Open Emergency Mode"
        >
          <span>Emergency Mode</span>
        </button>
      </section>
    </section>
  `;
}

function renderCrisisScreen() {
  return `
    <section class="screen crisis-screen">
      <div class="emergency-screen-card">
        <p class="emergency-kicker">Crisis Mode</p>
        <h2 data-screen-title tabindex="-1">Need Help?</h2>
        <p id="emergencyStateMessage" aria-live="assertive">${state.crisisMessage}</p>
        <p class="demo-note crisis-note">Demo mode: no real message or call will be sent.</p>

        <button
          id="crisisSosButton"
          class="crisis-sos-button"
          type="button"
          data-action="hold-sos"
          aria-label="Hold SOS for 3 seconds"
          ${state.sosTriggered ? "disabled" : ""}
          aria-disabled="${String(state.sosTriggered)}"
        >
          <span>Hold SOS</span>
        </button>
        <p id="crisisSosMessage" class="sos-message" aria-live="assertive">${state.sosMessage}</p>

        <button class="secondary-button emergency-cancel-button" type="button" data-action="exit-crisis">
          I'm okay - close
        </button>

        <div class="emergency-actions crisis-actions">
          <button class="call-button" type="button" data-action="call-emergency" aria-label="Call Emergency demo action">
            Call Emergency
          </button>
          <button class="silent-button" type="button" data-action="silent-alert" aria-label="Silent Alert Demo action">
            Silent Alert Demo
          </button>
          <button class="alarm-button" type="button" data-action="sound-alarm" aria-label="Sound Alarm demo action">
            Sound Alarm
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderArrivedScreen() {
  return `
    <section class="screen arrived-screen">
      <section class="card arrived-card">
        <p class="active-label">Status: Safe</p>
        <h2 data-screen-title tabindex="-1">You arrived safely.</h2>
        <p class="active-copy">Tracking is now off.</p>
        <p class="helper-message">No alert was sent.</p>
        <div class="feedback-chips" aria-label="Optional route feedback">
          ${["Route felt safe", "Too dark", "Felt uncomfortable"]
            .map(renderFeedbackChip)
            .join("")}
        </div>
        <p class="helper-message" aria-live="polite">${state.feedbackMessage}</p>
        <button class="primary-button" type="button" data-action="plan-new-walk">
          Plan Another Walk
        </button>
      </section>
    </section>
  `;
}

function renderFeedbackChip(label) {
  return `
    <button class="feedback-chip" type="button" data-action="save-feedback" data-feedback="${escapeHtml(label)}">
      ${escapeHtml(label)}
    </button>
  `;
}

function renderStickySos() {
  return `
    <div class="sticky-emergency-bar">
      <p aria-live="polite">Demo mode: no real emergency message will be sent.</p>
      <button
        class="sticky-sos-button"
        type="button"
        data-action="open-crisis"
        aria-label="Open Emergency Mode"
      >
        SOS
      </button>
    </div>
  `;
}

function renderTesterTools() {
  return `
    <details class="tester-tools">
      <summary>Tester Tools</summary>
      <button class="text-button" type="button" data-action="export-feedback">
        Copy feedback data
      </button>
      <button class="text-button danger-text-button" type="button" data-action="reset-demo">
        Reset demo data
      </button>
      <p class="helper-message" aria-live="polite">${state.testerMessage || ""}</p>
    </details>
  `;
}

function shouldShowStickySos() {
  return state.mode === "planning" || state.mode === "active";
}

function getStatusText() {
  if (state.mode === "crisis") {
    return "Status: Alert Triggered";
  }

  if (state.mode === "active" && state.activeWalk?.status === "missed") {
    return "Status: Check-In Missed";
  }

  if (state.mode === "active") {
    return "Status: Safe Walk Active";
  }

  return "Status: Safe";
}

function startSafeWalk() {
  if (!canStartWalk()) {
    state.planningMessage = "Add a destination and choose a check-in time first.";
    render();
    return;
  }

  const startTime = Date.now();
  const endTime = startTime + state.selectedMinutes * 60 * 1000;

  state.activeWalk = {
    destination: state.destination.trim(),
    duration: state.selectedMinutes,
    startTime,
    endTime,
    status: "active",
    safetyTip: getRandomSafetyTip(),
  };
  state.activeMessage = "";
  state.feedbackMessage = "";

  saveActiveWalk();
  vibrateBriefly();
  setMode("active");
  startWalkCountdown();
}

function arriveSafely() {
  clearInterval(walkTimerId);
  state.activeWalk = null;
  state.activeMessage = "";
  state.feedbackMessage = "";
  localStorage.removeItem(WALK_STORAGE_KEY);
  setMode("arrived");
}

function cancelWalk() {
  clearInterval(walkTimerId);
  state.activeWalk = null;
  state.destination = "";
  state.selectedMinutes = 0;
  state.activeMessage = "";
  state.planningMessage = "Walk ended. You're back in planning mode.";
  localStorage.removeItem(WALK_STORAGE_KEY);
  setMode("planning");
}

function planNewWalk() {
  state.destination = "";
  state.selectedMinutes = 0;
  state.planningMessage = "Add where you're going and choose a check-in time.";
  setMode("planning");
}

// Timer logic derives the remaining time from endTime, so refreshes stay accurate.
function startWalkCountdown() {
  clearInterval(walkTimerId);

  if (!state.activeWalk || state.activeWalk.status !== "active") {
    return;
  }

  updateWalkCountdown();
  walkTimerId = setInterval(updateWalkCountdown, 1000);
}

function updateWalkCountdown() {
  if (!state.activeWalk) {
    clearInterval(walkTimerId);
    return;
  }

  if (Date.now() >= state.activeWalk.endTime) {
    clearInterval(walkTimerId);
    state.activeWalk.status = "missed";
    state.activeMessage = "Your check-in time passed. In a real version, your trusted contact would be notified.";
    saveActiveWalk();
    render();
    return;
  }

  const timer = document.getElementById("timeRemaining");

  if (timer) {
    timer.textContent = getRemainingTime();
  }
}

function getRemainingTime() {
  if (!state.activeWalk) {
    return "00:00";
  }

  return formatTime(Math.ceil((state.activeWalk.endTime - Date.now()) / 1000));
}

// localStorage keeps contact and active walk data across refresh.
function loadState() {
  const savedContact = localStorage.getItem(CONTACT_STORAGE_KEY);

  if (savedContact) {
    try {
      const parsedContact = JSON.parse(savedContact);

      if (isValidContact(parsedContact)) {
        state.contact = parsedContact;
      } else {
        localStorage.removeItem(CONTACT_STORAGE_KEY);
      }
    } catch (error) {
      localStorage.removeItem(CONTACT_STORAGE_KEY);
    }
  }

  const savedWalk = localStorage.getItem(WALK_STORAGE_KEY);

  if (!savedWalk) {
    return;
  }

  try {
    const parsedWalk = JSON.parse(savedWalk);

    if (!isValidWalk(parsedWalk)) {
      localStorage.removeItem(WALK_STORAGE_KEY);
      return;
    }

    state.activeWalk = parsedWalk;
    state.mode = "active";

    if (Date.now() >= state.activeWalk.endTime) {
      state.activeWalk.status = "missed";
      state.activeMessage = "Your check-in time passed. In a real version, your trusted contact would be notified.";
      saveActiveWalk();
    }
  } catch (error) {
    localStorage.removeItem(WALK_STORAGE_KEY);
    state.activeWalk = null;
  }
}

function isValidContact(contact) {
  return Boolean(
    contact &&
      typeof contact.name === "string" &&
      contact.name.trim() &&
      typeof contact.phone === "string" &&
      isValidPhone(contact.phone)
  );
}

function isValidPhone(phone) {
  const digitsOnly = phone.replace(/\D/g, "");

  return digitsOnly.length >= 7;
}

function isValidWalk(walk) {
  return Boolean(
    walk &&
      typeof walk.destination === "string" &&
      walk.destination.trim() &&
      Number.isFinite(walk.duration) &&
      Number.isFinite(walk.startTime) &&
      Number.isFinite(walk.endTime) &&
      typeof walk.safetyTip === "string" &&
      (walk.status === "active" || walk.status === "missed")
  );
}

function saveContact() {
  if (state.contact) {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(state.contact));
  }
}

function saveActiveWalk() {
  if (state.activeWalk) {
    localStorage.setItem(WALK_STORAGE_KEY, JSON.stringify(state.activeWalk));
  }
}

function saveFeedback(feedback) {
  let savedFeedback = [];

  try {
    savedFeedback = JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || "[]");
  } catch (error) {
    savedFeedback = [];
  }

  if (!Array.isArray(savedFeedback)) {
    savedFeedback = [];
  }

  savedFeedback.push({
    feedback,
    createdAt: Date.now(),
  });

  localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(savedFeedback));
  state.feedbackMessage = "Thanks - saved on this device.";
  render();
}

function exportFeedback() {
  const feedbackData = localStorage.getItem(FEEDBACK_STORAGE_KEY) || "[]";
  const output = formatFeedbackForExport(feedbackData);

  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(output)
      .then(function () {
        state.testerMessage = "Feedback data copied.";
        render();
      })
      .catch(function () {
        state.testerMessage = output;
        render();
      });
    return;
  }

  state.testerMessage = output;
  render();
}

function formatFeedbackForExport(feedbackData) {
  try {
    return JSON.stringify(JSON.parse(feedbackData), null, 2);
  } catch (error) {
    return "[]";
  }
}

function resetDemoData() {
  clearInterval(walkTimerId);
  clearTimeout(sosTimerId);
  clearInterval(sosProgressId);
  localStorage.removeItem(CONTACT_STORAGE_KEY);
  localStorage.removeItem(WALK_STORAGE_KEY);
  localStorage.removeItem(FEEDBACK_STORAGE_KEY);

  state.mode = "planning";
  state.contact = null;
  state.isEditingContact = false;
  state.destination = "";
  state.selectedMinutes = 0;
  state.activeWalk = null;
  state.contactMessage = "";
  state.planningMessage = "Demo data reset. You can start fresh.";
  state.activeMessage = "";
  state.crisisMessage = "Hold for 3 seconds when you want to send the demo alert.";
  state.sosMessage = "Hold for 3 seconds.";
  state.sosTriggered = false;
  state.feedbackMessage = "";
  state.testerMessage = "Demo data cleared.";
  sosIsHolding = false;
  activeSosButton = null;
  render();
}

// SOS hold logic lives separately from mode rendering so it can be reused later.
function openCrisisMode() {
  state.crisisMessage = "Hold for 3 seconds when you want to send the demo alert.";
  state.sosMessage = "Hold for 3 seconds.";
  state.sosTriggered = false;
  setMode("crisis");
}

function exitCrisisMode() {
  resetSosState();

  if (state.activeWalk) {
    setMode("active");
  } else {
    setMode("planning");
  }
}

function startSosHold(button) {
  if (sosIsHolding || state.sosTriggered) {
    return;
  }

  const holdStartedAt = Date.now();

  activeSosButton = button;
  sosIsHolding = true;
  activeSosButton.classList.add("holding");
  activeSosButton.style.setProperty("--sos-progress", "0deg");
  state.sosMessage = "Hold for 3 seconds.";
  updateCrisisText();

  clearTimeout(sosTimerId);
  clearInterval(sosProgressId);

  sosProgressId = setInterval(function () {
    const elapsed = Date.now() - holdStartedAt;
    const progress = Math.min(elapsed / 3000, 1);
    const degrees = Math.round(progress * 360);
    const secondsLeft = Math.max(Math.ceil((3000 - elapsed) / 1000), 1);

    activeSosButton.style.setProperty("--sos-progress", degrees + "deg");

    if (secondsLeft < 3) {
      state.sosMessage = formatSosCountdown(secondsLeft);
      updateCrisisText();
    }
  }, 50);

  sosTimerId = setTimeout(function () {
    clearInterval(sosProgressId);
    sosIsHolding = false;

    if (activeSosButton) {
      activeSosButton.classList.remove("holding");
      activeSosButton.style.setProperty("--sos-progress", "360deg");
    }

    activeSosButton = null;
    state.sosTriggered = true;
    state.crisisMessage =
      "Demo alert sent. In a real version, your trusted contact would be notified.";
    state.sosMessage =
      "Demo alert triggered.";
    render();
  }, 3000);
}

function cancelSosHold() {
  if (!sosIsHolding) {
    return;
  }

  clearTimeout(sosTimerId);
  clearInterval(sosProgressId);
  resetSosState();
  updateCrisisText();
}

function resetSosState() {
  sosIsHolding = false;

  if (activeSosButton) {
    activeSosButton.classList.remove("holding");
    activeSosButton.style.setProperty("--sos-progress", "0deg");
  }

  activeSosButton = null;
  state.sosMessage = "Hold for 3 seconds.";
}

function updateCrisisText() {
  const crisisMessage = document.getElementById("crisisSosMessage");

  if (crisisMessage) {
    crisisMessage.textContent = state.sosMessage;
  }
}

function updateStartMessage() {
  state.planningMessage = canStartWalk()
    ? "Ready when you are."
    : "Add where you're going and choose a check-in time.";
}

function updateStartButton() {
  const button = document.getElementById("startWalkButton");
  const message = document.getElementById("walkSetupMessage");

  if (!button || !message) {
    return;
  }

  button.disabled = !canStartWalk();
  button.setAttribute("aria-disabled", String(!canStartWalk()));
  button.classList.toggle("ready", canStartWalk());
  message.textContent = state.planningMessage;
}

function canStartWalk() {
  return state.destination.trim().length > 0 && state.selectedMinutes > 0;
}

// Optional haptic feedback: unsupported browsers simply skip it.
function vibrateBriefly() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(40);
  }
}

function getRandomSafetyTip() {
  const randomIndex = Math.floor(Math.random() * safetyTips.length);

  return safetyTips[randomIndex];
}

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(totalSeconds, 0);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function formatSosCountdown(secondsLeft) {
  if (secondsLeft === 1) {
    return "1 second remaining...";
  }

  return secondsLeft + " seconds remaining...";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
