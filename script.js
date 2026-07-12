const app = document.getElementById("app");
const splash = document.getElementById("splash");
const LUMI_MARK_SRC = "assets/brand/lumi-logo.svg";
const LUMI_SPLASH_KEY = "lumiSplashShown";

const STORAGE_KEYS = {
  userProfile: "lumiUserProfile",
  companionProfile: "lumiCompanionProfile",
  contacts: "lumiTrustedContacts",
  preferences: "lumiPreferences",
  activeJourney: "lumiActiveJourney",
  recentDestination: "lumiRecentDestination",
  homeDestination: "lumiHomeDestination",
  soundPreferences: "lumiSoundPreferences",
  arrivalVoiceEnabled: "lumiArrivalVoiceEnabled",
  arrivalWelcomePlayed: "lumiArrivalWelcomePlayed",
  language: "lumiLanguage",
  onboarding: "lumiOnboardingComplete",
  feedback: "safewalkFeedback",
};

/**
 * @typedef {"calm" | "nervous" | "uneasy" | "urgent"} EmotionalState
 * @typedef {"planning" | "active" | "missed-check-in" | "arrived" | "cancelled"} JourneyStatus
 * @typedef {"granted" | "denied" | "prompt" | "unavailable"} PermissionStatus
 * @typedef {{ name: string }} UserProfile
 * @typedef {{ name: string, style: "Quiet company" | "Gentle check-ins" | "Chat with me", voice: string }} CompanionProfile
 * @typedef {{ id: string, name: string, phone: string, isPrimary: boolean, alerts: { journeyUpdates: boolean, missedCheckIns: boolean, emergencyAlerts: boolean } }} TrustedContact
 * @typedef {{ id: string, destination: string, transportMode: string, companionStyle: string, checkInFrequency: string, shareUpdates: boolean, contactId: string, startTime: number, endTime: number, status: JourneyStatus, missedPromptStep: number, lastCheckInAt: number }} Journey
 * @typedef {{ id: string, journeyId: string, dueAt: number, status: "pending" | "answered" | "missed" }} CheckIn
 * @typedef {{ id: string, type: string, status: "prepared" | "demo-only" | "failed" | "sent", createdAt: number, message: string }} SafetyAlert
 * @typedef {{ soundMode: "silent" | "gentle" | "voice", arrivalVoiceEnabled: boolean, preferredVoiceName: string, speechRate: number, speechVolume: number, reduceAudioSurprises: boolean }} SoundPreferences
 * @typedef {{ theme: "system" | "light" | "dark", quietMode: boolean, checkInFrequency: string, largeText: boolean, highContrast: boolean, reducedMotion: boolean, haptics: boolean, discreetMode: boolean, instantEmergencyActions: boolean }} UserPreferences
 */

const mockPermissions = {
  location: "prompt",
  notifications: "prompt",
  contacts: "unavailable",
  backgroundLocation: "unavailable",
};

const supportedLanguages = [
  { code: "en", name: "English", speechLang: "en-AU" },
  { code: "zh-CN", name: "简体中文", speechLang: "zh-CN" },
  { code: "es", name: "Español", speechLang: "es-ES" },
  { code: "ja", name: "日本語", speechLang: "ja-JP" },
  { code: "ko", name: "한국어", speechLang: "ko-KR" },
];

const translations = {
  en: {
    common: {
      allow: "Allow",
      cancel: "Cancel",
      confirm: "Confirm",
      continue: "Continue",
      done: "Done",
      help: "Help",
      notNow: "Not now",
      stop: "Stop",
      settings: "Settings",
      home: "Home",
      journey: "Journey",
      contacts: "Contacts",
      lumi: "Lumi",
      primary: "primary",
      prototypeMode: "Prototype mode. No alert has been sent.",
      savedOnDevice: "Saved on this device.",
      noAlertSent: "No alert was sent.",
      changeAnytime: "You can change this anytime.",
      friend: "friend",
    },
    brand: {
      imHere: "I’m here.",
      readyWhen: "Ready when you are.",
      headHomeTogether: "Let’s head home together.",
      welcomeHome: "Welcome home.",
      nextTime: "I’ll be here next time.",
      aboutTitle: "About Lumi",
      aboutCopy: "Lumi is designed to feel like a quiet companion while you walk.",
      version: "Prototype MVP",
      tagline: "Walk alone. Never feel alone.",
    },
    language: {
      title: "Choose your language",
      description: "You can change this anytime.",
      current: "Current language",
    },
    onboarding: {
      progress: "Onboarding progress",
      welcomeTitle: "You may walk alone, but you don’t have to feel alone.",
      welcomeBody: "I’m {companion}. I can stay with you during journeys, check in gently, and help you reach someone you trust when you need support.",
      meetLumi: "Meet {companion}",
      takesLess: "Takes less than 30 seconds.",
      setupLater: "Set up later",
      personalTitle: "What should I call you?",
      yourName: "Your name",
      companionName: "Companion name",
      permissionsTitle: "Choose what feels comfortable.",
      permissionsBody: "You stay in control. You can change these choices later.",
      location: "Location",
      locationCopy: "Helps Lumi support journey and last-known-location features when device permissions are available.",
      notifications: "Notifications",
      notificationsCopy: "Allows gentle check-ins while you’re on a journey.",
      allowedPreference: "Allowed in this prototype preference",
      readyTitle: "Hi {name}, I’m {companion}.",
      readyBody: "I’m here whenever you want company on the way home.",
      voiceTitle: "Would you like {companion} to welcome you home?",
      voiceBody: "When you arrive, {companion} can gently say, “Welcome home.”",
      turnOnVoice: "Turn on voice",
      stopPreview: "Stop preview",
      walkTogether: "Let’s walk together",
      exploreApp: "Explore the app",
    },
    home: {
      greetingMorning: "Good morning, {name}.",
      greetingAfternoon: "Good afternoon, {name}.",
      greetingEvening: "Good evening, {name}.",
      greetingLate: "It’s late, {name}. I’m here with you.",
      readyMessage: "I’m here. Ready when you are.",
      goHome: "Let’s go home",
      otherDestination: "Choose another destination",
      readyStatus: "Lumi is ready to walk with you.",
      setHomeStatus: "Set Home once, then start in one tap.",
      whereHome: "Where is home?",
      homeHelp: "Use a simple name. No map or address is needed in this prototype.",
      homeName: "Home name",
      saveGoHome: "Save and go home",
      addHome: "Add a simple Home name first.",
      needSupport: "Need support?",
    },
    destinations: {
      choose: "Choose destination",
      where: "Where are we going?",
      home: "Home",
      university: "University",
      work: "Work",
      library: "Library",
      recent: "Recent destination",
      somewhereElse: "Somewhere else",
      typeDestination: "Type a destination",
    },
    journey: {
      walkingWithLumi: "Walking with {companion}",
      setupTitle: "Let’s get you there together.",
      destination: "Destination",
      destinationPlaceholder: "Home, station, hotel...",
      estimatedArrival: "Estimated arrival",
      minutes: "{value} minutes",
      transport: "Transport",
      walking: "Walking",
      publicTransport: "Public transport",
      rideshare: "Rideshare",
      driving: "Driving",
      other: "Other",
      trustedContact: "Trusted contact",
      noContact: "No contact selected",
      shareUpdates: "Share journey updates",
      demoUpdates: "Demo only until messaging and location integrations are connected.",
      quietCompany: "Quiet company",
      gentleCheckIns: "Gentle check-ins",
      chatWithMe: "Chat with me",
      noCheckIns: "No check-ins",
      fiveMin: "5 min",
      tenMin: "10 min",
      fifteenMin: "15 min",
      smart: "Smart",
      start: "Start our journey",
      ready: "Ready when you are.",
      addDestination: "Add a destination to begin.",
      togetherMessage: "We’ll get there together.",
      startHome: "Hi {name}. Let’s head home together.",
      startOther: "I’m with you. Let’s go together.",
      withQuietly: "Lumi is with you quietly.",
      details: "Journey details",
      progress: "Journey progress",
      arriveAbout: "Arrive about",
      checkIns: "Check-ins",
      contact: "Contact",
      updates: "Updates",
      notSet: "Not set",
      notShared: "Not shared",
      demoOnly: "Demo only",
      activeDemo: "Journey active in demo mode. No live location is being shared.",
      uneasy: "I feel uneasy",
      arrived: "I’ve arrived",
      end: "End journey",
      ended: "Journey ended. I’m still here if you want company.",
      missed: "I haven’t heard from you. What would you like me to do?",
      missedShort: "Check-in needs your response.",
      arrivalPassed: "Your arrival time has passed. If I don’t hear from you, I’ll check again and show your support options.",
      checkingIn: "Just checking in. Are you okay?",
      thankYou: "Thank you. I’m still here with you.",
      okay: "I’m okay",
      okayNow: "I’m okay right now",
      notifyContact: "Notify my contact",
      callEmergency: "Call emergency services",
      supportOptions: "Show support options",
      almostHome: "Almost home.",
      almostThere: "Almost there.",
      remaining: "{time} remaining",
    },
    journeyMessages: [
      "I’m still here.",
      "You’re doing well.",
      "One step at a time.",
      "We’re getting closer.",
      "No rush.",
      "Almost home.",
    ],
    uneasy: {
      intro: "You don’t need to type much.",
      notes: "Notes",
      imHere: "I’m here.",
      imHereWithYou: "I’m here with you.",
      slowBreath: "Take one slow breath.",
      stayWithMe: "Stay with me",
      contactPerson: "Contact my person",
      urgentHelp: "I need urgent help",
      okayNow: "I’m okay now",
      discreetMode: "Discreet mode",
      discreetCopy: "Shows a neutral screen. Prototype safety actions stay demo-only.",
    },
    stay: {
      noExplain: "You don’t have to explain everything.",
      stayForWhile: "I can stay with you for a while.",
      quiet: "Sit with me quietly",
      quietCopy: "Soft breathing and minimal words.",
      talk: "Talk to me",
      talkCopy: "Open the Lumi conversation.",
      grounded: "Help me feel grounded",
      groundedCopy: "One small prompt at a time.",
      contact: "Help me contact someone",
      contactCopy: "Prepare contact options.",
      groundingMessages: [
        "There’s nothing you need to solve right this second.",
        "Let’s take this one moment at a time.",
        "Notice where your feet are.",
        "Take one slow breath. No need to force it.",
        "I’m staying here with you.",
      ],
    },
    arrival: {
      here: "You’re here.",
      welcomeHome: "Welcome home, {name}.",
      welcomeBack: "Welcome back, {name}.",
      madeItTogether: "I’m glad we made it back together.",
      fullWelcome: "Welcome home, {name}. I’m glad we made it back together.",
      madeIt: "I’m glad we made it.",
      relax: "You can relax now.",
      rest: "Get some rest.",
      safeSound: "Safe and sound.",
      replayWelcome: "Replay welcome",
      hearWelcome: "Hear Lumi’s welcome",
      welcoming: "Lumi is welcoming you home.",
      voiceUnavailable: "Voice is not available in this browser.",
      welcomeReady: "Welcome is ready when you return.",
      chimePlayed: "A soft arrival chime played.",
      welcomeComplete: "Welcome complete.",
      welcomePaused: "Welcome paused.",
      voiceFailed: "Voice could not play in this browser.",
      previewWelcome: "Hi, I’m {companion}. I’ll be here when you get home.",
      finish: "Done",
      saveDestination: "Save this destination",
      savedDestination: "Saved on this device as a quick destination.",
      reflectionQuestion: "How did this journey feel?",
      comfortable: "Comfortable",
      slightlyUneasy: "A little uneasy",
      difficult: "Difficult",
    },
    contacts: {
      title: "Trusted contacts",
      heading: "Who would you like {companion} to contact if you need support?",
      privacy: "You choose who is contacted and what is shared. In this prototype, nothing is sent.",
      add: "Add trusted contact",
      noneTitle: "No trusted contacts yet.",
      noneCopy: "You can still use Lumi. Contact alerts will stay in demo mode until someone is added.",
      name: "Name",
      phone: "Phone",
      exampleName: "Example: Alex",
      examplePhone: "Example: 0400 000 000",
      journeyUpdates: "Journey updates",
      journeyUpdatesCopy: "Prepared in demo mode only.",
      missedCheckIns: "Missed check-ins",
      missedCheckInsCopy: "Can notify this person when real messaging is connected.",
      emergencyAlerts: "Emergency alerts",
      emergencyAlertsCopy: "Requires user consent and a real alert service.",
      save: "Save contact",
      saved: "{name} is saved as a trusted contact.",
      removed: "Trusted contact removed.",
      primaryUpdated: "Primary trusted contact updated.",
      edit: "Edit",
      remove: "Remove",
      primary: "Primary",
      invalid: "Please add a name and a valid phone number.",
    },
    settings: {
      title: "Settings",
      heading: "Make Lumi feel right for you.",
      language: "Language",
      currentLanguage: "Current selected language",
      companion: "Companion",
      companionName: "Companion name",
      homeDestination: "Home destination",
      companionVoice: "Companion voice",
      warmVoice: "Warm calm voice",
      lowVoice: "Low quiet voice",
      voiceOff: "Voice placeholder off",
      theme: "Theme",
      system: "System",
      light: "Light",
      dark: "Dark",
      quietMode: "Quiet mode",
      quietModeCopy: "Fewer words and softer prompts.",
      defaultCheckIns: "Default check-ins",
      sound: "Sound",
      soundIntro: "Lumi can welcome you home when your journey ends.",
      soundMode: "Sound mode",
      silent: "Silent",
      gentle: "Gentle sounds only",
      voice: "Lumi voice",
      arrivalVoice: "Welcome me when I arrive",
      arrivalVoiceCopy: "When you arrive, Lumi can gently read your welcome in your selected language.",
      reduceAudio: "Reduce audio surprises",
      reduceAudioCopy: "Do not auto-play the arrival chime or voice. Show a button instead.",
      voiceSelect: "Voice",
      systemDefault: "System default",
      speechRate: "Speech rate",
      speechVolume: "Speech volume",
      voiceMayVary: "Voice quality may vary if this device has no matching voice.",
      safety: "Safety",
      safetyCopy: "Emergency calling, SMS, live location, background monitoring, and push notifications need native integrations or a backend. This app uses a transparent demo adapter today.",
      locationSharing: "Location sharing",
      status: "Status: {status}",
      instantEmergency: "Instant emergency actions",
      instantEmergencyCopy: "Keep off unless real integrations and consent are configured.",
      testSafety: "Test safety flow",
      testSafetyCopy: "This is a test. No alert will be sent.",
      accessibility: "Accessibility",
      largeText: "Large text",
      largeTextCopy: "Bigger interface text.",
      highContrast: "High contrast",
      highContrastCopy: "Stronger borders and text.",
      reducedMotion: "Reduced motion",
      reducedMotionCopy: "Less animation.",
      haptics: "Haptic feedback",
      hapticsCopy: "Where supported by the browser/device.",
      privacy: "Privacy",
      locationPermission: "Location permission",
      locationPermissionCopy: "Needed for current or last-known location in a production app.",
      notificationPermission: "Notification permission",
      notificationPermissionCopy: "Needed for check-ins outside the open app.",
      deleteJourney: "Delete journey history",
      deleteAccount: "Delete account data placeholder",
      aboutLumi: "About Lumi",
    },
    privacy: {
      sharingControl: "You choose what is shared.",
      contactControl: "You choose who is contacted.",
      localPrototype: "Your preferences stay on this device in this prototype.",
      localDemo: "Local demo data stays on this device. No account, live monitoring, backend storage, or third-party sharing is connected.",
    },
    emergency: {
      title: "Emergency support",
      choose: "Choose the help you need right now.",
      prototypeWarning: "This prototype cannot contact emergency services.",
      callLocalNumber: "In a real emergency, call your local emergency number.",
      noRealAction: "No real call, text, alarm, or live location sharing will happen here.",
      call: "Call emergency services",
      trustedContact: "Contact my person",
      location: "Share my live location",
      alarm: "Sound an alarm",
      silent: "Silent alert",
      actionNow: "{label} now?",
      confirmCopy: "This prototype cannot complete that action. Real-world emergency actions require permissions, contact details, native device capability, and your consent. Confirming here will only show a prepared demo status.",
      prepared: "{label} is ready to confirm.",
      silentPrepared: "Your alert is being prepared.",
      demoResult: "{label} is prepared in demo mode. No real alert, call, SMS, alarm, or location share was completed.",
    },
    chat: {
      here: "Here with you",
      present: "{companion} is present",
      suggested: "Suggested replies",
      initial: "I’m here with you. Would you like some company?",
      talk: "Talk to me",
      quiet: "Stay quiet with me",
      longer: "How much longer?",
      nervous: "I’m feeling nervous",
      friend: "Contact my friend",
      safe: "I’m safe now",
      nervousResponse: "I’m here. You don’t need to type much.",
      friendResponse: "I can help you prepare that. No message will be sent without your choice.",
      safeResponse: "You’re here safely. I’m glad you made it.",
      longerResponse: "About {time} to go.",
      defaultResponse: "I’m still here. We can keep talking, or sit quietly for a while.",
    },
    tester: {
      title: "Tester tools",
      copy: "Copy feedback data",
      reset: "Reset demo data",
      cleared: "Demo data cleared.",
      copied: "Feedback data copied.",
      cannotSave: "This browser could not save that preference.",
      cannotClear: "This browser could not clear saved data.",
      feedbackThanks: "Thanks. Saved on this device.",
    },
    emotion: {
      question: "How are you feeling?",
      calm: "Calm",
      nervous: "A little nervous",
      uneasy: "Uneasy",
      urgent: "Urgent",
    },
    permissions: {
      granted: "granted",
      denied: "denied",
      prompt: "not yet chosen",
      unavailable: "unavailable in this prototype",
    },
    time: {
      shortHour: "h",
      shortMinute: "m",
    },
  },
};

translations["zh-CN"] = mergeTranslations(translations.en, {
  common: {
    allow: "允许",
    cancel: "取消",
    confirm: "确认",
    continue: "继续",
    done: "完成",
    help: "帮助",
    notNow: "暂不",
    settings: "设置",
    home: "首页",
    journey: "行程",
    contacts: "联系人",
    prototypeMode: "原型模式。没有发送任何提醒。",
    savedOnDevice: "已保存在这台设备上。",
    noAlertSent: "没有发送任何提醒。",
    changeAnytime: "你可以随时更改。",
    friend: "朋友",
  },
  brand: {
    imHere: "我在这里。",
    readyWhen: "准备好了我们就出发。",
    headHomeTogether: "我们一起回家。",
    welcomeHome: "欢迎回家。",
    nextTime: "下次需要时，我还会在这里。",
    aboutTitle: "关于 Lumi",
    aboutCopy: "Lumi 旨在像安静的陪伴者一样，在你走路时陪在身边。",
    version: "MVP 原型",
    tagline: "一个人走路，也不必感觉孤单。",
  },
  language: {
    title: "选择语言",
    description: "你可以随时更改。",
    current: "当前语言",
  },
  onboarding: {
    welcomeTitle: "你可以一个人走路，但不必感觉孤单。",
    welcomeBody: "我是 {companion}。我可以在路上陪着你，温柔地确认你的状态，并在你需要时帮助你联系信任的人。",
    meetLumi: "认识 {companion}",
    takesLess: "不到 30 秒。",
    setupLater: "稍后设置",
    personalTitle: "我该怎么称呼你？",
    yourName: "你的名字",
    companionName: "陪伴者名字",
    permissionsTitle: "选择你觉得舒服的设置。",
    permissionsBody: "你始终掌控。之后也可以更改。",
    location: "位置",
    locationCopy: "在设备权限可用时，帮助 Lumi 支持行程和最后已知位置功能。",
    notifications: "通知",
    notificationsCopy: "在你行程中允许温和的确认提醒。",
    allowedPreference: "已在原型偏好中允许",
    readyTitle: "你好，{name}，我是 {companion}。",
    readyBody: "当你想在回家路上有人陪着时，我就在这里。",
    voiceTitle: "你想让 {companion} 在到达时欢迎你回家吗？",
    voiceBody: "到达时，{companion} 可以轻声说：“欢迎回家。”",
    turnOnVoice: "开启语音",
    stopPreview: "停止预览",
    walkTogether: "一起走吧",
    exploreApp: "浏览应用",
  },
  home: {
    greetingMorning: "早上好，{name}。",
    greetingAfternoon: "下午好，{name}。",
    greetingEvening: "晚上好，{name}。",
    greetingLate: "已经很晚了，{name}。我会陪着你。",
    readyMessage: "我在这里，准备好了我们就出发。",
    goHome: "一起回家",
    otherDestination: "选择其他目的地",
    readyStatus: "Lumi 已准备好陪你走。",
    setHomeStatus: "设置一次家，就能一键开始。",
    whereHome: "哪里是家？",
    homeHelp: "用一个简单名称即可。这个原型不需要地图或地址。",
    homeName: "家的名称",
    saveGoHome: "保存并回家",
    addHome: "请先添加一个简单的家名称。",
    needSupport: "需要支持吗？",
  },
  destinations: {
    choose: "选择目的地",
    where: "我们要去哪里？",
    home: "家",
    university: "大学",
    work: "工作地点",
    library: "图书馆",
    recent: "最近目的地",
    somewhereElse: "其他地方",
    typeDestination: "输入目的地",
  },
  journey: {
    walkingWithLumi: "{companion} 正陪你走",
    setupTitle: "我们一起到达那里。",
    destination: "目的地",
    destinationPlaceholder: "家、车站、酒店...",
    estimatedArrival: "预计到达",
    minutes: "{value} 分钟",
    transport: "交通方式",
    walking: "步行",
    publicTransport: "公共交通",
    rideshare: "网约车",
    driving: "驾车",
    other: "其他",
    trustedContact: "信任联系人",
    noContact: "未选择联系人",
    shareUpdates: "分享行程更新",
    demoUpdates: "在消息和位置集成连接前仅为演示。",
    quietCompany: "安静陪伴",
    gentleCheckIns: "温和确认",
    chatWithMe: "和我聊天",
    noCheckIns: "不确认",
    smart: "智能",
    start: "开始我们的行程",
    ready: "准备好了就开始。",
    addDestination: "添加目的地即可开始。",
    togetherMessage: "我们会一起到达。",
    startHome: "你好，{name}。我们一起回家。",
    startOther: "我在这里。我们一起走。",
    withQuietly: "Lumi 正安静地陪着你。",
    details: "行程详情",
    progress: "行程进度",
    arriveAbout: "大约到达",
    checkIns: "确认",
    contact: "联系人",
    updates: "更新",
    notSet: "未设置",
    notShared: "未分享",
    demoOnly: "仅演示",
    activeDemo: "行程处于演示模式。没有分享实时位置。",
    uneasy: "我有点不安",
    arrived: "我到了",
    end: "结束行程",
    ended: "行程已结束。如果你还想要陪伴，我还在。",
    missed: "我还没有收到你的回应。你想让我怎么做？",
    missedShort: "需要回应确认。",
    arrivalPassed: "预计到达时间已过。如果我没有收到回应，我会再次确认并显示支持选项。",
    checkingIn: "简单确认一下。你还好吗？",
    thankYou: "谢谢。我还在陪着你。",
    okay: "我没事",
    okayNow: "我现在没事",
    notifyContact: "通知我的联系人",
    callEmergency: "呼叫紧急服务",
    supportOptions: "显示支持选项",
    almostHome: "快到家了。",
    almostThere: "快到了。",
    remaining: "剩余 {time}",
  },
  journeyMessages: ["我一直都在。", "你做得很好。", "一步一步来。", "我们越来越近了。", "不用着急。", "快到家了。"],
  uneasy: {
    intro: "你不需要输入太多。",
    notes: "笔记",
    imHere: "我在这里。",
    imHereWithYou: "我在这里。",
    slowBreath: "慢慢深呼吸一次。",
    stayWithMe: "陪着我",
    contactPerson: "联系我的信任联系人",
    urgentHelp: "我需要紧急帮助",
    okayNow: "我现在没事了",
    discreetMode: "低调模式",
    discreetCopy: "显示中性界面。原型中的安全操作仍为演示。",
  },
  arrival: {
    here: "你到了。",
    welcomeHome: "欢迎回家，{name}。",
    welcomeBack: "欢迎回来，{name}。",
    madeItTogether: "很高兴陪你一起平安回来。",
    fullWelcome: "欢迎回家，{name}。很高兴陪你一起平安回来。",
    madeIt: "很高兴我们到了。",
    relax: "现在可以放松一下。",
    rest: "好好休息一下。",
    safeSound: "平安到达。",
    replayWelcome: "再次播放欢迎语",
    hearWelcome: "听 Lumi 欢迎你回家",
    welcoming: "Lumi 正在欢迎你回家。",
    voiceUnavailable: "这个浏览器不支持语音。",
    welcomeReady: "你回来后可以播放欢迎语。",
    chimePlayed: "已播放柔和的到达提示音。",
    welcomeComplete: "欢迎语播放完成。",
    welcomePaused: "欢迎语已暂停。",
    voiceFailed: "这个浏览器无法播放语音。",
    previewWelcome: "你好，我是 {companion}。你到家时我会在这里。",
    finish: "完成",
    saveDestination: "保存这个目的地",
    savedDestination: "已作为快捷目的地保存在这台设备上。",
    reflectionQuestion: "这段路感觉怎么样？",
    comfortable: "感觉舒适",
    slightlyUneasy: "有一点不安",
    difficult: "感觉很困难",
  },
  contacts: {
    title: "信任联系人",
    heading: "如果你需要支持，希望 {companion} 联系谁？",
    privacy: "由你决定联系谁、分享什么。在这个原型中不会发送任何信息。",
    add: "添加信任联系人",
    noneTitle: "还没有信任联系人。",
    noneCopy: "你仍然可以使用 Lumi。在添加联系人之前，联系人提醒保持演示模式。",
    name: "姓名",
    phone: "电话",
    journeyUpdates: "行程更新",
    journeyUpdatesCopy: "仅在演示模式中准备。",
    missedCheckIns: "未回应确认",
    missedCheckInsCopy: "连接真实消息服务后可通知此人。",
    emergencyAlerts: "紧急提醒",
    emergencyAlertsCopy: "需要用户同意和真实提醒服务。",
    save: "保存联系人",
    saved: "{name} 已保存为信任联系人。",
    removed: "信任联系人已删除。",
    primaryUpdated: "主要信任联系人已更新。",
    edit: "编辑",
    remove: "删除",
    primary: "主要",
    invalid: "请添加姓名和有效电话号码。",
  },
  settings: {
    title: "设置",
    heading: "让 Lumi 更适合你。",
    language: "语言",
    currentLanguage: "当前选择的语言",
    companion: "陪伴",
    companionName: "陪伴者名字",
    homeDestination: "家的目的地",
    companionVoice: "陪伴者语音",
    warmVoice: "温暖平静的语音",
    lowVoice: "低柔语音",
    voiceOff: "关闭语音占位",
    theme: "主题",
    system: "跟随系统",
    light: "浅色",
    dark: "深色",
    quietMode: "安静模式",
    quietModeCopy: "更少文字，更柔和提醒。",
    defaultCheckIns: "默认确认",
    sound: "声音",
    soundIntro: "行程结束时，Lumi 可以欢迎你回家。",
    soundMode: "声音模式",
    silent: "静音",
    gentle: "仅柔和声音",
    voice: "Lumi 语音",
    arrivalVoice: "到达时欢迎我",
    arrivalVoiceCopy: "到达时，Lumi 可以用你选择的语言轻声读出欢迎语。",
    reduceAudio: "减少突然声音",
    reduceAudioCopy: "不自动播放到达提示音或语音，只显示按钮。",
    voiceSelect: "语音",
    systemDefault: "系统默认",
    speechRate: "语速",
    speechVolume: "音量",
    voiceMayVary: "如果设备没有匹配语音，语音效果可能不同。",
    safety: "安全",
    safetyCopy: "紧急呼叫、短信、实时位置、后台监测和推送通知需要原生集成或后端。本应用目前使用透明的演示适配器。",
    locationSharing: "位置分享",
    status: "状态：{status}",
    instantEmergency: "即时紧急操作",
    instantEmergencyCopy: "除非已配置真实集成和同意，否则请保持关闭。",
    testSafety: "测试安全流程",
    testSafetyCopy: "这是测试。不会发送提醒。",
    accessibility: "无障碍",
    largeText: "大号文字",
    largeTextCopy: "更大的界面文字。",
    highContrast: "高对比度",
    highContrastCopy: "更强的边框和文字。",
    reducedMotion: "减少动态效果",
    reducedMotionCopy: "更少动画。",
    haptics: "触感反馈",
    hapticsCopy: "在浏览器或设备支持时可用。",
    privacy: "隐私",
    locationPermission: "位置权限",
    locationPermissionCopy: "生产版中用于当前位置或最后已知位置。",
    notificationPermission: "通知权限",
    notificationPermissionCopy: "用于打开应用之外的确认提醒。",
    deleteJourney: "删除行程记录",
    deleteAccount: "删除账户数据占位",
    aboutLumi: "关于 Lumi",
  },
  privacy: {
    sharingControl: "由你决定分享什么。",
    contactControl: "由你决定联系谁。",
    localPrototype: "在这个原型中，你的偏好只保存在这台设备上。",
    localDemo: "本地演示数据只保存在这台设备上。没有账户、实时监测、后端存储或第三方分享。",
  },
  emergency: {
    title: "紧急支持",
    choose: "选择你现在需要的帮助。",
    prototypeWarning: "此原型无法联系紧急服务。",
    callLocalNumber: "如遇真实紧急情况，请拨打当地紧急电话号码。",
    noRealAction: "这里不会发生真实呼叫、短信、警报或实时位置分享。",
    call: "呼叫紧急服务",
    trustedContact: "联系我的信任联系人",
    location: "分享我的实时位置",
    alarm: "播放警报声",
    silent: "静默提醒",
    actionNow: "现在{label}？",
    confirmCopy: "此原型无法完成该操作。真实紧急操作需要权限、联系人信息、设备能力和你的同意。确认这里只会显示已准备的演示状态。",
    prepared: "{label}已准备确认。",
    silentPrepared: "你的提醒正在准备中。",
    demoResult: "{label}已在演示模式中准备。没有完成真实提醒、呼叫、短信、警报或位置分享。",
  },
});

translations.es = mergeTranslations(translations.en, {
  common: {
    allow: "Permitir",
    cancel: "Cancelar",
    confirm: "Confirmar",
    continue: "Continuar",
    done: "Listo",
    help: "Ayuda",
    notNow: "Ahora no",
    settings: "Ajustes",
    home: "Inicio",
    journey: "Trayecto",
    contacts: "Contactos",
    prototypeMode: "Modo prototipo. No se ha enviado ninguna alerta.",
    savedOnDevice: "Guardado en este dispositivo.",
    noAlertSent: "No se envió ninguna alerta.",
    changeAnytime: "Puedes cambiarlo en cualquier momento.",
    friend: "amigo",
  },
  brand: {
    imHere: "Estoy aquí.",
    readyWhen: "Cuando quieras, nos vamos.",
    headHomeTogether: "Vamos a casa juntos.",
    welcomeHome: "Ya estás en casa.",
    nextTime: "Estaré aquí la próxima vez.",
    aboutTitle: "Acerca de Lumi",
    aboutCopy: "Lumi está diseñada para sentirse como una compañía tranquila mientras caminas.",
    version: "Prototipo MVP",
    tagline: "Camina a solas. Nunca te sientas a solas.",
  },
  language: { title: "Elige tu idioma", description: "Puedes cambiarlo en cualquier momento.", current: "Idioma actual" },
  onboarding: {
    welcomeTitle: "Puedes caminar a solas, pero no tienes que sentirte a solas.",
    welcomeBody: "Soy {companion}. Puedo acompañarte en tus trayectos, hacer comprobaciones suaves y ayudarte a contactar a alguien de confianza cuando necesites apoyo.",
    meetLumi: "Conocer a {companion}",
    takesLess: "Toma menos de 30 segundos.",
    setupLater: "Configurar más tarde",
    personalTitle: "¿Cómo debería llamarte?",
    yourName: "Tu nombre",
    companionName: "Nombre de compañía",
    permissionsTitle: "Elige lo que te resulte cómodo.",
    permissionsBody: "Tú tienes el control. Puedes cambiar estas opciones más tarde.",
    location: "Ubicación",
    locationCopy: "Ayuda a Lumi con funciones de trayecto y última ubicación conocida cuando el dispositivo lo permite.",
    notifications: "Notificaciones",
    notificationsCopy: "Permite comprobaciones suaves durante un trayecto.",
    allowedPreference: "Permitido como preferencia del prototipo",
    readyTitle: "Hola {name}, soy {companion}.",
    readyBody: "Estoy aquí cuando quieras compañía de camino a casa.",
    voiceTitle: "¿Quieres que {companion} te dé la bienvenida al llegar?",
    voiceBody: "Cuando llegues, {companion} puede decir suavemente: “bienvenido a casa”.",
    turnOnVoice: "Activar voz",
    stopPreview: "Detener vista previa",
    walkTogether: "Caminemos juntos",
    exploreApp: "Explorar la app",
  },
  home: {
    greetingMorning: "Buenos días, {name}.",
    greetingAfternoon: "Buenas tardes, {name}.",
    greetingEvening: "Buenas noches, {name}.",
    greetingLate: "Es tarde, {name}. Estoy aquí contigo.",
    readyMessage: "Estoy aquí. Cuando quieras.",
    goHome: "Vamos a casa",
    otherDestination: "Elegir otro destino",
    readyStatus: "Lumi está lista para caminar contigo.",
    setHomeStatus: "Configura Casa una vez y empieza con un toque.",
    whereHome: "¿Dónde está casa?",
    homeHelp: "Usa un nombre simple. Este prototipo no necesita mapa ni dirección.",
    homeName: "Nombre de casa",
    saveGoHome: "Guardar e ir a casa",
    addHome: "Añade primero un nombre simple para casa.",
    needSupport: "¿Necesitas apoyo?",
  },
  destinations: {
    choose: "Elegir destino",
    where: "¿A dónde vamos?",
    home: "Casa",
    university: "Universidad",
    work: "Trabajo",
    library: "Biblioteca",
    recent: "Destino reciente",
    somewhereElse: "Otro lugar",
    typeDestination: "Escribir destino",
  },
  journey: {
    walkingWithLumi: "Caminando con {companion}",
    setupTitle: "Llegaremos juntos.",
    destination: "Destino",
    destinationPlaceholder: "Casa, estación, hotel...",
    estimatedArrival: "Llegada estimada",
    minutes: "{value} minutos",
    transport: "Transporte",
    walking: "Caminando",
    publicTransport: "Transporte público",
    rideshare: "Viaje compartido",
    driving: "Conduciendo",
    other: "Otro",
    trustedContact: "Contacto de confianza",
    noContact: "Ningún contacto seleccionado",
    shareUpdates: "Compartir actualizaciones",
    demoUpdates: "Solo demo hasta conectar mensajería y ubicación.",
    quietCompany: "Compañía tranquila",
    gentleCheckIns: "Comprobaciones suaves",
    chatWithMe: "Habla conmigo",
    noCheckIns: "Sin comprobaciones",
    smart: "Inteligente",
    start: "Empezar nuestro trayecto",
    ready: "Cuando quieras.",
    addDestination: "Añade un destino para empezar.",
    togetherMessage: "Llegaremos juntos.",
    startHome: "Hola {name}. Vamos a casa juntos.",
    startOther: "Estoy aquí. Vamos juntos.",
    withQuietly: "Lumi está contigo en silencio.",
    details: "Detalles del trayecto",
    progress: "Progreso del trayecto",
    arriveAbout: "Llegar sobre",
    checkIns: "Comprobaciones",
    contact: "Contacto",
    updates: "Actualizaciones",
    notSet: "Sin configurar",
    notShared: "No compartido",
    demoOnly: "Solo demo",
    activeDemo: "Trayecto activo en modo demo. No se comparte ubicación en vivo.",
    uneasy: "Me siento incómodo",
    arrived: "He llegado",
    end: "Finalizar trayecto",
    ended: "El trayecto terminó. Sigo aquí si quieres compañía.",
    missed: "No he sabido de ti. ¿Qué quieres que haga?",
    missedShort: "La comprobación necesita respuesta.",
    arrivalPassed: "La hora de llegada ya pasó. Si no sé de ti, volveré a comprobar y mostraré opciones de apoyo.",
    checkingIn: "Solo estoy comprobando. ¿Estás bien?",
    thankYou: "Gracias. Sigo aquí contigo.",
    okay: "Estoy bien",
    okayNow: "Estoy bien ahora",
    notifyContact: "Avisar a mi contacto",
    callEmergency: "Llamar a emergencias",
    supportOptions: "Mostrar opciones de apoyo",
    almostHome: "Casi hemos llegado.",
    almostThere: "Ya casi llegamos.",
    remaining: "{time} restante",
  },
  journeyMessages: ["Sigo aquí.", "Lo estás haciendo muy bien.", "Paso a paso.", "Ya falta menos.", "No hay prisa.", "Casi hemos llegado."],
  uneasy: {
    intro: "No necesitas escribir mucho.",
    notes: "Notas",
    imHere: "Estoy aquí.",
    imHereWithYou: "Estoy aquí.",
    slowBreath: "Respira despacio una vez.",
    stayWithMe: "Quédate conmigo",
    contactPerson: "Contactar a mi persona de confianza",
    urgentHelp: "Necesito ayuda urgente",
    okayNow: "Ya estoy bien",
    discreetMode: "Modo discreto",
    discreetCopy: "Muestra una pantalla neutral. Las acciones de seguridad siguen siendo demo.",
  },
  arrival: {
    here: "Ya llegaste.",
    welcomeHome: "Ya estás en casa, {name}.",
    welcomeBack: "Bienvenido de vuelta, {name}.",
    madeItTogether: "Me alegra que hayamos vuelto juntos.",
    fullWelcome: "Ya estás en casa, {name}. Me alegra que hayamos vuelto juntos.",
    madeIt: "Me alegra que hayamos llegado.",
    relax: "Ahora puedes relajarte.",
    rest: "Descansa un poco.",
    safeSound: "Ya estás en casa.",
    replayWelcome: "Repetir bienvenida",
    hearWelcome: "Escuchar bienvenida de Lumi",
    welcoming: "Lumi te está dando la bienvenida.",
    voiceUnavailable: "La voz no está disponible en este navegador.",
    welcomeReady: "La bienvenida estará lista cuando vuelvas.",
    chimePlayed: "Sonó una señal suave de llegada.",
    welcomeComplete: "Bienvenida completa.",
    welcomePaused: "Bienvenida pausada.",
    voiceFailed: "La voz no pudo reproducirse en este navegador.",
    previewWelcome: "Hola, soy {companion}. Estaré aquí cuando llegues a casa.",
    finish: "Listo",
    saveDestination: "Guardar este destino",
    savedDestination: "Guardado en este dispositivo como destino rápido.",
    reflectionQuestion: "¿Cómo se sintió este trayecto?",
    comfortable: "Cómodo",
    slightlyUneasy: "Un poco incómodo",
    difficult: "Difícil",
  },
  contacts: {
    title: "Contactos de confianza",
    heading: "¿A quién quieres que {companion} contacte si necesitas apoyo?",
    privacy: "Tú decides a quién se contacta y qué se comparte. En este prototipo no se envía nada.",
    add: "Añadir contacto de confianza",
    noneTitle: "Aún no hay contactos de confianza.",
    noneCopy: "Puedes seguir usando Lumi. Las alertas a contactos seguirán en modo demo hasta añadir a alguien.",
    name: "Nombre",
    phone: "Teléfono",
    journeyUpdates: "Actualizaciones del trayecto",
    journeyUpdatesCopy: "Preparado solo en modo demo.",
    missedCheckIns: "Comprobaciones perdidas",
    missedCheckInsCopy: "Puede avisar a esta persona cuando haya mensajería real.",
    emergencyAlerts: "Alertas de emergencia",
    emergencyAlertsCopy: "Requiere tu consentimiento y un servicio real de alertas.",
    save: "Guardar contacto",
    saved: "{name} se guardó como contacto de confianza.",
    removed: "Contacto de confianza eliminado.",
    primaryUpdated: "Contacto principal actualizado.",
    edit: "Editar",
    remove: "Eliminar",
    primary: "Principal",
    invalid: "Añade un nombre y un teléfono válido.",
  },
  settings: {
    title: "Ajustes",
    heading: "Haz que Lumi se sienta bien para ti.",
    language: "Idioma",
    currentLanguage: "Idioma seleccionado",
    companion: "Compañía",
    companionName: "Nombre de compañía",
    homeDestination: "Destino Casa",
    companionVoice: "Voz de compañía",
    warmVoice: "Voz cálida y tranquila",
    lowVoice: "Voz baja y suave",
    voiceOff: "Voz desactivada",
    theme: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    quietMode: "Modo tranquilo",
    quietModeCopy: "Menos palabras y avisos más suaves.",
    defaultCheckIns: "Comprobaciones predeterminadas",
    sound: "Sonido",
    soundIntro: "Lumi puede darte la bienvenida cuando termina tu trayecto.",
    soundMode: "Modo de sonido",
    silent: "Silencio",
    gentle: "Solo sonidos suaves",
    voice: "Voz de Lumi",
    arrivalVoice: "Darme la bienvenida al llegar",
    arrivalVoiceCopy: "Cuando llegues, Lumi puede leer tu bienvenida en el idioma seleccionado.",
    reduceAudio: "Reducir sorpresas de audio",
    reduceAudioCopy: "No reproducir automáticamente señal ni voz. Mostrar un botón.",
    voiceSelect: "Voz",
    systemDefault: "Sistema predeterminado",
    speechRate: "Velocidad de voz",
    speechVolume: "Volumen de voz",
    voiceMayVary: "La calidad puede variar si el dispositivo no tiene una voz compatible.",
    safety: "Seguridad",
    safetyCopy: "Llamadas de emergencia, SMS, ubicación en vivo, monitoreo en segundo plano y notificaciones requieren integración nativa o backend. Esta app usa un adaptador demo transparente.",
    locationSharing: "Compartir ubicación",
    status: "Estado: {status}",
    instantEmergency: "Acciones de emergencia instantáneas",
    instantEmergencyCopy: "Mantener desactivado salvo que existan integraciones reales y consentimiento.",
    testSafety: "Probar flujo de seguridad",
    testSafetyCopy: "Esto es una prueba. No se enviará ninguna alerta.",
    accessibility: "Accesibilidad",
    largeText: "Texto grande",
    largeTextCopy: "Texto de interfaz más grande.",
    highContrast: "Alto contraste",
    highContrastCopy: "Bordes y texto más fuertes.",
    reducedMotion: "Reducir movimiento",
    reducedMotionCopy: "Menos animación.",
    haptics: "Respuesta háptica",
    hapticsCopy: "Cuando el navegador o dispositivo lo permita.",
    privacy: "Privacidad",
    locationPermission: "Permiso de ubicación",
    locationPermissionCopy: "Necesario para ubicación actual o última conocida en una app real.",
    notificationPermission: "Permiso de notificaciones",
    notificationPermissionCopy: "Necesario para comprobaciones fuera de la app abierta.",
    deleteJourney: "Eliminar historial de trayectos",
    deleteAccount: "Eliminar datos de cuenta (marcador)",
    aboutLumi: "Acerca de Lumi",
  },
  privacy: {
    sharingControl: "Tú decides qué se comparte.",
    contactControl: "Tú decides a quién se contacta.",
    localPrototype: "En este prototipo, tus preferencias permanecen en este dispositivo.",
    localDemo: "Los datos demo permanecen en este dispositivo. No hay cuenta, monitoreo en vivo, almacenamiento backend ni intercambio con terceros.",
  },
  emergency: {
    title: "Apoyo de emergencia",
    choose: "Elige la ayuda que necesitas ahora.",
    prototypeWarning: "Este prototipo no puede contactar a los servicios de emergencia.",
    callLocalNumber: "En una emergencia real, llama al número de emergencias local.",
    noRealAction: "Aquí no ocurrirá ninguna llamada, SMS, alarma ni ubicación en vivo real.",
    call: "Llamar a emergencias",
    trustedContact: "Contactar a mi persona",
    location: "Compartir mi ubicación en vivo",
    alarm: "Sonar una alarma",
    silent: "Alerta silenciosa",
    actionNow: "¿{label} ahora?",
    confirmCopy: "Este prototipo no puede completar esa acción. Las acciones reales requieren permisos, contactos, capacidades del dispositivo y tu consentimiento. Confirmar aquí solo mostrará un estado demo preparado.",
    prepared: "{label} está listo para confirmar.",
    silentPrepared: "Tu alerta se está preparando.",
    demoResult: "{label} está preparado en modo demo. No se completó ninguna alerta, llamada, SMS, alarma ni ubicación real.",
  },
});

translations.ja = mergeTranslations(translations.en, {
  common: {
    allow: "許可する",
    cancel: "キャンセル",
    confirm: "確認",
    continue: "続ける",
    done: "完了",
    help: "助けが必要",
    notNow: "今はしない",
    settings: "設定",
    home: "ホーム",
    journey: "移動",
    contacts: "連絡先",
    prototypeMode: "プロトタイプモードです。通知は送信されていません。",
    savedOnDevice: "この端末に保存しました。",
    noAlertSent: "通知は送信されていません。",
    changeAnytime: "いつでも変更できます。",
    friend: "友だち",
  },
  brand: {
    imHere: "ここにいます。",
    readyWhen: "準備ができたら出発しましょう。",
    headHomeTogether: "一緒に帰りましょう。",
    welcomeHome: "おかえりなさい。",
    nextTime: "また必要なときに、ここにいます。",
    aboutTitle: "Lumiについて",
    aboutCopy: "Lumiは、歩いている間に静かな伴走者のように感じられるよう設計されています。",
    version: "MVPプロトタイプ",
    tagline: "ひとりで歩いても、ひとりだと感じなくて大丈夫。",
  },
  language: { title: "言語を選んでください", description: "いつでも変更できます。", current: "現在の言語" },
  onboarding: {
    welcomeTitle: "ひとりで歩いていても、ひとりだと感じなくて大丈夫です。",
    welcomeBody: "私は {companion} です。移動中にそばにいて、やさしく確認し、必要なときに信頼できる人へ連絡する手助けをします。",
    meetLumi: "{companion}に会う",
    takesLess: "30秒以内で終わります。",
    setupLater: "あとで設定する",
    personalTitle: "どう呼べばいいですか？",
    yourName: "あなたの名前",
    companionName: "コンパニオンの名前",
    permissionsTitle: "安心できるものを選んでください。",
    permissionsBody: "あなたが決められます。あとから変更できます。",
    location: "位置情報",
    locationCopy: "端末の許可がある場合、移動と最後に確認できた位置の機能を支えます。",
    notifications: "通知",
    notificationsCopy: "移動中のやさしい確認に使います。",
    allowedPreference: "プロトタイプ設定で許可済み",
    readyTitle: "こんにちは、{name}さん。私は {companion} です。",
    readyBody: "帰り道に誰かにそばにいてほしいとき、ここにいます。",
    voiceTitle: "{companion}に帰宅時の声かけをしてほしいですか？",
    voiceBody: "到着したら、{companion} がやさしく「おかえりなさい」と言えます。",
    turnOnVoice: "音声をオンにする",
    stopPreview: "プレビューを停止",
    walkTogether: "一緒に歩く",
    exploreApp: "アプリを見る",
  },
  home: {
    greetingMorning: "おはようございます、{name}さん。",
    greetingAfternoon: "こんにちは、{name}さん。",
    greetingEvening: "こんばんは、{name}さん。",
    greetingLate: "もう遅い時間ですね、{name}さん。ここにいます。",
    readyMessage: "ここにいます。準備ができたら出発しましょう。",
    goHome: "一緒に帰ろう",
    otherDestination: "別の目的地を選ぶ",
    readyStatus: "Lumiは一緒に歩く準備ができています。",
    setHomeStatus: "一度「家」を設定すると、ワンタップで始められます。",
    whereHome: "家はどこですか？",
    homeHelp: "簡単な名前で大丈夫です。このプロトタイプでは地図や住所は不要です。",
    homeName: "家の名前",
    saveGoHome: "保存して帰る",
    addHome: "まず家の名前を入力してください。",
    needSupport: "サポートが必要ですか？",
  },
  destinations: {
    choose: "目的地を選ぶ",
    where: "どこへ行きますか？",
    home: "家",
    university: "大学",
    work: "職場",
    library: "図書館",
    recent: "最近の目的地",
    somewhereElse: "別の場所",
    typeDestination: "目的地を入力",
  },
  journey: {
    walkingWithLumi: "{companion}と一緒に歩いています",
    setupTitle: "一緒にたどり着きましょう。",
    destination: "目的地",
    destinationPlaceholder: "家、駅、ホテル...",
    estimatedArrival: "到着予定",
    minutes: "{value}分",
    transport: "移動手段",
    walking: "徒歩",
    publicTransport: "公共交通機関",
    rideshare: "配車サービス",
    driving: "車",
    other: "その他",
    trustedContact: "信頼できる連絡先",
    noContact: "連絡先未選択",
    shareUpdates: "移動状況を共有",
    demoUpdates: "メッセージと位置情報の連携まではデモのみです。",
    quietCompany: "静かな付き添い",
    gentleCheckIns: "やさしい確認",
    chatWithMe: "話しかけて",
    noCheckIns: "確認なし",
    smart: "スマート",
    start: "移動を開始する",
    ready: "準備ができたら始められます。",
    addDestination: "目的地を追加すると始められます。",
    togetherMessage: "一緒にたどり着きましょう。",
    startHome: "{name}さん、一緒に帰りましょう。",
    startOther: "ここにいます。一緒に行きましょう。",
    withQuietly: "Lumiが静かにそばにいます。",
    details: "移動の詳細",
    progress: "移動の進み具合",
    arriveAbout: "到着予定",
    checkIns: "確認",
    contact: "連絡先",
    updates: "更新",
    notSet: "未設定",
    notShared: "共有なし",
    demoOnly: "デモのみ",
    activeDemo: "移動はデモモードです。ライブ位置情報は共有されていません。",
    uneasy: "少し不安です",
    arrived: "到着しました",
    end: "移動を終了する",
    ended: "移動を終了しました。必要ならまだそばにいます。",
    missed: "まだ返事がありません。どうしましょうか？",
    missedShort: "確認への返事が必要です。",
    arrivalPassed: "到着予定時刻を過ぎました。返事がなければ、もう一度確認してサポートの選択肢を表示します。",
    checkingIn: "少し確認します。大丈夫ですか？",
    thankYou: "ありがとう。まだそばにいます。",
    okay: "大丈夫です",
    okayNow: "今は大丈夫です",
    notifyContact: "連絡先に知らせる",
    callEmergency: "緊急サービスへ電話する",
    supportOptions: "サポートを表示",
    almostHome: "もうすぐ到着します。",
    almostThere: "もう少しです。",
    remaining: "残り {time}",
  },
  journeyMessages: ["ずっとここにいます。", "順調です。", "一歩ずつで大丈夫です。", "もう少しです。", "急がなくて大丈夫です。", "もうすぐ到着します。"],
  uneasy: {
    intro: "たくさん入力しなくて大丈夫です。",
    notes: "メモ",
    imHere: "ここにいます。",
    imHereWithYou: "ここにいます。",
    slowBreath: "ゆっくり一度、深呼吸しましょう。",
    stayWithMe: "そばにいて",
    contactPerson: "信頼できる人に連絡する",
    urgentHelp: "緊急の助けが必要です",
    okayNow: "もう大丈夫です",
    discreetMode: "控えめモード",
    discreetCopy: "中立的な画面を表示します。安全操作はプロトタイプのデモです。",
  },
  arrival: {
    here: "到着しました。",
    welcomeHome: "おかえりなさい、{name}さん。",
    welcomeBack: "おかえりなさい、{name}さん。",
    madeItTogether: "一緒に無事に帰れてよかったです。",
    fullWelcome: "おかえりなさい、{name}さん。一緒に無事に帰れてよかったです。",
    madeIt: "無事に着けてよかったです。",
    relax: "少し安心して大丈夫です。",
    rest: "ゆっくり休んでください。",
    safeSound: "無事に到着しました。",
    replayWelcome: "おかえりメッセージをもう一度聞く",
    hearWelcome: "Lumiのおかえりを聞く",
    welcoming: "Lumiがおかえりを伝えています。",
    voiceUnavailable: "このブラウザでは音声を利用できません。",
    welcomeReady: "戻ったらおかえりメッセージを再生できます。",
    chimePlayed: "やさしい到着音が鳴りました。",
    welcomeComplete: "おかえりメッセージが終わりました。",
    welcomePaused: "おかえりメッセージを停止しました。",
    voiceFailed: "このブラウザでは音声を再生できませんでした。",
    previewWelcome: "こんにちは、{companion}です。家に着くとき、ここにいます。",
    finish: "完了",
    saveDestination: "この目的地を保存する",
    savedDestination: "この端末にクイック目的地として保存しました。",
    reflectionQuestion: "この移動はどう感じましたか？",
    comfortable: "安心できた",
    slightlyUneasy: "少し不安だった",
    difficult: "つらかった",
  },
  contacts: {
    title: "信頼できる連絡先",
    heading: "サポートが必要なとき、{companion}から誰に連絡しますか？",
    privacy: "連絡する相手と共有内容はあなたが決めます。このプロトタイプでは何も送信されません。",
    add: "信頼できる連絡先を追加",
    noneTitle: "連絡先はまだありません。",
    noneCopy: "Lumiは使えます。連絡先を追加するまで、連絡アラートはデモモードです。",
    name: "名前",
    phone: "電話",
    journeyUpdates: "移動状況",
    journeyUpdatesCopy: "デモモードでのみ準備されます。",
    missedCheckIns: "未応答の確認",
    missedCheckInsCopy: "実際のメッセージ連携後、この人に通知できます。",
    emergencyAlerts: "緊急アラート",
    emergencyAlertsCopy: "同意と実際のアラートサービスが必要です。",
    save: "連絡先を保存",
    saved: "{name}さんを信頼できる連絡先として保存しました。",
    removed: "信頼できる連絡先を削除しました。",
    primaryUpdated: "主な連絡先を更新しました。",
    edit: "編集",
    remove: "削除",
    primary: "主",
    invalid: "名前と有効な電話番号を入力してください。",
  },
  settings: {
    title: "設定",
    heading: "Lumiを自分に合う形にしましょう。",
    language: "言語",
    currentLanguage: "選択中の言語",
    companion: "コンパニオン",
    companionName: "コンパニオンの名前",
    homeDestination: "家の目的地",
    companionVoice: "コンパニオンの声",
    warmVoice: "温かく落ち着いた声",
    lowVoice: "低く静かな声",
    voiceOff: "音声プレースホルダーなし",
    theme: "テーマ",
    system: "システム",
    light: "ライト",
    dark: "ダーク",
    quietMode: "静かなモード",
    quietModeCopy: "言葉を少なく、やさしい通知にします。",
    defaultCheckIns: "既定の確認",
    sound: "サウンド",
    soundIntro: "移動が終わったとき、Lumiがおかえりを伝えられます。",
    soundMode: "サウンドモード",
    silent: "無音",
    gentle: "やさしい音のみ",
    voice: "Lumiの音声",
    arrivalVoice: "到着したら声で迎える",
    arrivalVoiceCopy: "到着したら、Lumiが選択中の言語でおかえりメッセージを読み上げます。",
    reduceAudio: "突然の音を減らす",
    reduceAudioCopy: "到着音や音声を自動再生せず、ボタンを表示します。",
    voiceSelect: "音声",
    systemDefault: "システム既定",
    speechRate: "話す速さ",
    speechVolume: "音量",
    voiceMayVary: "端末に対応する音声がない場合、音声品質は変わることがあります。",
    safety: "安全",
    safetyCopy: "緊急通話、SMS、ライブ位置情報、バックグラウンド監視、プッシュ通知にはネイティブ連携またはバックエンドが必要です。このアプリは現在、透明なデモアダプターを使用しています。",
    locationSharing: "位置情報共有",
    status: "状態：{status}",
    instantEmergency: "即時緊急操作",
    instantEmergencyCopy: "実際の連携と同意が設定されるまではオフにしてください。",
    testSafety: "安全フローをテスト",
    testSafetyCopy: "これはテストです。通知は送信されません。",
    accessibility: "アクセシビリティ",
    largeText: "大きな文字",
    largeTextCopy: "画面の文字を大きくします。",
    highContrast: "高コントラスト",
    highContrastCopy: "境界線と文字を強くします。",
    reducedMotion: "動きを減らす",
    reducedMotionCopy: "アニメーションを少なくします。",
    haptics: "触覚フィードバック",
    hapticsCopy: "ブラウザや端末が対応している場合。",
    privacy: "プライバシー",
    locationPermission: "位置情報の許可",
    locationPermissionCopy: "本番アプリで現在地または最後に確認できた位置に必要です。",
    notificationPermission: "通知の許可",
    notificationPermissionCopy: "アプリを開いていないときの確認に必要です。",
    deleteJourney: "移動履歴を削除",
    deleteAccount: "アカウントデータ削除のプレースホルダー",
    aboutLumi: "Lumiについて",
  },
  privacy: {
    sharingControl: "共有する内容はあなたが決められます。",
    contactControl: "連絡する相手はあなたが決められます。",
    localPrototype: "このプロトタイプでは、設定はこの端末内に保存されます。",
    localDemo: "ローカルのデモデータはこの端末に保存されます。アカウント、ライブ監視、バックエンド保存、第三者共有はありません。",
  },
  emergency: {
    title: "緊急サポート",
    choose: "今必要な助けを選んでください。",
    prototypeWarning: "このプロトタイプから緊急サービスへ連絡することはできません。",
    callLocalNumber: "実際の緊急時には、地域の緊急通報番号へ電話してください。",
    noRealAction: "ここでは実際の通話、SMS、警報、ライブ位置共有は行われません。",
    call: "緊急サービスへ電話する",
    trustedContact: "信頼できる人に連絡する",
    location: "ライブ位置情報を共有",
    alarm: "警報を鳴らす",
    silent: "サイレントアラート",
    actionNow: "今すぐ「{label}」しますか？",
    confirmCopy: "このプロトタイプではその操作を完了できません。実際の緊急操作には許可、連絡先情報、端末機能、あなたの同意が必要です。ここで確認すると、準備済みのデモ状態だけが表示されます。",
    prepared: "{label}の確認準備ができました。",
    silentPrepared: "アラートを準備しています。",
    demoResult: "{label}はデモモードで準備されました。実際の通知、通話、SMS、警報、位置共有は完了していません。",
  },
});

translations.ko = mergeTranslations(translations.en, {
  common: {
    allow: "허용",
    cancel: "취소",
    confirm: "확인",
    continue: "계속",
    done: "완료",
    help: "도움",
    notNow: "나중에",
    settings: "설정",
    home: "홈",
    journey: "여정",
    contacts: "연락처",
    prototypeMode: "프로토타입 모드예요. 알림은 전송되지 않았어요.",
    savedOnDevice: "이 기기에 저장됐어요.",
    noAlertSent: "알림은 전송되지 않았어요.",
    changeAnytime: "언제든지 변경할 수 있어요.",
    friend: "친구",
  },
  brand: {
    imHere: "여기 있어요.",
    readyWhen: "준비되면 함께 가요.",
    headHomeTogether: "같이 집에 가요.",
    welcomeHome: "집에 잘 왔어요.",
    nextTime: "다음에도 필요할 때 여기 있을게요.",
    aboutTitle: "Lumi 소개",
    aboutCopy: "Lumi는 걸을 때 조용한 동행처럼 느껴지도록 설계됐어요.",
    version: "MVP 프로토타입",
    tagline: "혼자 걸어도, 혼자라고 느끼지 않게.",
  },
  language: { title: "언어를 선택하세요", description: "언제든지 변경할 수 있어요.", current: "현재 언어" },
  onboarding: {
    welcomeTitle: "혼자 걸어도, 혼자라고 느끼지 않아도 돼요.",
    welcomeBody: "저는 {companion}예요. 여정 중 곁에 있고, 부드럽게 확인하고, 필요할 때 믿을 수 있는 사람에게 연락하도록 도와드릴 수 있어요.",
    meetLumi: "{companion} 만나기",
    takesLess: "30초도 걸리지 않아요.",
    setupLater: "나중에 설정",
    personalTitle: "어떻게 불러드릴까요?",
    yourName: "이름",
    companionName: "동행자 이름",
    permissionsTitle: "편한 것을 선택하세요.",
    permissionsBody: "선택은 사용자가 해요. 나중에 바꿀 수 있어요.",
    location: "위치",
    locationCopy: "기기 권한이 있을 때 여정과 마지막 확인 위치 기능을 지원해요.",
    notifications: "알림",
    notificationsCopy: "여정 중 부드러운 확인 알림을 받을 수 있어요.",
    allowedPreference: "프로토타입 설정에서 허용됨",
    readyTitle: "안녕하세요, {name}. 저는 {companion}예요.",
    readyBody: "집에 가는 길에 동행이 필요할 때 여기 있어요.",
    voiceTitle: "{companion}가 집에 도착했을 때 맞이해드릴까요?",
    voiceBody: "도착하면 {companion}가 부드럽게 “집에 잘 왔어요”라고 말할 수 있어요.",
    turnOnVoice: "음성 켜기",
    stopPreview: "미리듣기 중지",
    walkTogether: "함께 걷기",
    exploreApp: "앱 둘러보기",
  },
  home: {
    greetingMorning: "좋은 아침이에요, {name}.",
    greetingAfternoon: "좋은 오후예요, {name}.",
    greetingEvening: "좋은 저녁이에요, {name}.",
    greetingLate: "늦은 시간이네요, {name}. 여기 함께 있어요.",
    readyMessage: "여기 있어요. 준비되면 함께 가요.",
    goHome: "같이 집에 가요",
    otherDestination: "다른 목적지 선택",
    readyStatus: "Lumi가 함께 걸을 준비가 됐어요.",
    setHomeStatus: "집을 한 번 설정하면 한 번에 시작할 수 있어요.",
    whereHome: "집은 어디인가요?",
    homeHelp: "간단한 이름이면 충분해요. 이 프로토타입에는 지도나 주소가 필요 없어요.",
    homeName: "집 이름",
    saveGoHome: "저장하고 집으로",
    addHome: "먼저 간단한 집 이름을 입력하세요.",
    needSupport: "도움이 필요하세요?",
  },
  destinations: {
    choose: "목적지 선택",
    where: "어디로 갈까요?",
    home: "집",
    university: "대학교",
    work: "직장",
    library: "도서관",
    recent: "최근 목적지",
    somewhereElse: "다른 곳",
    typeDestination: "목적지 입력",
  },
  journey: {
    walkingWithLumi: "{companion}와 함께 걷는 중",
    setupTitle: "함께 도착해요.",
    destination: "목적지",
    destinationPlaceholder: "집, 역, 호텔...",
    estimatedArrival: "예상 도착",
    minutes: "{value}분",
    transport: "이동 수단",
    walking: "걷기",
    publicTransport: "대중교통",
    rideshare: "차량 호출",
    driving: "운전",
    other: "기타",
    trustedContact: "믿을 수 있는 연락처",
    noContact: "선택된 연락처 없음",
    shareUpdates: "여정 업데이트 공유",
    demoUpdates: "메시지와 위치 연동 전까지는 데모예요.",
    quietCompany: "조용한 동행",
    gentleCheckIns: "부드러운 확인",
    chatWithMe: "대화하기",
    noCheckIns: "확인 없음",
    smart: "스마트",
    start: "여정 시작",
    ready: "준비되면 시작해요.",
    addDestination: "목적지를 추가하면 시작할 수 있어요.",
    togetherMessage: "함께 도착할 거예요.",
    startHome: "{name}, 함께 집에 가요.",
    startOther: "여기 있어요. 함께 가요.",
    withQuietly: "Lumi가 조용히 함께 있어요.",
    details: "여정 세부정보",
    progress: "여정 진행",
    arriveAbout: "도착 예정",
    checkIns: "확인",
    contact: "연락처",
    updates: "업데이트",
    notSet: "설정 안 됨",
    notShared: "공유 안 함",
    demoOnly: "데모 전용",
    activeDemo: "여정이 데모 모드로 진행 중이에요. 실시간 위치는 공유되지 않아요.",
    uneasy: "조금 불안해요",
    arrived: "도착했어요",
    end: "여정 종료",
    ended: "여정이 종료됐어요. 동행이 필요하면 아직 여기 있어요.",
    missed: "아직 답이 없어요. 무엇을 도와드릴까요?",
    missedShort: "확인에 응답이 필요해요.",
    arrivalPassed: "예상 도착 시간이 지났어요. 답이 없으면 다시 확인하고 지원 옵션을 보여드릴게요.",
    checkingIn: "잠깐 확인할게요. 괜찮으세요?",
    thankYou: "고마워요. 계속 함께 있어요.",
    okay: "괜찮아요",
    okayNow: "지금 괜찮아요",
    notifyContact: "내 연락처에 알리기",
    callEmergency: "긴급 서비스에 전화",
    supportOptions: "지원 옵션 보기",
    almostHome: "거의 다 왔어요.",
    almostThere: "거의 도착했어요.",
    remaining: "{time} 남음",
  },
  journeyMessages: ["계속 여기 있어요.", "잘하고 있어요.", "한 걸음씩 가요.", "점점 가까워지고 있어요.", "서두르지 않아도 돼요.", "거의 다 왔어요."],
  uneasy: {
    intro: "많이 입력하지 않아도 돼요.",
    notes: "메모",
    imHere: "여기 있어요.",
    imHereWithYou: "여기 있어요.",
    slowBreath: "천천히 한 번 숨을 쉬어봐요.",
    stayWithMe: "곁에 있어줘",
    contactPerson: "믿을 수 있는 사람에게 연락",
    urgentHelp: "긴급한 도움이 필요해요",
    okayNow: "이제 괜찮아요",
    discreetMode: "디스크리트 모드",
    discreetCopy: "중립적인 화면을 보여줘요. 안전 동작은 프로토타입 데모예요.",
  },
  arrival: {
    here: "도착했어요.",
    welcomeHome: "집에 잘 왔어요, {name}.",
    welcomeBack: "잘 돌아왔어요, {name}.",
    madeItTogether: "함께 무사히 돌아와서 기뻐요.",
    fullWelcome: "집에 잘 왔어요, {name}. 함께 무사히 돌아와서 기뻐요.",
    madeIt: "함께 도착해서 기뻐요.",
    relax: "이제 조금 쉬어도 돼요.",
    rest: "조금 쉬어요.",
    safeSound: "무사히 도착했어요.",
    replayWelcome: "환영 메시지 다시 듣기",
    hearWelcome: "Lumi의 환영 듣기",
    welcoming: "Lumi가 집에 온 것을 맞이하고 있어요.",
    voiceUnavailable: "이 브라우저에서는 음성을 사용할 수 없어요.",
    welcomeReady: "돌아오면 환영 메시지를 들을 수 있어요.",
    chimePlayed: "부드러운 도착 소리가 재생됐어요.",
    welcomeComplete: "환영 메시지가 끝났어요.",
    welcomePaused: "환영 메시지가 멈췄어요.",
    voiceFailed: "이 브라우저에서 음성을 재생할 수 없었어요.",
    previewWelcome: "안녕하세요, 저는 {companion}예요. 집에 도착할 때 여기 있을게요.",
    finish: "완료",
    saveDestination: "이 목적지 저장",
    savedDestination: "이 기기에 빠른 목적지로 저장됐어요.",
    reflectionQuestion: "이번 여정은 어땠나요?",
    comfortable: "편안했어요",
    slightlyUneasy: "조금 불안했어요",
    difficult: "힘들었어요",
  },
  contacts: {
    title: "믿을 수 있는 연락처",
    heading: "지원이 필요할 때 {companion}가 누구에게 연락하면 좋을까요?",
    privacy: "누구에게 연락할지, 무엇을 공유할지는 사용자가 선택해요. 이 프로토타입에서는 아무것도 전송되지 않아요.",
    add: "믿을 수 있는 연락처 추가",
    noneTitle: "아직 연락처가 없어요.",
    noneCopy: "그래도 Lumi를 사용할 수 있어요. 연락처를 추가하기 전까지 연락 알림은 데모 모드예요.",
    name: "이름",
    phone: "전화",
    journeyUpdates: "여정 업데이트",
    journeyUpdatesCopy: "데모 모드에서만 준비돼요.",
    missedCheckIns: "응답 없는 확인",
    missedCheckInsCopy: "실제 메시지가 연결되면 이 사람에게 알릴 수 있어요.",
    emergencyAlerts: "긴급 알림",
    emergencyAlertsCopy: "사용자 동의와 실제 알림 서비스가 필요해요.",
    save: "연락처 저장",
    saved: "{name} 님이 믿을 수 있는 연락처로 저장됐어요.",
    removed: "믿을 수 있는 연락처가 삭제됐어요.",
    primaryUpdated: "기본 연락처가 업데이트됐어요.",
    edit: "수정",
    remove: "삭제",
    primary: "기본",
    invalid: "이름과 올바른 전화번호를 입력하세요.",
  },
  settings: {
    title: "설정",
    heading: "Lumi를 나에게 맞게 조정해요.",
    language: "언어",
    currentLanguage: "선택된 언어",
    companion: "동행",
    companionName: "동행자 이름",
    homeDestination: "집 목적지",
    companionVoice: "동행자 음성",
    warmVoice: "따뜻하고 차분한 음성",
    lowVoice: "낮고 조용한 음성",
    voiceOff: "음성 자리표시자 끄기",
    theme: "테마",
    system: "시스템",
    light: "라이트",
    dark: "다크",
    quietMode: "조용한 모드",
    quietModeCopy: "말을 줄이고 더 부드럽게 알려줘요.",
    defaultCheckIns: "기본 확인",
    sound: "소리",
    soundIntro: "여정이 끝나면 Lumi가 집에 온 것을 환영할 수 있어요.",
    soundMode: "소리 모드",
    silent: "무음",
    gentle: "부드러운 소리만",
    voice: "Lumi 음성",
    arrivalVoice: "도착하면 음성으로 맞이하기",
    arrivalVoiceCopy: "도착하면 Lumi가 선택한 언어로 환영 메시지를 읽어줄 수 있어요.",
    reduceAudio: "갑작스러운 소리 줄이기",
    reduceAudioCopy: "도착 소리나 음성을 자동 재생하지 않고 버튼을 보여줘요.",
    voiceSelect: "음성",
    systemDefault: "시스템 기본값",
    speechRate: "말하기 속도",
    speechVolume: "음량",
    voiceMayVary: "이 기기에 맞는 음성이 없으면 음성 품질이 달라질 수 있어요.",
    safety: "안전",
    safetyCopy: "긴급 전화, SMS, 실시간 위치, 백그라운드 모니터링, 푸시 알림에는 네이티브 연동이나 백엔드가 필요해요. 현재 앱은 투명한 데모 어댑터를 사용해요.",
    locationSharing: "위치 공유",
    status: "상태: {status}",
    instantEmergency: "즉시 긴급 동작",
    instantEmergencyCopy: "실제 연동과 동의가 설정되기 전에는 꺼두세요.",
    testSafety: "안전 흐름 테스트",
    testSafetyCopy: "테스트예요. 알림은 전송되지 않아요.",
    accessibility: "접근성",
    largeText: "큰 글자",
    largeTextCopy: "인터페이스 글자를 더 크게 해요.",
    highContrast: "고대비",
    highContrastCopy: "테두리와 글자를 더 선명하게 해요.",
    reducedMotion: "움직임 줄이기",
    reducedMotionCopy: "애니메이션을 줄여요.",
    haptics: "햅틱 피드백",
    hapticsCopy: "브라우저나 기기가 지원할 때 사용할 수 있어요.",
    privacy: "개인정보",
    locationPermission: "위치 권한",
    locationPermissionCopy: "실제 앱에서 현재 위치나 마지막 확인 위치에 필요해요.",
    notificationPermission: "알림 권한",
    notificationPermissionCopy: "앱을 열지 않았을 때 확인 알림에 필요해요.",
    deleteJourney: "여정 기록 삭제",
    deleteAccount: "계정 데이터 삭제 자리표시자",
    aboutLumi: "Lumi 소개",
  },
  privacy: {
    sharingControl: "무엇을 공유할지는 사용자가 선택해요.",
    contactControl: "누구에게 연락할지도 사용자가 선택해요.",
    localPrototype: "이 프로토타입에서는 설정이 이 기기에만 저장돼요.",
    localDemo: "로컬 데모 데이터는 이 기기에만 저장돼요. 계정, 실시간 모니터링, 백엔드 저장, 제3자 공유는 연결되어 있지 않아요.",
  },
  emergency: {
    title: "긴급 지원",
    choose: "지금 필요한 도움을 선택하세요.",
    prototypeWarning: "이 프로토타입은 긴급 서비스에 연락할 수 없어요.",
    callLocalNumber: "실제 긴급 상황에서는 지역 긴급 전화번호로 연락하세요.",
    noRealAction: "여기에서는 실제 전화, 문자, 알람, 실시간 위치 공유가 일어나지 않아요.",
    call: "긴급 서비스에 전화",
    trustedContact: "믿을 수 있는 사람에게 연락",
    location: "실시간 위치 공유",
    alarm: "알람 울리기",
    silent: "조용한 알림",
    actionNow: "지금 {label}할까요?",
    confirmCopy: "이 프로토타입은 해당 동작을 완료할 수 없어요. 실제 긴급 동작에는 권한, 연락처 정보, 기기 기능, 사용자의 동의가 필요해요. 여기서 확인하면 준비된 데모 상태만 표시돼요.",
    prepared: "{label} 확인 준비가 됐어요.",
    silentPrepared: "알림을 준비하고 있어요.",
    demoResult: "{label}이 데모 모드로 준비됐어요. 실제 알림, 전화, SMS, 알람, 위치 공유는 완료되지 않았어요.",
  },
});

translations["zh-CN"].tester = {
  title: "测试工具",
  copy: "复制反馈数据",
  reset: "重置演示数据",
  cleared: "演示数据已清除。",
  copied: "反馈数据已复制。",
  cannotSave: "这个浏览器无法保存该偏好。",
  cannotClear: "这个浏览器无法清除保存的数据。",
  feedbackThanks: "谢谢。已保存在这台设备上。",
};

translations.es.tester = {
  title: "Herramientas de prueba",
  copy: "Copiar datos de comentarios",
  reset: "Restablecer demo",
  cleared: "Datos demo borrados.",
  copied: "Datos de comentarios copiados.",
  cannotSave: "Este navegador no pudo guardar esa preferencia.",
  cannotClear: "Este navegador no pudo borrar los datos guardados.",
  feedbackThanks: "Gracias. Guardado en este dispositivo.",
};

translations.ja.tester = {
  title: "テスト用ツール",
  copy: "フィードバックデータをコピー",
  reset: "デモデータをリセット",
  cleared: "デモデータを消去しました。",
  copied: "フィードバックデータをコピーしました。",
  cannotSave: "このブラウザではその設定を保存できませんでした。",
  cannotClear: "このブラウザでは保存データを消去できませんでした。",
  feedbackThanks: "ありがとうございます。この端末に保存しました。",
};

translations.ko.tester = {
  title: "테스트 도구",
  copy: "피드백 데이터 복사",
  reset: "데모 데이터 초기화",
  cleared: "데모 데이터가 지워졌어요.",
  copied: "피드백 데이터가 복사됐어요.",
  cannotSave: "이 브라우저에서 해당 설정을 저장할 수 없었어요.",
  cannotClear: "이 브라우저에서 저장된 데이터를 지울 수 없었어요.",
  feedbackThanks: "고마워요. 이 기기에 저장됐어요.",
};

translations["zh-CN"] = mergeTranslations(translations["zh-CN"], {
  common: {
    stop: "停止",
    primary: "主要",
  },
  onboarding: {
    progress: "引导进度",
  },
  journey: {
    fiveMin: "5 分钟",
    tenMin: "10 分钟",
    fifteenMin: "15 分钟",
  },
  stay: {
    noExplain: "你不需要把一切都解释清楚。",
    stayForWhile: "我可以陪你一会儿。",
    quiet: "安静地陪我坐一会儿",
    quietCopy: "轻柔呼吸，少一点文字。",
    talk: "和我说说话",
    talkCopy: "打开 Lumi 对话。",
    grounded: "帮我回到当下",
    groundedCopy: "一次只给一个小提示。",
    contact: "帮我联系一个人",
    contactCopy: "准备联系选项。",
    groundingMessages: [
      "这一刻没有什么必须马上解决。",
      "我们先一点一点来。",
      "感受一下你的脚正踩在哪里。",
      "慢慢呼吸一次，不需要勉强。",
      "我会继续陪着你。",
    ],
  },
  contacts: {
    exampleName: "例如：Alex",
    examplePhone: "例如：0400 000 000",
  },
  chat: {
    here: "陪着你",
    present: "{companion} 在这里",
    suggested: "建议回复",
    initial: "我在这里陪着你。想要一点陪伴吗？",
    talk: "和我说话",
    quiet: "安静陪着我",
    longer: "还要多久？",
    nervous: "我有点紧张",
    friend: "联系我的朋友",
    safe: "我现在安全了",
    nervousResponse: "我在这里。你不需要输入太多。",
    friendResponse: "我可以帮你准备。没有你的选择，不会发送任何消息。",
    safeResponse: "你安全到了。我很高兴你做到了。",
    longerResponse: "大约还剩 {time}。",
    defaultResponse: "我一直都在。我们可以继续聊，也可以安静地坐一会儿。",
  },
  emotion: {
    question: "你现在感觉怎么样？",
    calm: "平静",
    nervous: "有点紧张",
    uneasy: "不安",
    urgent: "紧急",
  },
  permissions: {
    granted: "已允许",
    denied: "已拒绝",
    prompt: "尚未选择",
    unavailable: "此原型暂不可用",
  },
  time: {
    shortHour: "小时",
    shortMinute: "分",
  },
});

translations.es = mergeTranslations(translations.es, {
  common: {
    stop: "Detener",
    primary: "principal",
  },
  onboarding: {
    progress: "Progreso de bienvenida",
  },
  journey: {
    fiveMin: "5 min",
    tenMin: "10 min",
    fifteenMin: "15 min",
  },
  stay: {
    noExplain: "No tienes que explicarlo todo.",
    stayForWhile: "Puedo quedarme contigo un rato.",
    quiet: "Quédate en silencio conmigo",
    quietCopy: "Respiración suave y pocas palabras.",
    talk: "Habla conmigo",
    talkCopy: "Abrir la conversación con Lumi.",
    grounded: "Ayúdame a sentirme presente",
    groundedCopy: "Una pequeña indicación a la vez.",
    contact: "Ayúdame a contactar a alguien",
    contactCopy: "Preparar opciones de contacto.",
    groundingMessages: [
      "No tienes que resolver nada justo en este segundo.",
      "Vamos momento a momento.",
      "Nota dónde están tus pies.",
      "Respira despacio una vez. No tienes que forzarlo.",
      "Me quedo aquí contigo.",
    ],
  },
  contacts: {
    exampleName: "Ejemplo: Alex",
    examplePhone: "Ejemplo: 0400 000 000",
  },
  chat: {
    here: "Aquí contigo",
    present: "{companion} está presente",
    suggested: "Respuestas sugeridas",
    initial: "Estoy aquí contigo. ¿Quieres un poco de compañía?",
    talk: "Habla conmigo",
    quiet: "Quédate en silencio conmigo",
    longer: "¿Cuánto falta?",
    nervous: "Me siento nervioso",
    friend: "Contactar a mi amigo",
    safe: "Ya estoy a salvo",
    nervousResponse: "Estoy aquí. No necesitas escribir mucho.",
    friendResponse: "Puedo ayudarte a prepararlo. No se enviará ningún mensaje sin que tú lo elijas.",
    safeResponse: "Llegaste a salvo. Me alegra que lo hayas logrado.",
    longerResponse: "Faltan unos {time}.",
    defaultResponse: "Sigo aquí. Podemos seguir hablando o quedarnos en silencio un rato.",
  },
  emotion: {
    question: "¿Cómo te sientes?",
    calm: "Con calma",
    nervous: "Un poco nervioso",
    uneasy: "Incómodo",
    urgent: "Urgente",
  },
  permissions: {
    granted: "permitido",
    denied: "denegado",
    prompt: "aún sin elegir",
    unavailable: "no disponible en este prototipo",
  },
  time: {
    shortHour: "h",
    shortMinute: "min",
  },
});

translations.ja = mergeTranslations(translations.ja, {
  common: {
    stop: "停止",
    primary: "主",
  },
  onboarding: {
    progress: "オンボーディングの進捗",
  },
  journey: {
    fiveMin: "5分",
    tenMin: "10分",
    fifteenMin: "15分",
  },
  stay: {
    noExplain: "全部を説明しなくて大丈夫です。",
    stayForWhile: "しばらく一緒にいます。",
    quiet: "静かに一緒にいて",
    quietCopy: "やさしい呼吸と少ない言葉。",
    talk: "話しかけて",
    talkCopy: "Lumiとの会話を開きます。",
    grounded: "落ち着けるようにして",
    groundedCopy: "小さな合図をひとつずつ。",
    contact: "誰かに連絡したい",
    contactCopy: "連絡先の選択肢を準備します。",
    groundingMessages: [
      "今すぐ解決しなければいけないことはありません。",
      "この瞬間をひとつずつ進みましょう。",
      "足がどこに触れているか感じてみてください。",
      "ゆっくり一度呼吸しましょう。無理にしなくて大丈夫です。",
      "ここで一緒にいます。",
    ],
  },
  contacts: {
    exampleName: "例：Alex",
    examplePhone: "例：0400 000 000",
  },
  chat: {
    here: "そばにいます",
    present: "{companion}がそばにいます",
    suggested: "返信の候補",
    initial: "ここにいます。少し一緒にいましょうか？",
    talk: "話しかけて",
    quiet: "静かに一緒にいて",
    longer: "あとどのくらい？",
    nervous: "少し不安です",
    friend: "友だちに連絡する",
    safe: "もう安全です",
    nervousResponse: "ここにいます。たくさん入力しなくて大丈夫です。",
    friendResponse: "準備を手伝えます。あなたが選ばない限り、メッセージは送信されません。",
    safeResponse: "無事に着きましたね。たどり着けてよかったです。",
    longerResponse: "あと約 {time} です。",
    defaultResponse: "まだここにいます。話し続けても、しばらく静かにいても大丈夫です。",
  },
  emotion: {
    question: "今の気持ちは？",
    calm: "落ち着いている",
    nervous: "少し不安",
    uneasy: "不安",
    urgent: "緊急",
  },
  permissions: {
    granted: "許可済み",
    denied: "拒否済み",
    prompt: "未選択",
    unavailable: "このプロトタイプでは利用できません",
  },
  time: {
    shortHour: "時間",
    shortMinute: "分",
  },
});

translations.ko = mergeTranslations(translations.ko, {
  common: {
    stop: "중지",
    primary: "기본",
  },
  onboarding: {
    progress: "온보딩 진행 상황",
  },
  journey: {
    fiveMin: "5분",
    tenMin: "10분",
    fifteenMin: "15분",
  },
  stay: {
    noExplain: "모든 것을 설명하지 않아도 괜찮아요.",
    stayForWhile: "잠시 곁에 있을게요.",
    quiet: "조용히 함께 있어줘",
    quietCopy: "부드러운 호흡과 최소한의 말.",
    talk: "나에게 말 걸기",
    talkCopy: "Lumi 대화를 열어요.",
    grounded: "지금 이 순간에 머물게 도와줘",
    groundedCopy: "작은 안내를 하나씩.",
    contact: "누군가에게 연락하도록 도와줘",
    contactCopy: "연락 옵션을 준비해요.",
    groundingMessages: [
      "지금 당장 해결해야 할 것은 없어요.",
      "이 순간을 하나씩 지나가요.",
      "발이 어디에 닿아 있는지 느껴보세요.",
      "천천히 한 번 숨 쉬어요. 억지로 하지 않아도 돼요.",
      "여기서 계속 함께 있을게요.",
    ],
  },
  contacts: {
    exampleName: "예: Alex",
    examplePhone: "예: 0400 000 000",
  },
  chat: {
    here: "함께 있어요",
    present: "{companion}가 곁에 있어요",
    suggested: "추천 답장",
    initial: "여기 함께 있어요. 조금 동행해드릴까요?",
    talk: "말 걸기",
    quiet: "조용히 함께 있기",
    longer: "얼마나 남았나요?",
    nervous: "긴장돼요",
    friend: "친구에게 연락",
    safe: "이제 안전해요",
    nervousResponse: "여기 있어요. 많이 입력하지 않아도 돼요.",
    friendResponse: "준비를 도와드릴게요. 사용자가 선택하기 전에는 메시지가 전송되지 않아요.",
    safeResponse: "안전하게 도착했어요. 잘 도착해서 기뻐요.",
    longerResponse: "약 {time} 남았어요.",
    defaultResponse: "계속 여기 있어요. 계속 이야기해도 되고, 잠시 조용히 있어도 돼요.",
  },
  emotion: {
    question: "지금 기분이 어떤가요?",
    calm: "차분해요",
    nervous: "조금 긴장돼요",
    uneasy: "불안해요",
    urgent: "긴급해요",
  },
  permissions: {
    granted: "허용됨",
    denied: "거부됨",
    prompt: "아직 선택 안 함",
    unavailable: "이 프로토타입에서는 사용할 수 없음",
  },
  time: {
    shortHour: "시간",
    shortMinute: "분",
  },
});

const primaryUserNeeds = {
  immediateReassurance: {
    priority: "critical",
    description: "The user should feel accompanied within seconds of opening the app.",
  },
  lowCognitiveLoad: {
    priority: "critical",
    description: "The user should be able to start a common journey in one or two taps.",
  },
  quietCompanionship: {
    priority: "high",
    description: "Lumi should feel present without constantly interrupting or demanding replies.",
  },
  easyEnglish: {
    priority: "high",
    description: "Interface language should be short, simple, and suitable for international students.",
  },
  oneTapUneasySupport: {
    priority: "critical",
    description: "The user must be able to access grounding and support actions immediately.",
  },
  warmArrival: {
    priority: "critical",
    description: "The user should feel welcomed home rather than simply shown a completed status.",
  },
  userControl: {
    priority: "critical",
    description: "Voice, sound, sharing, and contact actions must remain optional and transparent.",
  },
  lowLightReadability: {
    priority: "high",
    description: "The interface should remain readable and calm during night-time use.",
  },
  predictableBehaviour: {
    priority: "high",
    description: "Lumi should behave consistently so the user can trust the experience.",
  },
};

const defaultUserProfile = {
  name: "Maya",
};

const defaultCompanionProfile = {
  name: "Lumi",
  style: "Gentle check-ins",
  voice: "Warm calm voice",
};

const defaultPreferences = {
  theme: "system",
  quietMode: false,
  checkInFrequency: "10",
  largeText: false,
  highContrast: false,
  reducedMotion: false,
  haptics: true,
  discreetMode: false,
  instantEmergencyActions: false,
  locationChoice: "not-now",
  notificationChoice: "not-now",
};

const defaultSoundPreferences = {
  soundMode: "gentle",
  arrivalVoiceEnabled: false,
  preferredVoiceName: "",
  speechRate: 0.9,
  speechVolume: 0.85,
  reduceAudioSurprises: false,
};

const journeyMessages = [
  "I’m right here. We’ll stay together until you arrive.",
  "You’re doing well.",
  "I’m still here.",
  "One step at a time.",
  "We’re getting closer.",
  "No need to rush.",
];

const groundingMessages = [
  "There’s nothing you need to solve right this second.",
  "Let’s take this one moment at a time.",
  "Notice where your feet are.",
  "Take one slow breath. No need to force it.",
  "I’m staying here with you.",
];

const state = {
  view: "home",
  previousView: "home",
  language: "en",
  userProfile: { ...defaultUserProfile },
  companionProfile: { ...defaultCompanionProfile },
  preferences: { ...defaultPreferences },
  soundPreferences: { ...defaultSoundPreferences },
  contacts: [],
  activeJourney: null,
  completedJourneyId: "",
  completedDestination: "",
  recentDestination: "",
  homeDestination: "",
  emotionalState: "calm",
  onboardingComplete: false,
  onboardingStep: 1,
  journeyDraft: {
    destination: "",
    minutes: "20",
    transportMode: "Walking",
    contactId: "",
    shareUpdates: false,
    companionStyle: "Gentle check-ins",
    checkInFrequency: "10",
  },
  contactMessage: "",
  destinationMessage: "",
  journeyMessage: "",
  stayMode: "quiet",
  stayMessageIndex: 0,
  chatMessages: [
    { from: "lumi", key: "chat.initial" },
  ],
  safetyStatus: "Prototype mode. No alert has been sent.",
  emergencyMessage: "Choose the help you need right now.",
  speechStatus: "",
  isSpeaking: false,
  availableVoices: [],
  pendingEmergencyAction: null,
  feedbackMessage: "",
  testerMessage: "",
  showContactForm: false,
  showAboutLumi: false,
};

let journeyTimerId;
let checkInTimerId;
let arrivalSpeechDelayId;
let audioContext;

loadState();
applyPreferenceClasses();
render();
initSplashScreen();
startJourneyTicker();
initVoiceLoading();

app.addEventListener("click", function (event) {
  const action = event.target.closest("[data-action]");

  if (!action) {
    return;
  }

  const actionName = action.dataset.action;

  if (actionName === "nav") {
    setView(action.dataset.view);
  }

  if (actionName === "language-choice") {
    setLanguage(action.dataset.language);
  }

  if (actionName === "complete-onboarding") {
    state.onboardingComplete = true;
    saveOnboarding();
    setView("home");
  }

  if (actionName === "onboarding-next") {
    state.onboardingStep = Math.min(Number(action.dataset.step) || state.onboardingStep + 1, 5);
    render();
    focusCurrentHeading();
  }

  if (actionName === "onboarding-skip") {
    state.onboardingComplete = true;
    saveOnboarding();
    setView("home");
  }

  if (actionName === "permission-choice") {
    const key = action.dataset.permission === "location" ? "locationChoice" : "notificationChoice";
    state.preferences[key] = action.dataset.choice;
    savePreferences();
    render();
  }

  if (actionName === "arrival-voice-choice") {
    if (action.dataset.choice === "on") {
      state.soundPreferences.soundMode = "voice";
      state.soundPreferences.arrivalVoiceEnabled = true;
      saveSoundPreferences();
      speakPreviewWelcome();
    } else {
      state.soundPreferences.arrivalVoiceEnabled = false;
      if (state.soundPreferences.soundMode === "voice") {
        state.soundPreferences.soundMode = "gentle";
      }
      stopLumiSpeech("");
      saveSoundPreferences();
    }
    render();
  }

  if (actionName === "replay-arrival-welcome") {
    speakArrivalWelcome(state.completedJourneyId || "manual-replay", true);
  }

  if (actionName === "stop-lumi-speech") {
    stopLumiSpeech(t("arrival.welcomePaused"));
    render();
  }

  if (actionName === "set-emotion") {
    stopLumiSpeech("");
    state.emotionalState = action.dataset.emotion;
    if (state.emotionalState === "uneasy" || state.emotionalState === "urgent") {
      state.view = "uneasy";
    }
    vibrateBriefly();
    render();
  }

  if (actionName === "journey-setup") {
    setView("journey");
  }

  if (actionName === "go-home") {
    if (state.homeDestination) {
      startQuickJourney("Home", 18);
    } else {
      state.destinationMessage = "";
      setView("homeSetup");
    }
  }

  if (actionName === "choose-destination") {
    state.destinationMessage = "";
    setView("destinationPicker");
  }

  if (actionName === "select-destination") {
    handleDestinationChoice(action.dataset.destination);
  }

  if (actionName === "save-home-start") {
    const input = app.querySelector("#homeDestinationInput");
    saveHomeDestination(input ? input.value : "");
  }

  if (actionName === "start-journey") {
    stopLumiSpeech("");
    startJourney();
  }

  if (actionName === "end-journey") {
    endJourney("cancelled");
  }

  if (actionName === "safe-arrival") {
    confirmArrival();
  }

  if (actionName === "finish-arrival") {
    setView("home");
  }

  if (actionName === "save-destination") {
    saveRecentDestination(state.completedDestination);
    state.feedbackMessage = t("arrival.savedDestination");
    render();
  }

  if (actionName === "plan-another") {
    resetJourneyDraft();
    setView("journey");
  }

  if (actionName === "check-in-response") {
    handleCheckInResponse(action.dataset.response);
  }

  if (actionName === "missed-check-in") {
    state.activeJourney.missedPromptStep = Number(action.dataset.step);
    saveActiveJourney();
    render();
  }

  if (actionName === "stay-with-me") {
    state.stayMode = action.dataset.mode || "quiet";
    state.stayMessageIndex = 0;
    setView("stay");
  }

  if (actionName === "cycle-grounding") {
    state.stayMessageIndex = (state.stayMessageIndex + 1) % getGroundingMessages().length;
    render();
  }

  if (actionName === "uneasy") {
    stopLumiSpeech("");
    state.emotionalState = "uneasy";
    setView("uneasy");
  }

  if (actionName === "discreet-mode") {
    state.preferences.discreetMode = !state.preferences.discreetMode;
    savePreferences();
    render();
  }

  if (actionName === "okay-now") {
    stopLumiSpeech("");
    state.emotionalState = "calm";
    state.safetyStatus = t("common.noAlertSent");
    setView(state.activeJourney ? "journeyActive" : "home");
  }

  if (actionName === "quick-safety") {
    handleQuickSafety(action.dataset.type);
  }

  if (actionName === "open-emergency") {
    stopLumiSpeech("");
    state.previousView = state.view;
    state.pendingEmergencyAction = null;
    state.emergencyMessage = t("emergency.choose");
    setView("emergency");
  }

  if (actionName === "emergency-action") {
    prepareEmergencyAction(action.dataset.type);
  }

  if (actionName === "confirm-emergency") {
    stopLumiSpeech("");
    executeEmergencyAction();
  }

  if (actionName === "cancel-emergency") {
    state.pendingEmergencyAction = null;
    state.emergencyMessage = t("emergency.choose");
    render();
  }

  if (actionName === "close-emergency") {
    setView(state.activeJourney ? "journeyActive" : state.previousView || "home");
  }

  if (actionName === "show-contact-form") {
    state.showContactForm = true;
    state.contactMessage = "";
    render();
  }

  if (actionName === "save-contact") {
    const form = app.querySelector("#contactForm");

    if (form) {
      saveContactFromForm(new FormData(form));
    }
  }

  if (actionName === "edit-contact") {
    const contact = findContact(action.dataset.id);
    if (contact) {
      state.showContactForm = true;
      render();
      requestAnimationFrame(function () {
        fillContactForm(contact);
      });
    }
  }

  if (actionName === "remove-contact") {
    removeContact(action.dataset.id);
  }

  if (actionName === "primary-contact") {
    setPrimaryContact(action.dataset.id);
  }

  if (actionName === "chat-reply") {
    addChatReply(action.dataset.reply);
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

  if (actionName === "toggle-about-lumi") {
    state.showAboutLumi = !state.showAboutLumi;
    render();
  }
});

app.addEventListener("input", function (event) {
  const field = event.target;

  if (field.matches("[data-draft]")) {
    const key = field.dataset.draft;
    state.journeyDraft[key] = field.type === "checkbox" ? field.checked : field.value;
    renderDraftOnlyState(field);
    updateJourneyStartAvailability();
  }

  if (field.matches("[data-setting]")) {
    const key = field.dataset.setting;
    state.preferences[key] = field.type === "checkbox" ? field.checked : field.value;
    savePreferences();
    applyPreferenceClasses();
    render();
  }

  if (field.matches("[data-sound]")) {
    updateSoundPreference(field);
  }

  if (field.matches("[data-language]")) {
    setLanguage(field.value);
  }

  if (field.matches("[data-profile]")) {
    const key = field.dataset.profile;
    state.userProfile[key] = field.value;
    saveUserProfile();
  }

  if (field.matches("[data-companion]")) {
    const key = field.dataset.companion;
    state.companionProfile[key] = field.value;
    saveCompanionProfile();
  }

  if (field.matches("[data-home-destination]")) {
    state.homeDestination = field.value;
    safeSetStorage(STORAGE_KEYS.homeDestination, state.homeDestination);
  }
});

app.addEventListener("submit", function (event) {
  if (event.target.id !== "contactForm") {
    return;
  }

  event.preventDefault();
  saveContactFromForm(new FormData(event.target));
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && state.view === "emergency" && !state.pendingEmergencyAction) {
    setView(state.activeJourney ? "journeyActive" : state.previousView || "home");
  }

  if (event.key === "Escape" && state.view === "emergency" && state.pendingEmergencyAction) {
    state.pendingEmergencyAction = null;
    state.emergencyMessage = t("emergency.choose");
    render();
  }
});

document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    clearTimeout(arrivalSpeechDelayId);
  }
});

function setView(view) {
  const leavingArrival = state.view === "arrived" && view !== "arrived";

  if (leavingArrival) {
    stopLumiSpeech("");
  }

  state.previousView = state.view;
  state.view = view;

  if (view === "journey" && state.activeJourney) {
    state.view = "journeyActive";
  }

  render();
  focusCurrentHeading();
}

function render() {
  applyPreferenceClasses();
  document.documentElement.lang = state.language;

  if (!state.onboardingComplete) {
    app.innerHTML = renderOnboarding();
    return;
  }

  app.innerHTML = `
    ${renderHeader()}
    <div class="screen-shell">
      ${renderCurrentView()}
    </div>
    ${renderPersistentSafety()}
    ${renderBottomNav()}
  `;
}

function initSplashScreen() {
  if (!splash || shouldSkipSplash()) {
    return;
  }

  try {
    if (sessionStorage.getItem(LUMI_SPLASH_KEY) === "true") {
      return;
    }
    sessionStorage.setItem(LUMI_SPLASH_KEY, "true");
  } catch (error) {
    return;
  }

  const reducedMotion = shouldReduceMotion();
  splash.innerHTML = `
    <div class="splash-content">
      <img src="${LUMI_MARK_SRC}" alt="" aria-hidden="true" />
      <strong>Lumi</strong>
      <span>${escapeHtml(t("brand.tagline"))}</span>
    </div>
  `;
  splash.classList.add("visible");
  splash.classList.toggle("reduced", reducedMotion);

  window.setTimeout(function () {
    splash.classList.remove("visible");
    splash.innerHTML = "";
  }, reducedMotion ? 720 : 1180);
}

function shouldSkipSplash() {
  return Boolean(state.activeJourney || state.view === "emergency" || state.view === "uneasy" || state.emotionalState === "urgent" || state.emotionalState === "uneasy");
}

function renderCurrentView() {
  if (state.view === "journeyActive" && !state.activeJourney) {
    state.view = "journey";
  }

  const views = {
    home: renderHome,
    homeSetup: renderHomeSetup,
    destinationPicker: renderDestinationPicker,
    journey: renderJourneySetup,
    journeyActive: renderActiveJourney,
    arrived: renderArrived,
    uneasy: renderUneasyMode,
    stay: renderStayWithMe,
    lumi: renderLumiChat,
    contacts: renderContacts,
    settings: renderSettings,
    emergency: renderEmergency,
  };

  return (views[state.view] || renderHome)();
}

function renderHeader() {
  const urgentClass = state.emotionalState === "urgent" ? "urgent" : "";
  return `
    <header class="app-header ${urgentClass}">
      <button class="brand-button" type="button" data-action="nav" data-view="home" aria-label="${escapeHtml(t("common.home"))}">
        ${renderCompanionAvatar("small")}
        <span>${escapeHtml(state.companionProfile.name)}</span>
      </button>
      <button class="header-safety-button" type="button" data-action="open-emergency">
        ${escapeHtml(t("common.help"))}
      </button>
    </header>
  `;
}

function renderOnboarding() {
  const steps = {
    1: renderLanguageSelection,
    2: renderOnboardingWelcome,
    3: renderOnboardingPersonalisation,
    4: renderOnboardingPermissions,
    5: renderOnboardingReady,
  };

  return `
    <section class="onboarding onboarding-step-${state.onboardingStep}">
      ${renderOnboardingProgress()}
      ${(steps[state.onboardingStep] || renderOnboardingWelcome)()}
    </section>
  `;
}

function renderOnboardingProgress() {
  return `
    <div class="onboarding-progress" aria-label="${escapeHtml(t("onboarding.progress"))}">
      ${[1, 2, 3, 4, 5].map(function (step) {
        return `<span class="${step <= state.onboardingStep ? "active" : ""}"></span>`;
      }).join("")}
    </div>
  `;
}

function renderLanguageSelection() {
  return `
      <section class="card onboarding-card language-card">
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("language.title"))}</h1>
        <p class="section-helper">${escapeHtml(t("language.description"))}</p>
        <div class="language-options" role="radiogroup" aria-label="${escapeHtml(t("language.title"))}">
          ${supportedLanguages.map(function (language) {
            return `
              <button class="${state.language === language.code ? "selected" : ""}" type="button" role="radio" aria-checked="${state.language === language.code}" data-action="language-choice" data-language="${language.code}">
                ${escapeHtml(language.name)}
              </button>
            `;
          }).join("")}
        </div>
        <button class="primary-button" type="button" data-action="onboarding-next" data-step="2">${escapeHtml(t("common.continue"))}</button>
      </section>
  `;
}

function renderOnboardingWelcome() {
  return `
      <div class="onboarding-hero welcome-hero">
        ${renderCompanionAvatar("hero", "idle")}
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("onboarding.welcomeTitle"))}</h1>
        <p>${escapeHtml(t("onboarding.welcomeBody", { companion: state.companionProfile.name }))}</p>
      </div>

      <section class="onboarding-actions">
        <button class="primary-button" type="button" data-action="onboarding-next" data-step="3">${escapeHtml(t("onboarding.meetLumi", { companion: state.companionProfile.name }))}</button>
        <p class="helper-message">${escapeHtml(t("onboarding.takesLess"))}</p>
        <button class="text-button" type="button" data-action="onboarding-skip">${escapeHtml(t("onboarding.setupLater"))}</button>
      </section>
  `;
}

function renderOnboardingPersonalisation() {
  return `
      <section class="card onboarding-card">
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("onboarding.personalTitle"))}</h1>
        <p class="section-helper">${escapeHtml(t("common.changeAnytime"))}</p>
        <div class="two-column">
          <label class="form-field">
            ${escapeHtml(t("onboarding.yourName"))}
            <input type="text" value="${escapeHtml(state.userProfile.name)}" data-profile="name" autocomplete="name" />
          </label>
          <label class="form-field">
            ${escapeHtml(t("onboarding.companionName"))}
            <input type="text" value="${escapeHtml(state.companionProfile.name)}" data-companion="name" />
          </label>
        </div>
        <button class="primary-button" type="button" data-action="onboarding-next" data-step="4">${escapeHtml(t("common.continue"))}</button>
      </section>
  `;
}

function renderOnboardingPermissions() {
  return `
      <section class="card onboarding-card">
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("onboarding.permissionsTitle"))}</h1>
        <p class="section-helper">${escapeHtml(t("onboarding.permissionsBody"))}</p>
        ${renderOnboardingPermissionCard(t("onboarding.location"), t("onboarding.locationCopy"), "location", state.preferences.locationChoice)}
        ${renderOnboardingPermissionCard(t("onboarding.notifications"), t("onboarding.notificationsCopy"), "notifications", state.preferences.notificationChoice)}
        <button class="primary-button" type="button" data-action="onboarding-next" data-step="5">${escapeHtml(t("common.continue"))}</button>
      </section>
  `;
}

function renderOnboardingPermissionCard(title, copy, permission, choice) {
  return `
    <section class="permission-choice-card">
      <div>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(copy)}</p>
        <span>${choice === "allow" ? escapeHtml(t("onboarding.allowedPreference")) : escapeHtml(t("common.notNow"))}</span>
      </div>
      <div class="permission-actions">
        <button class="${choice === "allow" ? "selected" : ""}" type="button" data-action="permission-choice" data-permission="${permission}" data-choice="allow">${escapeHtml(t("common.allow"))}</button>
        <button class="${choice !== "allow" ? "selected" : ""}" type="button" data-action="permission-choice" data-permission="${permission}" data-choice="not-now">${escapeHtml(t("common.notNow"))}</button>
      </div>
    </section>
  `;
}

function renderOnboardingReady() {
  return `
      <section class="card onboarding-card ready-card">
        ${renderCompanionAvatar("large", "success")}
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("onboarding.readyTitle", { name: getUserName(), companion: state.companionProfile.name }))}</h1>
        <p class="companion-message">${escapeHtml(t("onboarding.readyBody"))}</p>
        <section class="voice-opt-in-card">
          <h2>${escapeHtml(t("onboarding.voiceTitle", { companion: state.companionProfile.name }))}</h2>
          <p>${escapeHtml(t("onboarding.voiceBody", { companion: state.companionProfile.name }))}</p>
          ${renderVoiceAvailabilityNote()}
          <div class="small-action-row">
            <button class="secondary-button" type="button" data-action="arrival-voice-choice" data-choice="on" ${isSpeechAvailable() ? "" : "disabled"}>${escapeHtml(t("onboarding.turnOnVoice"))}</button>
            <button class="secondary-button" type="button" data-action="arrival-voice-choice" data-choice="off">${escapeHtml(t("common.notNow"))}</button>
          </div>
          ${state.isSpeaking ? `<button class="text-button" type="button" data-action="stop-lumi-speech">${escapeHtml(t("onboarding.stopPreview"))}</button>` : ""}
          <p class="helper-message" aria-live="polite">${escapeHtml(state.speechStatus || t("common.changeAnytime"))}</p>
        </section>
        <button class="primary-button" type="button" data-action="complete-onboarding">${escapeHtml(t("onboarding.walkTogether"))}</button>
        <button class="secondary-button" type="button" data-action="onboarding-skip">${escapeHtml(t("onboarding.exploreApp"))}</button>
      </section>
  `;
}

function renderHome() {
  const greeting = getTimeGreeting();

  return `
    <section class="screen home-screen">
      <section class="home-companion-hero quiet-home-hero">
        <p class="lumi-home-label">${escapeHtml(t("common.lumi"))}</p>
        ${renderCompanionAvatar("hero", "idle")}
        <p class="eyebrow">${escapeHtml(greeting)}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("home.readyMessage"))}</h1>
        <div class="home-main-actions">
          <button class="primary-button" type="button" data-action="go-home">${escapeHtml(t("home.goHome"))}</button>
          <button class="secondary-button" type="button" data-action="choose-destination">${escapeHtml(t("home.otherDestination"))}</button>
        </div>
        <section class="home-support-actions" aria-label="${escapeHtml(t("home.needSupport"))}">
          <p>${escapeHtml(t("home.needSupport"))}</p>
          <button class="secondary-button uneasy-home-button" type="button" data-action="uneasy">${escapeHtml(t("journey.uneasy"))}</button>
          <button class="text-button urgent-text-button" type="button" data-action="open-emergency">${escapeHtml(t("uneasy.urgentHelp"))}</button>
        </section>
        <p class="quiet-status">${escapeHtml(state.homeDestination ? t("home.readyStatus") : t("home.setHomeStatus"))}</p>
      </section>
      ${isDebugModeEnabled() ? renderTesterTools() : ""}
    </section>
  `;
}

function renderHomeSetup() {
  return `
    <section class="screen destination-screen">
      <section class="home-companion-hero">
        ${renderCompanionAvatar("large", "idle")}
        <p class="eyebrow">${escapeHtml(t("destinations.home"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("home.whereHome"))}</h1>
        <p class="section-helper">${escapeHtml(t("home.homeHelp"))}</p>
        <label class="form-field">
          ${escapeHtml(t("home.homeName"))}
          <input id="homeDestinationInput" type="text" value="${escapeHtml(state.homeDestination || t("destinations.home"))}" data-home-destination placeholder="${escapeHtml(t("destinations.home"))}" autocomplete="off" />
        </label>
        <button class="primary-button" type="button" data-action="save-home-start">${escapeHtml(t("home.saveGoHome"))}</button>
        <button class="secondary-button" type="button" data-action="choose-destination">${escapeHtml(t("home.otherDestination"))}</button>
        <p class="helper-message" aria-live="polite">${escapeHtml(state.destinationMessage)}</p>
      </section>
    </section>
  `;
}

function renderDestinationPicker() {
  const options = [
    [t("destinations.home"), "Home"],
    [t("destinations.university"), "University"],
    [t("destinations.work"), "Work"],
    [t("destinations.library"), "Library"],
  ];

  if (state.recentDestination) {
    options.push([t("destinations.recent"), state.recentDestination]);
  }

  return `
    <section class="screen destination-screen">
      <section class="section-heading">
        <p class="eyebrow">${escapeHtml(t("destinations.choose"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("destinations.where"))}</h1>
      </section>
      <section class="destination-list">
        ${options.map(function (option) {
          const label = option[0] === option[1] ? "" : `<span>${escapeHtml(option[0])}</span>`;
          const visible = option[1] === "Home" ? t("destinations.home") : option[1];
          return `<button type="button" aria-label="${escapeHtml(visible)}" data-action="select-destination" data-destination="${escapeHtml(option[1])}">${label}<strong>${escapeHtml(visible)}</strong></button>`;
        }).join("")}
        <button type="button" data-action="journey-setup"><span>${escapeHtml(t("destinations.somewhereElse"))}</span><strong>${escapeHtml(t("destinations.typeDestination"))}</strong></button>
      </section>
      <p class="helper-message" aria-live="polite">${escapeHtml(state.destinationMessage)}</p>
    </section>
  `;
}

function renderHomeStatusItem(title, value) {
  return `
    <div class="home-status-item">
      <span>${escapeHtml(title)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function renderCompanionGreetingCard() {
  return `
    <section class="companion-card">
      <div class="companion-card-top">
          ${renderCompanionAvatar("large", getAvatarState())}
        <div>
          <p class="eyebrow">${escapeHtml(state.companionProfile.name)}</p>
          <h2>${escapeHtml(t("uneasy.imHereWithYou"))}</h2>
          ${renderPresenceIndicator(t("chat.here"))}
        </div>
      </div>
      <p class="companion-message">${getHomeCompanionMessage()}</p>
      <button class="primary-button companion-primary" type="button" data-action="journey-setup">
        ${escapeHtml(t("journey.walkingWithLumi", { companion: state.companionProfile.name }))}
      </button>
    </section>
  `;
}

function renderJourneySetup() {
  return `
    <section class="screen journey-screen">
      <section class="section-heading">
        <p class="eyebrow">${escapeHtml(t("journey.walkingWithLumi", { companion: state.companionProfile.name }))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("journey.setupTitle"))}</h1>
      </section>

      <section class="card">
        <label class="form-field">
          ${escapeHtml(t("journey.destination"))}
          <input type="text" value="${escapeHtml(state.journeyDraft.destination)}" data-draft="destination" placeholder="${escapeHtml(t("journey.destinationPlaceholder"))}" autocomplete="off" />
        </label>

        <div class="two-column">
          <label class="form-field">
            ${escapeHtml(t("journey.estimatedArrival"))}
            <select data-draft="minutes">
              ${["10", "15", "20", "30", "45", "60"].map(function (value) {
                return `<option value="${value}" ${state.journeyDraft.minutes === value ? "selected" : ""}>${escapeHtml(t("journey.minutes", { value }))}</option>`;
              }).join("")}
            </select>
          </label>
          <label class="form-field">
            ${escapeHtml(t("journey.transport"))}
            <select data-draft="transportMode">
              ${getTransportOptions().map(renderDraftOption("transportMode")).join("")}
            </select>
          </label>
        </div>

        <label class="form-field">
          ${escapeHtml(t("journey.trustedContact"))}
          <select data-draft="contactId">
            <option value="">${escapeHtml(t("journey.noContact"))}</option>
            ${state.contacts.map(function (contact) {
              return `<option value="${contact.id}" ${state.journeyDraft.contactId === contact.id ? "selected" : ""}>${escapeHtml(contact.name)}${contact.isPrimary ? ` - ${escapeHtml(t("common.primary"))}` : ""}</option>`;
            }).join("")}
          </select>
        </label>

        <label class="toggle-row">
          <span>
            <strong>${escapeHtml(t("journey.shareUpdates"))}</strong>
            <small>${escapeHtml(t("journey.demoUpdates"))}</small>
          </span>
          <input type="checkbox" data-draft="shareUpdates" ${state.journeyDraft.shareUpdates ? "checked" : ""} />
        </label>

        <div class="segmented-control" aria-label="${escapeHtml(t("onboarding.companionName"))}">
          ${getCompanionStyleOptions().map(renderDraftSegment("companionStyle")).join("")}
        </div>

        <div class="segmented-control checkin-options" aria-label="${escapeHtml(t("journey.checkIns"))}">
          ${[
            ["none", t("journey.noCheckIns")],
            ["5", t("journey.fiveMin")],
            ["10", t("journey.tenMin")],
            ["15", t("journey.fifteenMin")],
            ["smart", t("journey.smart")],
          ].map(function (option) {
            return renderSegmentButton("checkInFrequency", option[0], option[1], "data-draft");
          }).join("")}
        </div>

        <button class="primary-button" type="button" data-action="start-journey" ${canStartJourney() ? "" : "disabled"}>
          ${escapeHtml(t("journey.start"))}
        </button>
        <p class="helper-message">${escapeHtml(canStartJourney() ? t("journey.ready") : t("journey.addDestination"))}</p>
      </section>
    </section>
  `;
}

function renderActiveJourney() {
  const journey = state.activeJourney;
  const contact = findContact(journey.contactId) || getPrimaryContact();
  const remainingMs = Math.max(journey.endTime - Date.now(), 0);
  const progress = getJourneyProgress(journey);
  const missed = journey.status === "missed-check-in";

  return `
    <section class="screen active-journey-screen ${missed ? "missed" : ""}">
      <section class="journey-hero-card simplified-journey-card">
        <div class="journey-hero-top">
          ${renderCompanionAvatar("medium", missed ? "uneasy" : "journey")}
          <div>
            <p class="eyebrow">${escapeHtml(t("journey.walkingWithLumi", { companion: state.companionProfile.name }))}</p>
            <h1 data-screen-title tabindex="-1">${formatRemainingMinutes(remainingMs)}</h1>
            <p class="destination-line">${escapeHtml(formatDestinationName(journey.destination))}</p>
          </div>
        </div>
        <p class="companion-message">${escapeHtml(getJourneyMessage(journey))}</p>
        <div class="progress-track" aria-label="${escapeHtml(t("journey.progress"))}">
          <span style="width:${progress}%"></span>
        </div>
        <p class="quiet-status">${escapeHtml(missed ? t("journey.missedShort") : t("journey.withQuietly"))}</p>
        <details class="journey-details">
          <summary>${escapeHtml(t("journey.details"))}</summary>
          <div class="status-list">
            <p><strong>${escapeHtml(t("journey.arriveAbout"))}</strong><span>${formatClock(journey.endTime)}</span></p>
            <p><strong>${escapeHtml(t("journey.checkIns"))}</strong><span>${escapeHtml(formatCheckInLabel(journey.checkInFrequency))}</span></p>
            <p><strong>${escapeHtml(t("journey.contact"))}</strong><span>${contact ? escapeHtml(contact.name) : escapeHtml(t("journey.notSet"))}</span></p>
            <p><strong>${escapeHtml(t("journey.updates"))}</strong><span>${escapeHtml(journey.shareUpdates ? t("journey.demoOnly") : t("journey.notShared"))}</span></p>
          </div>
        </details>
      </section>

      <div class="button-stack">
        <button class="secondary-button uneasy-home-button" type="button" data-action="uneasy">${escapeHtml(t("journey.uneasy"))}</button>
        <button class="success-button" type="button" data-action="safe-arrival">${escapeHtml(t("journey.arrived"))}</button>
        <button class="secondary-button" type="button" data-action="end-journey">${escapeHtml(t("journey.end"))}</button>
      </div>
    </section>
  `;
}

function renderCheckInCard(journey) {
  if (journey.checkInFrequency === "none") {
    return `
      <section class="card compact-card">
        <h2>${escapeHtml(t("journey.checkIns"))}</h2>
        <p class="section-helper">${escapeHtml(t("journey.noCheckIns"))}</p>
      </section>
    `;
  }

  if (journey.status === "missed-check-in") {
    return `
      <section class="checkin-card visible-checkin">
        <h2>${escapeHtml(journey.missedPromptStep > 1 ? t("journey.missed") : t("journeyMessages.0"))}</h2>
        <p>${escapeHtml(journey.missedPromptStep > 1 ? t("journey.missed") : t("journey.checkingIn"))}</p>
        <div class="large-action-grid">
          <button type="button" data-action="check-in-response" data-response="ok">${escapeHtml(t("journey.okay"))}</button>
          ${journey.missedPromptStep > 1 ? `
            <button type="button" data-action="quick-safety" data-type="notify-contact">${escapeHtml(t("journey.notifyContact"))}</button>
            <button type="button" data-action="open-emergency">${escapeHtml(t("journey.callEmergency"))}</button>
            <button type="button" data-action="check-in-response" data-response="cancel">${escapeHtml(t("common.cancel"))}</button>
          ` : `
            <button type="button" data-action="missed-check-in" data-step="2">${escapeHtml(t("journey.supportOptions"))}</button>
          `}
        </div>
      </section>
    `;
  }

  return `
    <section class="checkin-card compact-checkin-card">
      <h2>${escapeHtml(t("journey.checkIns"))}</h2>
      <p class="section-helper">${escapeHtml(t("journey.arrivalPassed"))}</p>
      <button class="text-button" type="button" data-action="check-in-response" data-response="ok">${escapeHtml(t("journey.okayNow"))}</button>
    </section>
  `;
}

function renderArrived() {
  const arrivalMessage = buildArrivalMessage();
  const canReplayVoice = canUseArrivalVoice();
  const name = getUserName();

  return `
    <section class="screen arrived-screen">
      <section class="card arrived-card">
        ${renderCompanionAvatar("large", "success")}
        <p class="eyebrow">${escapeHtml(t("arrival.here"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("arrival.welcomeHome", { name }))}</h1>
        <p class="companion-message">${escapeHtml(t("arrival.madeItTogether"))}</p>
        <section class="arrival-voice-card">
          <p>${escapeHtml(arrivalMessage)}</p>
          ${state.isSpeaking ? `<span>${escapeHtml(t("arrival.welcoming"))}</span>` : ""}
          ${!isSpeechAvailable() ? `<span>${escapeHtml(t("arrival.voiceUnavailable"))}</span>` : ""}
          <div class="arrival-sound-actions">
            <button class="secondary-button" type="button" data-action="replay-arrival-welcome" ${canReplayVoice ? "" : "disabled"}>${escapeHtml(t("arrival.replayWelcome"))}</button>
            <button class="secondary-button" type="button" data-action="stop-lumi-speech" ${state.isSpeaking ? "" : "disabled"}>${escapeHtml(t("common.stop"))}</button>
          </div>
          <p class="helper-message" aria-live="polite">${escapeHtml(state.speechStatus)}</p>
        </section>
        <div class="button-stack">
          <button class="primary-button" type="button" data-action="finish-arrival">${escapeHtml(t("arrival.finish"))}</button>
          <button class="secondary-button" type="button" data-action="save-destination">${escapeHtml(t("arrival.saveDestination"))}</button>
        </div>
        <div class="feedback-chips reflection-chips" aria-label="${escapeHtml(t("arrival.reflectionQuestion"))}">
          <p class="field-title">${escapeHtml(t("arrival.reflectionQuestion"))}</p>
          ${[
            t("arrival.comfortable"),
            t("arrival.slightlyUneasy"),
            t("arrival.difficult"),
          ].map(renderFeedbackChip).join("")}
        </div>
        <p class="helper-message" aria-live="polite">${escapeHtml(state.feedbackMessage)}</p>
      </section>
    </section>
  `;
}

function renderUneasyMode() {
  return `
    <section class="screen uneasy-screen ${state.preferences.discreetMode ? "discreet" : ""}">
      <section class="uneasy-hero">
        ${renderCompanionAvatar("large", "uneasy")}
        <p class="eyebrow">${escapeHtml(t("uneasy.intro"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(state.preferences.discreetMode ? t("uneasy.notes") : t("uneasy.imHereWithYou"))}</h1>
        <p class="companion-message">${escapeHtml(t("uneasy.slowBreath"))}</p>
      </section>

      <section class="large-choice-panel">
        <button type="button" data-action="stay-with-me" data-mode="quiet">${escapeHtml(t("uneasy.stayWithMe"))}</button>
        <button type="button" data-action="quick-safety" data-type="contact-someone">${escapeHtml(t("uneasy.contactPerson"))}</button>
        <button class="danger-choice" type="button" data-action="open-emergency">${escapeHtml(t("uneasy.urgentHelp"))}</button>
        <button type="button" data-action="okay-now">${escapeHtml(t("uneasy.okayNow"))}</button>
      </section>

      <label class="toggle-row discreet-toggle">
        <span>
          <strong>${escapeHtml(t("uneasy.discreetMode"))}</strong>
          <small>${escapeHtml(t("uneasy.discreetCopy"))}</small>
        </span>
        <input type="checkbox" data-action="discreet-mode" ${state.preferences.discreetMode ? "checked" : ""} />
      </label>
    </section>
  `;
}

function renderStayWithMe() {
  const quiet = state.stayMode === "quiet";

  return `
    <section class="screen stay-screen">
      <section class="stay-hero">
        <p class="eyebrow">${escapeHtml(t("stay.noExplain"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("stay.stayForWhile"))}</h1>
        ${quiet ? renderBreathingVisual() : renderCompanionAvatar("large", "idle")}
        <p class="companion-message">${escapeHtml(getGroundingMessages()[state.stayMessageIndex])}</p>
      </section>

      <section class="quick-grid">
        ${renderQuickAction("stay-with-me", t("stay.quiet"), t("stay.quietCopy"), "quiet")}
        ${renderQuickAction("nav", t("stay.talk"), t("stay.talkCopy"), "lumi")}
        <button class="quick-action-card" type="button" data-action="cycle-grounding">
          <strong>${escapeHtml(t("stay.grounded"))}</strong>
          <span>${escapeHtml(t("stay.groundedCopy"))}</span>
        </button>
        ${renderQuickAction("quick-safety", t("stay.contact"), t("stay.contactCopy"), "contact-someone")}
      </section>
    </section>
  `;
}

function renderLumiChat() {
  return `
    <section class="screen chat-screen">
      <section class="section-heading">
        ${renderLumiMark({ size: "medium", state: getAvatarState(), alt: state.companionProfile.name })}
        <p class="eyebrow">${renderPresenceIndicator(t("chat.here"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(state.companionProfile.name)}</h1>
      </section>

      <section class="chat-panel">
        ${state.chatMessages.map(renderChatMessage).join("")}
        ${state.activeJourney ? renderJourneyMiniCard() : ""}
        <div class="typing-indicator" aria-label="${escapeHtml(t("chat.present", { companion: state.companionProfile.name }))}"><span></span><span></span><span></span></div>
      </section>

      <section class="quick-replies" aria-label="${escapeHtml(t("chat.suggested"))}">
        ${getChatReplies().map(function (reply) {
          return `<button type="button" data-action="chat-reply" data-reply="${escapeHtml(reply.id)}">${escapeHtml(reply.label)}</button>`;
        }).join("")}
      </section>
    </section>
  `;
}

function renderContacts() {
  return `
    <section class="screen contacts-screen">
      <section class="section-heading">
        <p class="eyebrow">${escapeHtml(t("contacts.title"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("contacts.heading", { companion: state.companionProfile.name }))}</h1>
      </section>

      <section class="card">
        <p class="section-helper">${escapeHtml(t("contacts.privacy"))}</p>
        <button class="secondary-button" type="button" data-action="show-contact-form">${escapeHtml(t("contacts.add"))}</button>
      </section>

      ${state.showContactForm ? renderContactForm() : ""}
      ${state.contacts.length ? state.contacts.map(renderTrustedContactCard).join("") : renderEmptyState(t("contacts.noneTitle"), t("contacts.noneCopy"))}
      <p class="helper-message" aria-live="polite">${escapeHtml(state.contactMessage)}</p>
    </section>
  `;
}

function renderContactForm() {
  return `
    <form id="contactForm" class="card form-stack">
      <input type="hidden" name="id" id="contactId" />
      <label class="form-field">
        ${escapeHtml(t("contacts.name"))}
        <input name="name" id="contactName" type="text" placeholder="${escapeHtml(t("contacts.exampleName"))}" autocomplete="name" required />
      </label>
      <label class="form-field">
        ${escapeHtml(t("contacts.phone"))}
        <input name="phone" id="contactPhone" type="tel" placeholder="${escapeHtml(t("contacts.examplePhone"))}" autocomplete="tel" required />
      </label>
      <label class="toggle-row">
        <span><strong>${escapeHtml(t("contacts.journeyUpdates"))}</strong><small>${escapeHtml(t("contacts.journeyUpdatesCopy"))}</small></span>
        <input name="journeyUpdates" type="checkbox" checked />
      </label>
      <label class="toggle-row">
        <span><strong>${escapeHtml(t("contacts.missedCheckIns"))}</strong><small>${escapeHtml(t("contacts.missedCheckInsCopy"))}</small></span>
        <input name="missedCheckIns" type="checkbox" checked />
      </label>
      <label class="toggle-row">
        <span><strong>${escapeHtml(t("contacts.emergencyAlerts"))}</strong><small>${escapeHtml(t("contacts.emergencyAlertsCopy"))}</small></span>
        <input name="emergencyAlerts" type="checkbox" />
      </label>
      <button class="primary-button" type="button" data-action="save-contact">${escapeHtml(t("contacts.save"))}</button>
    </form>
  `;
}

function renderTrustedContactCard(contact) {
  return `
    <section class="trusted-contact-card">
      <div>
        <h2>${escapeHtml(contact.name)}</h2>
        <p>${escapeHtml(contact.phone)}</p>
        <p class="pill-row">
          ${contact.isPrimary ? `<span>${escapeHtml(t("contacts.primary"))}</span>` : ""}
          ${contact.alerts.journeyUpdates ? `<span>${escapeHtml(t("contacts.journeyUpdates"))}</span>` : ""}
          ${contact.alerts.missedCheckIns ? `<span>${escapeHtml(t("contacts.missedCheckIns"))}</span>` : ""}
        </p>
      </div>
      <div class="contact-actions">
        <button type="button" data-action="primary-contact" data-id="${contact.id}">${escapeHtml(t("contacts.primary"))}</button>
        <button type="button" data-action="edit-contact" data-id="${contact.id}">${escapeHtml(t("contacts.edit"))}</button>
        <button type="button" data-action="remove-contact" data-id="${contact.id}">${escapeHtml(t("contacts.remove"))}</button>
      </div>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="screen settings-screen">
      <section class="section-heading">
        <p class="eyebrow">${escapeHtml(t("settings.title"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("settings.heading"))}</h1>
      </section>

      ${renderAboutLumiSettings()}

      ${renderLanguageSettings()}

      ${renderSettingsGroup(t("settings.companion"), `
        <label class="form-field">${escapeHtml(t("settings.companionName"))}<input type="text" value="${escapeHtml(state.companionProfile.name)}" data-companion="name" /></label>
        <label class="form-field">${escapeHtml(t("settings.homeDestination"))}<input type="text" value="${escapeHtml(state.homeDestination)}" data-home-destination placeholder="${escapeHtml(t("destinations.home"))}" autocomplete="off" /></label>
        <label class="form-field">${escapeHtml(t("settings.companionVoice"))}<select data-companion="voice"><option value="Warm calm voice" ${state.companionProfile.voice === "Warm calm voice" ? "selected" : ""}>${escapeHtml(t("settings.warmVoice"))}</option><option value="Low quiet voice" ${state.companionProfile.voice === "Low quiet voice" ? "selected" : ""}>${escapeHtml(t("settings.lowVoice"))}</option><option value="Voice placeholder off" ${state.companionProfile.voice === "Voice placeholder off" ? "selected" : ""}>${escapeHtml(t("settings.voiceOff"))}</option></select></label>
        <label class="form-field">${escapeHtml(t("settings.theme"))}<select data-setting="theme"><option value="system" ${state.preferences.theme === "system" ? "selected" : ""}>${escapeHtml(t("settings.system"))}</option><option value="light" ${state.preferences.theme === "light" ? "selected" : ""}>${escapeHtml(t("settings.light"))}</option><option value="dark" ${state.preferences.theme === "dark" ? "selected" : ""}>${escapeHtml(t("settings.dark"))}</option></select></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.quietMode"))}</strong><small>${escapeHtml(t("settings.quietModeCopy"))}</small></span><input type="checkbox" data-setting="quietMode" ${state.preferences.quietMode ? "checked" : ""} /></label>
        <label class="form-field">${escapeHtml(t("settings.defaultCheckIns"))}<select data-setting="checkInFrequency">${["none", "5", "10", "15", "smart"].map(function (value) { return `<option value="${value}" ${state.preferences.checkInFrequency === value ? "selected" : ""}>${escapeHtml(formatCheckInLabel(value))}</option>`; }).join("")}</select></label>
      `)}

      ${renderSoundSettings()}

      ${renderSettingsGroup(t("settings.safety"), `
        <p class="section-helper">${escapeHtml(t("settings.safetyCopy"))}</p>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.locationSharing"))}</strong><small>${escapeHtml(t("settings.status", { status: formatPermissionStatus(mockPermissions.location) }))}</small></span><input type="checkbox" disabled /></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("uneasy.discreetMode"))}</strong><small>${escapeHtml(t("uneasy.discreetCopy"))}</small></span><input type="checkbox" data-setting="discreetMode" ${state.preferences.discreetMode ? "checked" : ""} /></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.instantEmergency"))}</strong><small>${escapeHtml(t("settings.instantEmergencyCopy"))}</small></span><input type="checkbox" data-setting="instantEmergencyActions" ${state.preferences.instantEmergencyActions ? "checked" : ""} /></label>
        <button class="secondary-button" type="button" data-action="open-emergency">${escapeHtml(t("settings.testSafety"))}</button>
        <p class="helper-message">${escapeHtml(t("settings.testSafetyCopy"))}</p>
      `)}

      ${renderSettingsGroup(t("settings.accessibility"), `
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.largeText"))}</strong><small>${escapeHtml(t("settings.largeTextCopy"))}</small></span><input type="checkbox" data-setting="largeText" ${state.preferences.largeText ? "checked" : ""} /></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.highContrast"))}</strong><small>${escapeHtml(t("settings.highContrastCopy"))}</small></span><input type="checkbox" data-setting="highContrast" ${state.preferences.highContrast ? "checked" : ""} /></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.reducedMotion"))}</strong><small>${escapeHtml(t("settings.reducedMotionCopy"))}</small></span><input type="checkbox" data-setting="reducedMotion" ${state.preferences.reducedMotion ? "checked" : ""} /></label>
        <label class="toggle-row"><span><strong>${escapeHtml(t("settings.haptics"))}</strong><small>${escapeHtml(t("settings.hapticsCopy"))}</small></span><input type="checkbox" data-setting="haptics" ${state.preferences.haptics ? "checked" : ""} /></label>
      `)}

      ${renderSettingsGroup(t("settings.privacy"), `
        <p class="section-helper">${escapeHtml(t("privacy.localDemo"))}</p>
        ${renderPermissionExplanation(t("settings.locationPermission"), t("settings.locationPermissionCopy"), mockPermissions.location)}
        ${renderPermissionExplanation(t("settings.notificationPermission"), t("settings.notificationPermissionCopy"), mockPermissions.notifications)}
        <button class="secondary-button" type="button" data-action="reset-demo">${escapeHtml(t("settings.deleteJourney"))}</button>
        <button class="secondary-button" type="button" data-action="reset-demo">${escapeHtml(t("settings.deleteAccount"))}</button>
      `)}
    </section>
  `;
}

function renderAboutLumiSettings() {
  return renderSettingsGroup(t("settings.aboutLumi"), `
    <div class="about-lumi-brand">
      ${renderLumiMark({ size: "medium", state: "idle", alt: "Lumi" })}
      <div>
        <strong>Lumi SafeWalk</strong>
        <span>${escapeHtml(t("brand.tagline"))}</span>
        <small>${escapeHtml(t("brand.version"))}</small>
      </div>
    </div>
    <button class="text-button about-lumi-button" type="button" data-action="toggle-about-lumi">${escapeHtml(t("brand.aboutTitle"))}</button>
    ${state.showAboutLumi ? `<p class="section-helper about-lumi-copy">${escapeHtml(t("brand.aboutCopy"))}</p>` : ""}
  `);
}

function renderLanguageSettings() {
  return renderSettingsGroup(t("settings.language"), `
    <p class="section-helper">${escapeHtml(t("language.description"))}</p>
    <label class="form-field">
      ${escapeHtml(t("language.current"))}
      <select data-language aria-label="${escapeHtml(t("settings.language"))}">
        ${supportedLanguages.map(function (language) {
          return `<option value="${language.code}" ${state.language === language.code ? "selected" : ""}>${escapeHtml(language.name)}</option>`;
        }).join("")}
      </select>
    </label>
  `);
}

function renderSoundSettings() {
  const voices = getAvailableLumiVoices();

  return renderSettingsGroup(t("settings.sound"), `
    <p class="section-helper">${escapeHtml(t("settings.soundIntro"))}</p>
    <p class="section-helper">${escapeHtml(t("common.changeAnytime"))}</p>
    ${renderVoiceAvailabilityNote()}
    <label class="form-field">
      ${escapeHtml(t("settings.soundMode"))}
      <select data-sound="soundMode" aria-label="${escapeHtml(t("settings.soundMode"))}">
        <option value="silent" ${state.soundPreferences.soundMode === "silent" ? "selected" : ""}>${escapeHtml(t("settings.silent"))}</option>
        <option value="gentle" ${state.soundPreferences.soundMode === "gentle" ? "selected" : ""}>${escapeHtml(t("settings.gentle"))}</option>
        <option value="voice" ${state.soundPreferences.soundMode === "voice" ? "selected" : ""}>${escapeHtml(t("settings.voice"))}</option>
      </select>
    </label>
    <label class="toggle-row">
      <span><strong>${escapeHtml(t("settings.arrivalVoice"))}</strong><small>${escapeHtml(t("settings.arrivalVoiceCopy"))}</small></span>
      <input type="checkbox" data-sound="arrivalVoiceEnabled" ${state.soundPreferences.arrivalVoiceEnabled ? "checked" : ""} ${isSpeechAvailable() ? "" : "disabled"} />
    </label>
    <label class="toggle-row">
      <span><strong>${escapeHtml(t("settings.reduceAudio"))}</strong><small>${escapeHtml(t("settings.reduceAudioCopy"))}</small></span>
      <input type="checkbox" data-sound="reduceAudioSurprises" ${state.soundPreferences.reduceAudioSurprises ? "checked" : ""} />
    </label>
    <label class="form-field">
      ${escapeHtml(t("settings.voiceSelect"))}
      <select data-sound="preferredVoiceName" aria-label="${escapeHtml(t("settings.voiceSelect"))}" ${isSpeechAvailable() ? "" : "disabled"}>
        <option value="">${escapeHtml(t("settings.systemDefault"))}</option>
        ${voices.map(function (voice) {
          return `<option value="${escapeHtml(voice.name)}" ${state.soundPreferences.preferredVoiceName === voice.name ? "selected" : ""}>${escapeHtml(voice.name)}</option>`;
        }).join("")}
      </select>
    </label>
    <p class="helper-message">${escapeHtml(t("settings.voiceMayVary"))}</p>
    <label class="form-field">
      ${escapeHtml(t("settings.speechRate"))}
      <input type="range" min="0.75" max="1.1" step="0.05" value="${escapeHtml(state.soundPreferences.speechRate)}" data-sound="speechRate" aria-label="${escapeHtml(t("settings.speechRate"))}" />
    </label>
    <label class="form-field">
      ${escapeHtml(t("settings.speechVolume"))}
      <input type="range" min="0.25" max="1" step="0.05" value="${escapeHtml(state.soundPreferences.speechVolume)}" data-sound="speechVolume" aria-label="${escapeHtml(t("settings.speechVolume"))}" />
    </label>
    <div class="small-action-row">
      <button class="secondary-button" type="button" data-action="arrival-voice-choice" data-choice="on" ${isSpeechAvailable() ? "" : "disabled"}>${escapeHtml(t("onboarding.turnOnVoice"))}</button>
      <button class="secondary-button" type="button" data-action="arrival-voice-choice" data-choice="off">${escapeHtml(t("common.notNow"))}</button>
    </div>
    ${state.isSpeaking ? `<button class="secondary-button" type="button" data-action="stop-lumi-speech">${escapeHtml(t("common.stop"))}</button>` : ""}
    <p class="helper-message" aria-live="polite">${escapeHtml(state.speechStatus)}</p>
  `);
}

function renderEmergency() {
  return `
    <section class="screen emergency-screen">
      <section class="emergency-panel">
        ${renderCompanionAvatar("medium", "emergency")}
        <p class="eyebrow">${escapeHtml(t("emergency.title"))}</p>
        <h1 data-screen-title tabindex="-1">${escapeHtml(t("emergency.choose"))}</h1>
        <p class="emergency-message" aria-live="assertive">${escapeHtml(state.emergencyMessage)}</p>
        <p class="demo-banner">${escapeHtml(t("emergency.prototypeWarning"))} ${escapeHtml(t("emergency.callLocalNumber"))} ${escapeHtml(t("emergency.noRealAction"))}</p>

        ${state.pendingEmergencyAction ? renderEmergencyConfirmation() : renderEmergencyActions()}

        <button class="secondary-button" type="button" data-action="close-emergency">${escapeHtml(t("common.cancel"))}</button>
      </section>
    </section>
  `;
}

function renderEmergencyActions() {
  return `
    <div class="emergency-actions">
      <button type="button" data-action="emergency-action" data-type="call">${escapeHtml(t("emergency.call"))}</button>
      <button type="button" data-action="emergency-action" data-type="trusted-contact">${escapeHtml(t("emergency.trustedContact"))}</button>
      <button type="button" data-action="emergency-action" data-type="location">${escapeHtml(t("emergency.location"))}</button>
      <button type="button" data-action="emergency-action" data-type="alarm">${escapeHtml(t("emergency.alarm"))}</button>
      <button type="button" data-action="emergency-action" data-type="silent">${escapeHtml(t("emergency.silent"))}</button>
    </div>
  `;
}

function renderEmergencyConfirmation() {
  const label = getEmergencyLabel(state.pendingEmergencyAction);
  return `
    <section class="confirmation-card">
      <h2>${escapeHtml(t("emergency.actionNow", { label }))}</h2>
      <p>${escapeHtml(t("emergency.confirmCopy"))}</p>
      <div class="small-action-row">
        <button class="danger-button" type="button" data-action="confirm-emergency">${escapeHtml(t("common.confirm"))}</button>
        <button class="secondary-button" type="button" data-action="cancel-emergency">${escapeHtml(t("common.cancel"))}</button>
      </div>
    </section>
  `;
}

function renderPersistentSafety() {
  if (state.view === "emergency" || !state.onboardingComplete) {
    return "";
  }

  if (["home", "homeSetup", "destinationPicker", "arrived", "uneasy"].includes(state.view)) {
    return "";
  }

  return `
    <div class="persistent-safety">
      <span>${escapeHtml(state.safetyStatus)}</span>
      <button type="button" data-action="open-emergency">${escapeHtml(t("common.help"))}</button>
    </div>
  `;
}

function renderBottomNav() {
  if (state.view === "emergency" || state.view === "arrived" || !state.onboardingComplete) {
    return "";
  }

  const items = [
    ["home", t("common.home"), "⌂"],
    ["journey", t("common.journey"), "→"],
    ["lumi", t("common.lumi"), "•"],
    ["contacts", t("common.contacts"), "☎"],
    ["settings", t("common.settings"), "⚙"],
  ];

  return `
    <nav class="bottom-nav" aria-label="${escapeHtml(t("common.journey"))}">
      ${items.map(function (item) {
        const isActive = state.view === item[0] || (item[0] === "journey" && state.view === "journeyActive");
        return `
          <button class="${isActive ? "active" : ""}" type="button" data-action="nav" data-view="${item[0]}" aria-current="${isActive ? "page" : "false"}">
            <span>${item[2]}</span>
            ${item[1]}
          </button>
        `;
      }).join("")}
    </nav>
  `;
}

function renderLumiMark(options = {}) {
  const size = options.size || "medium";
  const markState = options.state || getAvatarState();
  const alt = options.alt === undefined ? "" : options.alt;
  const label = alt ? `alt="${escapeHtml(alt)}"` : `alt="" aria-hidden="true"`;

  return `
    <div class="companion-avatar ${size} avatar-${markState}">
      <img src="${LUMI_MARK_SRC}" ${label} loading="eager" decoding="async" />
    </div>
  `;
}

function renderCompanionAvatar(size, avatarState = getAvatarState()) {
  return renderLumiMark({ size, state: avatarState });
}

function renderPresenceIndicator(label) {
  return `<span class="presence-indicator"><i></i>${escapeHtml(label)}</span>`;
}

function renderEmotionalStateSelector() {
  const options = [
    ["calm", t("emotion.calm")],
    ["nervous", t("emotion.nervous")],
    ["uneasy", t("emotion.uneasy")],
    ["urgent", t("emotion.urgent")],
  ];

  return `
    <section class="emotion-card">
      <p class="field-title">${escapeHtml(t("emotion.question"))}</p>
      <div class="emotion-options">
        ${options.map(function (option) {
          return `<button class="${state.emotionalState === option[0] ? "selected" : ""}" type="button" data-action="set-emotion" data-emotion="${option[0]}">${escapeHtml(option[1])}</button>`;
        }).join("")}
      </div>
    </section>
  `;
}

function renderQuickAction(action, title, copy, value) {
  const data = action === "nav"
    ? `data-action="nav" data-view="${value}"`
    : action === "stay-with-me"
      ? `data-action="stay-with-me" data-mode="${value}"`
      : action === "quick-safety"
        ? `data-action="quick-safety" data-type="${value}"`
        : `data-action="${action}"`;

  return `
    <button class="quick-action-card" type="button" ${data}>
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(copy)}</span>
    </button>
  `;
}

function renderBreathingVisual() {
  return `
    <div class="breathing-visual" aria-hidden="true">
      <span><img src="${LUMI_MARK_SRC}" alt="" aria-hidden="true" /></span>
    </div>
  `;
}

function renderPermissionExplanation(title, copy, status) {
  return `
    <div class="permission-card">
      <div>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(copy)}</p>
      </div>
      <span>${escapeHtml(formatPermissionStatus(status))}</span>
    </div>
  `;
}

function renderEmptyState(title, copy) {
  return `
    <section class="empty-state">
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(copy)}</p>
    </section>
  `;
}

function renderSettingsGroup(title, content) {
  return `
    <section class="card settings-group">
      <h2>${escapeHtml(title)}</h2>
      ${content}
    </section>
  `;
}

function renderDraftOption(key) {
  return function (option) {
    const value = typeof option === "string" ? option : option.value;
    const label = typeof option === "string" ? option : option.label;
    return `<option value="${escapeHtml(value)}" ${state.journeyDraft[key] === value ? "selected" : ""}>${escapeHtml(label)}</option>`;
  };
}

function renderSegment(key, attr) {
  return function (value) {
    return renderSegmentButton(key, value, value, attr);
  };
}

function renderSegmentButton(key, value, label, attr) {
  const selected = state.journeyDraft[key] === value;
  return `<button class="${selected ? "selected" : ""}" type="button" ${attr}="${key}" value="${escapeHtml(value)}" onclick="this.dispatchEvent(new Event('input', { bubbles: true }))">${escapeHtml(label)}</button>`;
}

function renderFeedbackChip(label) {
  return `<button class="feedback-chip" type="button" data-action="save-feedback" data-feedback="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
}

function renderChatMessage(message) {
  const text = message.key ? t(message.key, message.variables || {}) : message.text;
  return `
    <div class="chat-message ${message.from === "user" ? "user" : "lumi"}">
      <p>${escapeHtml(text)}</p>
    </div>
  `;
}

function renderJourneyMiniCard() {
  return `
    <div class="journey-mini-card">
      <strong>${escapeHtml(formatDestinationName(state.activeJourney.destination))}</strong>
      <span>${escapeHtml(t("journey.remaining", { time: formatDuration(Math.max(state.activeJourney.endTime - Date.now(), 0)) }))}</span>
    </div>
  `;
}

function renderTesterTools() {
  return `
    <details class="tester-tools">
      <summary>${escapeHtml(t("tester.title"))}</summary>
      <button class="text-button" type="button" data-action="export-feedback">${escapeHtml(t("tester.copy"))}</button>
      <button class="text-button danger-text-button" type="button" data-action="reset-demo">${escapeHtml(t("tester.reset"))}</button>
      <p class="helper-message" aria-live="polite">${escapeHtml(state.testerMessage)}</p>
    </details>
  `;
}

function startQuickJourney(destination, minutes) {
  state.journeyDraft.destination = destination;
  state.journeyDraft.minutes = String(minutes || 18);
  state.journeyDraft.transportMode = "Walking";
  state.journeyDraft.companionStyle = "Quiet company";
  state.journeyDraft.checkInFrequency = state.preferences.checkInFrequency || "10";
  state.journeyDraft.shareUpdates = false;
  startJourney();
}

function handleDestinationChoice(destination) {
  if (destination === "Home" && !state.homeDestination) {
    setView("homeSetup");
    return;
  }

  startQuickJourney(destination, destination === "Home" ? 18 : 20);
}

function saveHomeDestination(value) {
  const destination = String(value || "").trim();

  if (!destination) {
    state.destinationMessage = t("home.addHome");
    render();
    return;
  }

  state.homeDestination = destination;
  safeSetStorage(STORAGE_KEYS.homeDestination, destination);
  startQuickJourney("Home", 18);
}

function startJourney() {
  if (!canStartJourney()) {
    return;
  }

  stopLumiSpeech("");

  const now = Date.now();
  const durationMs = Number(state.journeyDraft.minutes) * 60 * 1000;
  const primary = getPrimaryContact();

  state.activeJourney = {
    id: createId(),
    destination: state.journeyDraft.destination.trim(),
    transportMode: state.journeyDraft.transportMode,
    companionStyle: state.journeyDraft.companionStyle,
    checkInFrequency: state.journeyDraft.checkInFrequency,
    shareUpdates: Boolean(state.journeyDraft.shareUpdates),
    contactId: state.journeyDraft.contactId || (primary ? primary.id : ""),
    startTime: now,
    endTime: now + durationMs,
    status: "active",
    missedPromptStep: 0,
    lastCheckInAt: now,
  };

  state.journeyMessage = state.activeJourney.destination === "Home"
    ? t("journey.startHome", { name: getUserName() })
    : t("journey.startOther");
  state.safetyStatus = t("journey.activeDemo");
  saveActiveJourney();
  vibrateBriefly();
  setView("journeyActive");
  startJourneyTicker();
}

function endJourney(status) {
  clearInterval(journeyTimerId);
  clearInterval(checkInTimerId);
  state.activeJourney = null;
  state.safetyStatus = t("common.prototypeMode");
  safeRemoveStorage(STORAGE_KEYS.activeJourney);
  state.journeyMessage = status === "cancelled" ? t("journey.ended") : "";
  setView("home");
}

function confirmArrival() {
  clearInterval(journeyTimerId);
  clearInterval(checkInTimerId);
  const completedJourneyId = state.activeJourney?.id || createId();
  state.completedDestination = state.activeJourney?.destination || state.completedDestination;
  state.completedJourneyId = completedJourneyId;
  state.activeJourney = null;
  state.emotionalState = "calm";
  state.safetyStatus = t("common.noAlertSent");
  safeRemoveStorage(STORAGE_KEYS.activeJourney);
  setView("arrived");
  speakArrivalWelcome(completedJourneyId, false);
}

function handleCheckInResponse(response) {
  if (!state.activeJourney) {
    return;
  }

  if (response === "ok" || response === "cancel") {
    state.activeJourney.status = "active";
    state.activeJourney.missedPromptStep = 0;
    state.activeJourney.lastCheckInAt = Date.now();
    state.journeyMessage = t("journey.thankYou");
    saveActiveJourney();
    render();
    return;
  }

  if (response === "stay") {
    setView("stay");
  }
}

function startJourneyTicker() {
  clearInterval(journeyTimerId);
  clearInterval(checkInTimerId);

  if (!state.activeJourney) {
    return;
  }

  updateJourneyStatus();
  journeyTimerId = setInterval(updateJourneyStatus, 1000);
  checkInTimerId = setInterval(updateCheckInStatus, 5000);
}

function updateJourneyStatus() {
  if (!state.activeJourney) {
    clearInterval(journeyTimerId);
    return;
  }

  if (Date.now() >= state.activeJourney.endTime && state.activeJourney.status === "active") {
    state.activeJourney.status = "missed-check-in";
    state.activeJourney.missedPromptStep = 1;
    state.journeyMessage = t("journey.arrivalPassed");
    saveActiveJourney();
    render();
    return;
  }

  const timerFields = app.querySelectorAll("[data-live-time]");
  timerFields.forEach(function (field) {
    field.textContent = formatDuration(Math.max(state.activeJourney.endTime - Date.now(), 0));
  });

  const elapsedFields = app.querySelectorAll("[data-live-elapsed]");
  elapsedFields.forEach(function (field) {
    field.textContent = formatDuration(Math.max(Date.now() - state.activeJourney.startTime, 0));
  });
}

function updateCheckInStatus() {
  if (!state.activeJourney || state.activeJourney.status !== "active") {
    return;
  }

  const intervalMinutes = getCheckInMinutes(state.activeJourney.checkInFrequency);

  if (!intervalMinutes) {
    return;
  }

  if (Date.now() - state.activeJourney.lastCheckInAt >= intervalMinutes * 60 * 1000) {
    state.activeJourney.status = "missed-check-in";
    state.activeJourney.missedPromptStep = 1;
    state.journeyMessage = t("journey.checkingIn");
    saveActiveJourney();
    render();
  }
}

function handleQuickSafety(type) {
  const messages = {
    "share-location": t("emergency.demoResult", { label: t("emergency.location") }),
    "contact-someone": t("emergency.demoResult", { label: t("emergency.trustedContact") }),
    "notify-contact": t("emergency.demoResult", { label: t("journey.notifyContact") }),
  };

  state.safetyStatus = messages[type] || t("journey.supportOptions");

  if (type === "contact-someone" || type === "notify-contact") {
    setView("contacts");
    return;
  }

  render();
}

function prepareEmergencyAction(type) {
  state.pendingEmergencyAction = type;
  state.emergencyMessage = getEmergencyPreparedMessage(type);

  if (state.preferences.instantEmergencyActions) {
    executeEmergencyAction();
    return;
  }

  render();
}

function executeEmergencyAction() {
  if (!state.pendingEmergencyAction) {
    return;
  }

  const result = safetyActionAdapter(state.pendingEmergencyAction);
  state.emergencyMessage = result.message;
  state.safetyStatus = result.message;
  state.pendingEmergencyAction = null;
  vibrateBriefly();
  render();
}

// Adapter boundary for future native calling, SMS, live location, alarm audio, and backend alert integrations.
function safetyActionAdapter(type) {
  const actionLabel = getEmergencyLabel(type);
  return {
    id: createId(),
    type,
    status: "demo-only",
    createdAt: Date.now(),
    message: t("emergency.demoResult", { label: actionLabel }),
  };
}

function saveContactFromForm(formData) {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const id = String(formData.get("id") || "").trim() || createId();

  if (!name || !isValidPhone(phone)) {
    state.contactMessage = t("contacts.invalid");
    render();
    return;
  }

  const existing = findContact(id);
  const contact = {
    id,
    name,
    phone,
    isPrimary: existing ? existing.isPrimary : state.contacts.length === 0,
    alerts: {
      journeyUpdates: formData.get("journeyUpdates") === "on",
      missedCheckIns: formData.get("missedCheckIns") === "on",
      emergencyAlerts: formData.get("emergencyAlerts") === "on",
    },
  };

  state.contacts = existing
    ? state.contacts.map(function (item) { return item.id === id ? contact : item; })
    : state.contacts.concat(contact);

  state.showContactForm = false;
  state.contactMessage = t("contacts.saved", { name: contact.name });
  saveContacts();
  render();
}

function fillContactForm(contact) {
  const form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  form.elements.id.value = contact.id;
  form.elements.name.value = contact.name;
  form.elements.phone.value = contact.phone;
  form.elements.journeyUpdates.checked = contact.alerts.journeyUpdates;
  form.elements.missedCheckIns.checked = contact.alerts.missedCheckIns;
  form.elements.emergencyAlerts.checked = contact.alerts.emergencyAlerts;
}

function removeContact(id) {
  state.contacts = state.contacts.filter(function (contact) {
    return contact.id !== id;
  });

  if (state.contacts.length && !state.contacts.some(function (contact) { return contact.isPrimary; })) {
    state.contacts[0].isPrimary = true;
  }

  state.contactMessage = t("contacts.removed");
  saveContacts();
  render();
}

function setPrimaryContact(id) {
  state.contacts = state.contacts.map(function (contact) {
    return { ...contact, isPrimary: contact.id === id };
  });
  state.contactMessage = t("contacts.primaryUpdated");
  saveContacts();
  render();
}

function addChatReply(reply) {
  const selected = getChatReplies().find(function (item) { return item.id === reply; });
  state.chatMessages.push(selected ? { from: "user", key: selected.key } : { from: "user", text: reply });

  if (reply === "nervous") {
    state.chatMessages.push({ from: "lumi", key: "chat.nervousResponse" });
    state.emotionalState = "nervous";
  } else if (reply === "friend") {
    state.chatMessages.push({ from: "lumi", key: "chat.friendResponse" });
  } else if (reply === "safe") {
    state.chatMessages.push({ from: "lumi", key: "chat.safeResponse" });
  } else if (reply === "longer" && state.activeJourney) {
    state.chatMessages.push({ from: "lumi", key: "chat.longerResponse", variables: { time: formatDuration(Math.max(state.activeJourney.endTime - Date.now(), 0)) } });
  } else {
    state.chatMessages.push({ from: "lumi", key: "chat.defaultResponse" });
  }

  render();
}

function saveFeedback(feedback) {
  let savedFeedback = [];

  try {
    savedFeedback = JSON.parse(safeGetStorage(STORAGE_KEYS.feedback) || "[]");
  } catch (error) {
    savedFeedback = [];
  }

  if (!Array.isArray(savedFeedback)) {
    savedFeedback = [];
  }

  savedFeedback.push({ feedback, createdAt: Date.now() });
  safeSetStorage(STORAGE_KEYS.feedback, JSON.stringify(savedFeedback));
  state.feedbackMessage = t("tester.feedbackThanks");
  render();
}

function exportFeedback() {
  const feedbackData = safeGetStorage(STORAGE_KEYS.feedback) || "[]";
  const output = formatFeedbackForExport(feedbackData);

  if (navigator.clipboard) {
    navigator.clipboard.writeText(output).then(function () {
      state.testerMessage = t("tester.copied");
      render();
    }).catch(function () {
      state.testerMessage = output;
      render();
    });
    return;
  }

  state.testerMessage = output;
  render();
}

function resetDemoData() {
  const selectedLanguage = state.language;

  stopLumiSpeech("");
  clearInterval(journeyTimerId);
  clearInterval(checkInTimerId);
  Object.values(STORAGE_KEYS).forEach(function (key) {
    if (key !== STORAGE_KEYS.language) {
      safeRemoveStorage(key);
    }
  });

  state.view = "home";
  state.previousView = "home";
  state.language = selectedLanguage;
  state.userProfile = { ...defaultUserProfile };
  state.companionProfile = { ...defaultCompanionProfile };
  state.preferences = { ...defaultPreferences };
  state.soundPreferences = { ...defaultSoundPreferences };
  state.contacts = [];
  state.activeJourney = null;
  state.completedJourneyId = "";
  state.completedDestination = "";
  state.recentDestination = "";
  state.homeDestination = "";
  state.emotionalState = "calm";
  state.onboardingComplete = false;
  state.onboardingStep = 1;
  resetJourneyDraft();
  state.contactMessage = "";
  state.destinationMessage = "";
  state.safetyStatus = t("common.prototypeMode");
  state.emergencyMessage = t("emergency.choose");
  state.speechStatus = "";
  state.isSpeaking = false;
  state.pendingEmergencyAction = null;
  state.feedbackMessage = "";
  state.testerMessage = t("tester.cleared");
  state.showContactForm = false;
  state.showAboutLumi = false;
  saveLanguage();
  applyPreferenceClasses();
  render();
}

function loadState() {
  state.language = loadLanguage();
  state.safetyStatus = t("common.prototypeMode");
  state.emergencyMessage = t("emergency.choose");
  state.userProfile = loadObject(STORAGE_KEYS.userProfile, defaultUserProfile);
  state.companionProfile = loadObject(STORAGE_KEYS.companionProfile, defaultCompanionProfile);
  state.preferences = loadObject(STORAGE_KEYS.preferences, defaultPreferences);
  state.soundPreferences = getSoundPreferences();
  state.contacts = loadArray(STORAGE_KEYS.contacts).filter(isValidContact);
  state.recentDestination = loadString(STORAGE_KEYS.recentDestination, "");
  state.homeDestination = loadString(STORAGE_KEYS.homeDestination, "");
  state.onboardingComplete = safeGetStorage(STORAGE_KEYS.onboarding) === "true";

  const savedJourney = loadObject(STORAGE_KEYS.activeJourney, null);
  if (isValidJourney(savedJourney)) {
    state.activeJourney = savedJourney;
    state.view = "journeyActive";
    state.safetyStatus = t("journey.activeDemo");

    if (Date.now() >= savedJourney.endTime) {
      state.activeJourney.status = "missed-check-in";
      state.activeJourney.missedPromptStep = Math.max(state.activeJourney.missedPromptStep, 1);
    }
  }
}

function loadObject(key, fallback) {
  try {
    const saved = safeGetStorage(key);
    return saved ? { ...fallback, ...JSON.parse(saved) } : { ...fallback };
  } catch (error) {
    safeRemoveStorage(key);
    return fallback ? { ...fallback } : null;
  }
}

function loadArray(key) {
  try {
    const saved = JSON.parse(safeGetStorage(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    safeRemoveStorage(key);
    return [];
  }
}

function loadString(key, fallback) {
  try {
    const saved = safeGetStorage(key);
    return typeof saved === "string" ? saved : fallback;
  } catch (error) {
    safeRemoveStorage(key);
    return fallback;
  }
}

function loadBoolean(key, fallback) {
  try {
    const saved = safeGetStorage(key);

    if (saved === "true") {
      return true;
    }

    if (saved === "false") {
      return false;
    }

    return fallback;
  } catch (error) {
    safeRemoveStorage(key);
    return fallback;
  }
}

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    state.testerMessage = t("tester.cannotSave");
  }
}

function safeRemoveStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    state.testerMessage = t("tester.cannotClear");
  }
}

function saveUserProfile() {
  safeSetStorage(STORAGE_KEYS.userProfile, JSON.stringify(state.userProfile));
}

function saveCompanionProfile() {
  safeSetStorage(STORAGE_KEYS.companionProfile, JSON.stringify(state.companionProfile));
}

function saveContacts() {
  safeSetStorage(STORAGE_KEYS.contacts, JSON.stringify(state.contacts));
}

function savePreferences() {
  safeSetStorage(STORAGE_KEYS.preferences, JSON.stringify(state.preferences));
}

function getSoundPreferences() {
  const saved = loadObject(STORAGE_KEYS.soundPreferences, defaultSoundPreferences);
  const savedArrivalVoiceEnabled = loadBoolean(STORAGE_KEYS.arrivalVoiceEnabled, Boolean(saved.arrivalVoiceEnabled));
  const safeMode = ["silent", "gentle", "voice"].includes(saved.soundMode)
    ? saved.soundMode
    : defaultSoundPreferences.soundMode;

  return {
    soundMode: safeMode,
    arrivalVoiceEnabled: Boolean(savedArrivalVoiceEnabled),
    preferredVoiceName: typeof saved.preferredVoiceName === "string" ? saved.preferredVoiceName : "",
    speechRate: clampNumber(saved.speechRate, 0.75, 1.1, defaultSoundPreferences.speechRate),
    speechVolume: clampNumber(saved.speechVolume, 0.25, 1, defaultSoundPreferences.speechVolume),
    reduceAudioSurprises: safeMode === "silent" ? true : Boolean(saved.reduceAudioSurprises),
  };
}

function saveSoundPreferences() {
  safeSetStorage(STORAGE_KEYS.soundPreferences, JSON.stringify(state.soundPreferences));
  safeSetStorage(STORAGE_KEYS.arrivalVoiceEnabled, String(Boolean(state.soundPreferences.arrivalVoiceEnabled)));
}

function updateSoundPreference(field) {
  const key = field.dataset.sound;
  const value = field.type === "checkbox" ? field.checked : field.value;

  if (key === "speechRate" || key === "speechVolume") {
    state.soundPreferences[key] = Number(value);
  } else {
    state.soundPreferences[key] = value;
  }

  if (key === "arrivalVoiceEnabled") {
    state.soundPreferences.arrivalVoiceEnabled = Boolean(value);
    if (state.soundPreferences.arrivalVoiceEnabled && state.soundPreferences.soundMode !== "voice") {
      state.soundPreferences.soundMode = "voice";
    }

    if (!state.soundPreferences.arrivalVoiceEnabled) {
      stopLumiSpeech(t("arrival.welcomePaused"));
    }
  }

  if (key === "soundMode" && value === "silent") {
    state.soundPreferences.arrivalVoiceEnabled = false;
    state.soundPreferences.reduceAudioSurprises = true;
    stopLumiSpeech(t("settings.silent"));
  }

  if (key === "soundMode" && value === "gentle") {
    state.soundPreferences.arrivalVoiceEnabled = false;
    stopLumiSpeech(t("arrival.welcomePaused"));
  }

  saveSoundPreferences();
  render();
}

function initVoiceLoading() {
  if (!isSpeechAvailable()) {
    return;
  }

  state.availableVoices = window.speechSynthesis.getVoices();

  window.speechSynthesis.onvoiceschanged = function () {
    state.availableVoices = window.speechSynthesis.getVoices();
    if (state.view === "settings" || state.view === "arrived") {
      render();
    }
  };
}

function isSpeechAvailable() {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function isWebAudioAvailable() {
  return typeof window !== "undefined" && Boolean(window.AudioContext || window.webkitAudioContext);
}

function renderVoiceAvailabilityNote() {
  if (isSpeechAvailable()) {
    return "";
  }

  return `<p class="helper-message">${escapeHtml(t("arrival.voiceUnavailable"))}</p>`;
}

function getAvailableLumiVoices() {
  if (!isSpeechAvailable()) {
    return [];
  }

  const voices = state.availableVoices.length ? state.availableVoices : window.speechSynthesis.getVoices();
  const matching = voices.filter(matchesCurrentLanguageVoice);
  const usableVoices = matching.length ? matching : voices;

  return usableVoices
    .sort(function (a, b) {
      return Number(b.localService) - Number(a.localService) || a.name.localeCompare(b.name);
    })
    .slice(0, 5);
}

function choosePreferredVoice() {
  if (!isSpeechAvailable()) {
    return null;
  }

  const voices = state.availableVoices.length ? state.availableVoices : window.speechSynthesis.getVoices();
  const preferred = voices.find(function (voice) {
    return voice.name === state.soundPreferences.preferredVoiceName && matchesCurrentLanguageVoice(voice);
  });

  if (preferred) {
    return preferred;
  }

  return voices.find(function (voice) {
    return matchesCurrentLanguageVoice(voice) && voice.localService;
  }) || voices.find(matchesCurrentLanguageVoice) || null;
}

function buildArrivalMessage() {
  const name = getUserName();
  return t("arrival.fullWelcome", { name });
}

function speakPreviewWelcome() {
  speakText(t("arrival.previewWelcome", { companion: state.companionProfile.name }), true);
}

function speakArrivalWelcome(journeyId, isReplay) {
  clearTimeout(arrivalSpeechDelayId);

  if (!isReplay && !shouldAutoPlayArrivalWelcome(journeyId)) {
    return;
  }

  if (document.hidden) {
    state.speechStatus = t("arrival.welcomeReady");
    render();
    return;
  }

  const message = buildArrivalMessage();
  const shouldPlayVoice = state.soundPreferences.soundMode === "voice" && state.soundPreferences.arrivalVoiceEnabled && isSpeechAvailable();
  const shouldPlayChime = state.soundPreferences.soundMode === "gentle" || state.soundPreferences.soundMode === "voice";

  if (state.soundPreferences.soundMode === "silent") {
    state.speechStatus = "";
    return;
  }

  if (shouldPlayChime) {
    playArrivalChime();
  }

  if (!shouldPlayVoice) {
    if (!isReplay) {
      markArrivalWelcomePlayed(journeyId);
    }
    state.speechStatus = state.soundPreferences.soundMode === "gentle" ? t("arrival.chimePlayed") : "";
    render();
    return;
  }

  arrivalSpeechDelayId = setTimeout(function () {
    if (document.hidden || state.view === "emergency" || state.view === "uneasy") {
      return;
    }

    speakText(message, true, function () {
      if (!isReplay) {
        markArrivalWelcomePlayed(journeyId);
      }
    });
  }, shouldPlayChime ? 520 : 0);
}

function speakText(text, allowVoice, onStart) {
  if (!allowVoice || !isSpeechAvailable()) {
    state.speechStatus = isSpeechAvailable() ? "" : t("arrival.voiceUnavailable");
    render();
    return;
  }

  stopLumiSpeech("");

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = choosePreferredVoice();

  if (voice) {
    utterance.voice = voice;
  }

  utterance.lang = getSpeechLanguage();

  utterance.rate = state.soundPreferences.speechRate;
  utterance.pitch = 1;
  utterance.volume = state.soundPreferences.speechVolume;

  utterance.onstart = function () {
    state.isSpeaking = true;
    state.speechStatus = t("arrival.welcoming");
    if (onStart) {
      onStart();
    }
    render();
  };

  utterance.onend = function () {
    state.isSpeaking = false;
    state.speechStatus = t("arrival.welcomeComplete");
    render();
  };

  utterance.onerror = function () {
    state.isSpeaking = false;
    state.speechStatus = t("arrival.voiceFailed");
    render();
  };

  window.speechSynthesis.speak(utterance);
}

function stopLumiSpeech(status) {
  clearTimeout(arrivalSpeechDelayId);

  if (isSpeechAvailable()) {
    window.speechSynthesis.cancel();
  }

  state.isSpeaking = false;
  state.speechStatus = status;
}

function playArrivalChime() {
  if (!isWebAudioAvailable()) {
    return;
  }

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioContext = audioContext || new AudioContextClass();

    const now = audioContext.currentTime;
    const gain = audioContext.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    gain.connect(audioContext.destination);

    [392, 523.25].forEach(function (frequency, index) {
      const oscillator = audioContext.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.08);
      oscillator.connect(gain);
      oscillator.start(now + index * 0.08);
      oscillator.stop(now + 0.95);
    });
  } catch (error) {
    // Web Audio can be blocked by browser policy; the visible arrival message remains available.
  }
}

function shouldAutoPlayArrivalWelcome(journeyId) {
  return Boolean(
    journeyId &&
      isSpeechAvailable() &&
      state.soundPreferences.soundMode === "voice" &&
      state.soundPreferences.arrivalVoiceEnabled &&
      !hasArrivalWelcomePlayed(journeyId)
  );
}

function canUseArrivalVoice() {
  return Boolean(
    isSpeechAvailable() &&
      state.soundPreferences.soundMode === "voice" &&
      state.soundPreferences.arrivalVoiceEnabled
  );
}

function hasArrivalWelcomePlayed(journeyId) {
  return loadArray(STORAGE_KEYS.arrivalWelcomePlayed).includes(journeyId);
}

function markArrivalWelcomePlayed(journeyId) {
  const played = loadArray(STORAGE_KEYS.arrivalWelcomePlayed)
    .filter(function (id) {
      return typeof id === "string";
    })
    .slice(-12);

  if (!played.includes(journeyId)) {
    played.push(journeyId);
    safeSetStorage(STORAGE_KEYS.arrivalWelcomePlayed, JSON.stringify(played));
  }
}

function saveActiveJourney() {
  safeSetStorage(STORAGE_KEYS.activeJourney, JSON.stringify(state.activeJourney));
}

function saveRecentDestination(destination) {
  const safeDestination = String(destination || "").trim();

  if (!safeDestination) {
    return;
  }

  state.recentDestination = safeDestination;
  safeSetStorage(STORAGE_KEYS.recentDestination, safeDestination);
}

function saveOnboarding() {
  safeSetStorage(STORAGE_KEYS.onboarding, "true");
  saveLanguage();
  saveUserProfile();
  saveCompanionProfile();
  savePreferences();
}

function applyPreferenceClasses() {
  const theme = getResolvedTheme();
  app.className = [
    "app",
    `theme-${theme}`,
    `emotion-${state.emotionalState}`,
    state.preferences.largeText ? "large-text" : "",
    state.preferences.highContrast ? "high-contrast" : "",
    state.preferences.reducedMotion ? "reduced-motion" : "",
  ].filter(Boolean).join(" ");
}

function shouldReduceMotion() {
  return Boolean(
    state.preferences.reducedMotion ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  );
}

function renderDraftOnlyState(field) {
  if (field.type === "checkbox") {
    state.journeyDraft[field.dataset.draft] = field.checked;
  }
}

function updateJourneyStartAvailability() {
  const button = app.querySelector("[data-action='start-journey']");
  const message = button?.nextElementSibling;

  if (!button) {
    return;
  }

  button.disabled = !canStartJourney();

  if (message) {
    message.textContent = canStartJourney() ? t("journey.ready") : t("journey.addDestination");
  }
}

function resetJourneyDraft() {
  state.journeyDraft = {
    destination: "",
    minutes: "20",
    transportMode: "Walking",
    contactId: getPrimaryContact()?.id || "",
    shareUpdates: false,
    companionStyle: "Gentle check-ins",
    checkInFrequency: state.preferences.checkInFrequency,
  };
}

function canStartJourney() {
  return state.journeyDraft.destination.trim().length > 0;
}

function findContact(id) {
  return state.contacts.find(function (contact) {
    return contact.id === id;
  });
}

function getPrimaryContact() {
  return state.contacts.find(function (contact) {
    return contact.isPrimary;
  }) || state.contacts[0] || null;
}

function isValidContact(contact) {
  return Boolean(contact && typeof contact.id === "string" && contact.name && isValidPhone(contact.phone));
}

function isValidJourney(journey) {
  return Boolean(
    journey &&
      typeof journey.destination === "string" &&
      Number.isFinite(journey.startTime) &&
      Number.isFinite(journey.endTime) &&
      ["active", "missed-check-in", "arrived", "cancelled"].includes(journey.status)
  );
}

function isDebugModeEnabled() {
  const search = typeof window !== "undefined" ? window.location.search : "";
  return new URLSearchParams(search).has("debug") || safeGetStorage("lumiDebugMode") === "true";
}

function isValidPhone(phone) {
  return String(phone).replace(/\D/g, "").length >= 7;
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return fallback;
  }

  return Math.min(Math.max(number, min), max);
}

function getHomeCompanionMessage() {
  if (state.emotionalState === "urgent") {
    return t("uneasy.urgentHelp");
  }

  if (state.emotionalState === "uneasy") {
    return t("uneasy.imHereWithYou");
  }

  if (state.emotionalState === "nervous") {
    return t("journey.gentleCheckIns");
  }

  return t("journey.togetherMessage");
}

function getHomeSupportMessage() {
  const messages = [
    t("home.readyMessage"),
    t("journeyMessages.4"),
    t("journey.startOther"),
    t("journey.togetherMessage"),
  ];

  const dayIndex = Math.floor(Date.now() / 86400000);
  return messages[dayIndex % messages.length];
}

function getAvatarState() {
  if (state.view === "emergency") {
    return "emergency";
  }

  if (state.view === "arrived") {
    return "success";
  }

  if (state.view === "journeyActive" || state.activeJourney) {
    return "journey";
  }

  if (state.emotionalState === "uneasy" || state.view === "uneasy") {
    return "uneasy";
  }

  return "idle";
}

function getJourneyMessage(journey) {
  if (journey.status === "missed-check-in") {
    return state.journeyMessage || t("journey.missed");
  }

  const remainingMinutes = Math.ceil(Math.max(journey.endTime - Date.now(), 0) / 60000);

  if (remainingMinutes <= 2) {
    return journey.destination === "Home" ? t("journey.almostHome") : t("journey.almostThere");
  }

  if (state.journeyMessage && Date.now() - journey.startTime < 45000) {
    return state.journeyMessage;
  }

  const messages = getJourneyMessages();
  const index = Math.floor((Date.now() - journey.startTime) / 90000) % messages.length;
  return messages[index];
}

function getJourneyProgress(journey) {
  const total = journey.endTime - journey.startTime;
  const elapsed = Date.now() - journey.startTime;
  return Math.max(5, Math.min(100, Math.round((elapsed / total) * 100)));
}

function getCheckInMinutes(value) {
  if (value === "smart") {
    return 10;
  }

  if (value === "none") {
    return 0;
  }

  return Number(value);
}

function getEmergencyLabel(type) {
  const labels = {
    call: t("emergency.call"),
    "trusted-contact": t("emergency.trustedContact"),
    location: t("emergency.location"),
    alarm: t("emergency.alarm"),
    silent: t("emergency.silent"),
  };

  return labels[type] || t("emergency.choose");
}

function getEmergencyPreparedMessage(type) {
  if (type === "silent") {
    return t("emergency.silentPrepared");
  }

  return t("emergency.prepared", { label: getEmergencyLabel(type) });
}

function formatDuration(ms) {
  const totalSeconds = Math.max(Math.ceil(ms / 1000), 0);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return `${hours}${t("time.shortHour")} ${rest}${t("time.shortMinute")}`;
  }

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatDestinationName(destination) {
  return destination === "Home" ? t("destinations.home") : destination;
}

function formatPermissionStatus(status) {
  return t(`permissions.${status}`);
}

function formatRemainingMinutes(ms) {
  const minutes = Math.max(Math.ceil(ms / 60000), 0);

  if (minutes < 1) {
    return t("journey.almostThere");
  }

  if (minutes >= 60) {
    return formatShortTime(Math.round(minutes / 60), "hour");
  }

  return formatShortTime(minutes, "minute");
}

function formatShortTime(value, unit) {
  const units = {
    minute: {
      en: "min",
      "zh-CN": "分钟",
      es: "min",
      ja: "分",
      ko: "분",
    },
    hour: {
      en: "hr",
      "zh-CN": "小时",
      es: "h",
      ja: "時間",
      ko: "시간",
    },
  };

  return `${value} ${units[unit]?.[state.language] || units[unit].en}`;
}

function formatClock(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function formatCheckInLabel(value) {
  const labels = {
    none: t("journey.noCheckIns"),
    "5": t("journey.minutes", { value: "5" }),
    "10": t("journey.minutes", { value: "10" }),
    "15": t("journey.minutes", { value: "15" }),
    smart: t("journey.smart"),
  };

  return labels[value] || value;
}

function getResolvedTheme() {
  if (state.preferences.theme === "light" || state.preferences.theme === "dark") {
    return state.preferences.theme;
  }

  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function mergeTranslations(base, overrides) {
  if (Array.isArray(overrides)) {
    return overrides.slice();
  }

  if (!overrides || typeof overrides !== "object") {
    return base;
  }

  const result = Array.isArray(base) ? base.slice() : { ...base };

  Object.keys(overrides).forEach(function (key) {
    const baseValue = base ? base[key] : undefined;
    const overrideValue = overrides[key];

    result[key] = overrideValue && typeof overrideValue === "object" && !Array.isArray(overrideValue)
      ? mergeTranslations(baseValue || {}, overrideValue)
      : overrideValue;
  });

  return result;
}

function t(key, variables = {}) {
  const value = getTranslationValue(state.language, key) ?? getTranslationValue("en", key);
  const template = typeof value === "string" ? value : key;

  return template.replace(/\{([^}]+)\}/g, function (match, variableName) {
    const replacement = variables[variableName];
    return replacement === undefined || replacement === null ? "" : String(replacement);
  });
}

function getTranslationValue(language, key) {
  return key.split(".").reduce(function (current, part) {
    return current && current[part] !== undefined ? current[part] : undefined;
  }, translations[language]);
}

function getUserName() {
  return state.userProfile.name?.trim() || t("common.friend");
}

function getJourneyMessages() {
  return translations[state.language]?.journeyMessages || translations.en.journeyMessages;
}

function getGroundingMessages() {
  return translations[state.language]?.stay?.groundingMessages || translations.en.stay.groundingMessages;
}

function getChatReplies() {
  return [
    { id: "talk", key: "chat.talk", label: t("chat.talk") },
    { id: "quiet", key: "chat.quiet", label: t("chat.quiet") },
    { id: "longer", key: "chat.longer", label: t("chat.longer") },
    { id: "nervous", key: "chat.nervous", label: t("chat.nervous") },
    { id: "friend", key: "chat.friend", label: t("chat.friend") },
    { id: "safe", key: "chat.safe", label: t("chat.safe") },
  ];
}

function getTransportOptions() {
  return [
    { value: "Walking", label: t("journey.walking") },
    { value: "Public transport", label: t("journey.publicTransport") },
    { value: "Rideshare", label: t("journey.rideshare") },
    { value: "Driving", label: t("journey.driving") },
    { value: "Other", label: t("journey.other") },
  ];
}

function getCompanionStyleOptions() {
  return [
    { value: "Quiet company", label: t("journey.quietCompany") },
    { value: "Gentle check-ins", label: t("journey.gentleCheckIns") },
    { value: "Chat with me", label: t("journey.chatWithMe") },
  ];
}

function renderDraftSegment(key) {
  return function (option) {
    return renderSegmentButton(key, option.value, option.label, "data-draft");
  };
}

function loadLanguage() {
  const saved = safeGetStorage(STORAGE_KEYS.language);
  return normalizeLanguage(saved) || detectPreferredLanguage();
}

function saveLanguage() {
  safeSetStorage(STORAGE_KEYS.language, state.language);
}

function setLanguage(language) {
  const nextLanguage = normalizeLanguage(language) || "en";

  if (state.language === nextLanguage) {
    return;
  }

  state.language = nextLanguage;
  document.documentElement.lang = state.language;
  saveLanguage();
  refreshVoiceForLanguage();
  state.safetyStatus = state.activeJourney ? t("journey.activeDemo") : t("common.prototypeMode");
  state.emergencyMessage = state.pendingEmergencyAction ? getEmergencyPreparedMessage(state.pendingEmergencyAction) : t("emergency.choose");

  if (state.activeJourney) {
    state.journeyMessage = state.activeJourney.status === "missed-check-in"
      ? t("journey.missed")
      : state.activeJourney.destination === "Home"
        ? t("journey.startHome", { name: getUserName() })
        : t("journey.startOther");
  }

  render();
}

function detectPreferredLanguage() {
  const languages = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language];

  for (const language of languages) {
    const normalized = normalizeLanguage(language);
    if (normalized) {
      return normalized;
    }
  }

  return "en";
}

function normalizeLanguage(language) {
  const value = String(language || "").toLowerCase();

  if (!value) {
    return "";
  }

  if (value.startsWith("zh-cn") || value.startsWith("zh-sg") || value.startsWith("zh-hans") || value === "zh") {
    return "zh-CN";
  }

  if (value.startsWith("es")) {
    return "es";
  }

  if (value.startsWith("ja")) {
    return "ja";
  }

  if (value.startsWith("ko")) {
    return "ko";
  }

  if (value.startsWith("en")) {
    return "en";
  }

  return "";
}

function getSpeechLanguage() {
  return supportedLanguages.find(function (language) {
    return language.code === state.language;
  })?.speechLang || "en-AU";
}

function matchesCurrentLanguageVoice(voice) {
  const lang = String(voice.lang || "").toLowerCase();
  const prefixes = {
    en: "en",
    "zh-CN": "zh",
    es: "es",
    ja: "ja",
    ko: "ko",
  };

  return lang.startsWith(prefixes[state.language] || "en");
}

function refreshVoiceForLanguage() {
  if (!isSpeechAvailable()) {
    return;
  }

  state.availableVoices = window.speechSynthesis.getVoices();

  if (state.soundPreferences.preferredVoiceName && !choosePreferredVoice()) {
    state.soundPreferences.preferredVoiceName = "";
    saveSoundPreferences();
  }
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  const name = getUserName();

  if (hour < 5) {
    return t("home.greetingLate", { name });
  }

  if (hour < 12) {
    return t("home.greetingMorning", { name });
  }

  if (hour < 18) {
    return t("home.greetingAfternoon", { name });
  }

  return t("home.greetingEvening", { name });
}

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatFeedbackForExport(feedbackData) {
  try {
    return JSON.stringify(JSON.parse(feedbackData), null, 2);
  } catch (error) {
    return "[]";
  }
}

function vibrateBriefly() {
  if (state.preferences.haptics && typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(35);
  }
}

function focusCurrentHeading() {
  requestAnimationFrame(function () {
    const heading = app.querySelector("[data-screen-title]");

    if (heading) {
      heading.focus();
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
