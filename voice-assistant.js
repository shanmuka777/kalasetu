/**
 * KalaSetu Saathi — Siri-Style "Hey KalaSetu" Wake-Word Assistant,
 * Photo/Camera AI Craft Name & Price Advisor, and Multi-Lingual Voice Registration.
 * Supports English (India), Hindi, Telugu, Kannada, Tamil, and Malayalam.
 */

const VOICE_LANG_CONFIG = {
  en: {
    code: "en-IN",
    label: "English (India)",
    native: "English",
    wakeGreeting: "Hi, I'm KalaSetu. Tell me your product name, say change voice to another language, or snap a photo.",
    languageSwitched: "Language changed to English.",
    languageSwitchedAskProduct: "Language changed to English. Now tell me your product name and craft details.",
    askWhichLanguage: "Which language would you like? Say English, Hindi, Telugu, Kannada, Tamil, or Malayalam.",
    greeting: "Namaste! Tell me your product name and craft details, or snap a photo.",
    askPrice: "Got it. Now speak the selling price in rupees, for example 750 rupees.",
    priceConfirmed: (price) => `Price fixed at ${price} rupees. Say publish to list your product, or speak a different price.`,
    publishedMsg: (title, price) => `Published ${title} at ${price} rupees. Your Digital Craft Passport QR code is ready.`,
    sampleCraftSpeech: "Handcrafted terracotta water pitcher made from river clay, stock 12 units",
    samplePriceSpeech: "850 rupees",
    confirmWords: ["confirm", "publish", "yes", "done", "save", "ok", "okay"]
  },
  hi: {
    code: "hi-IN",
    label: "Hindi (हिन्दी)",
    native: "हिन्दी",
    wakeGreeting: "नमस्ते, मैं कलासेतु हूँ। अपने उत्पाद का नाम बताएं, भाषा बदलें बोलें, या फोटो लें।",
    languageSwitched: "आवाज़ और भाषा हिन्दी में बदल दी गई है।",
    languageSwitchedAskProduct: "आवाज़ हिन्दी में बदल दी गई है। अब कृपया अपने उत्पाद का नाम और विवरण बताएं।",
    askWhichLanguage: "आप कौन सी भाषा चुनना चाहते हैं? हिन्दी, तेलुगु, तमिल, कन्नड़, मलयालम या अंग्रेज़ी बोलें।",
    greeting: "नमस्ते! आज आप जो हस्तशिल्प बेचना चाहते हैं, उसका नाम और विवरण बताइए।",
    askPrice: "बहुत अच्छा। अब कृपया उत्पाद की कीमत रुपये में बोलें, जैसे सात सौ पचास रुपये।",
    priceConfirmed: (price) => `कीमत ${price} रुपये तय की गई है। प्रकाशित करने के लिए 'पब्लिश' या 'हाँ' बोलें, या नई कीमत बताएं।`,
    publishedMsg: (title, price) => `${title} को ${price} रुपये में प्रकाशित कर दिया गया है। आपका क्यूआर पासपोर्ट तैयार है।`,
    sampleCraftSpeech: "हाथ से बना मिट्टी का सजावटी घड़ा, 10 पीस उपलब्ध",
    samplePriceSpeech: "सात सौ पचास रुपये",
    confirmWords: ["confirm", "publish", "पब्लिश", "हाँ", "हां", "ठीक", "पक्का", "सेव"]
  },
  te: {
    code: "te-IN",
    label: "Telugu (తెలుగు)",
    native: "తెలుగు",
    wakeGreeting: "నమస్కారం, నేను కళాసేతు. మీ వస్తువు పేరు చెప్పండి, భాష మార్చండి అనండి, లేదా ఫోటో తీయండి.",
    languageSwitched: "వాయిస్ మరియు భాష తెలుగులోకి మార్చబడింది.",
    languageSwitchedAskProduct: "వాయిస్ తెలుగులోకి మార్చబడింది. ఇప్పుడు మీరు అమ్మాలనుకుంటున్న వస్తువు పేరు మరియు వివరాలు చెప్పండి.",
    askWhichLanguage: "మీరు ఏ భాషను ఎంచుకోవాలనుకుంటున్నారు? తెలుగు, హిందీ, తమిళం, కన్నడ, మలయాళం లేదా ఇంగ్లీష్ చెప్పండి.",
    greeting: "నమస్కారం! మీరు అమ్మాలనుకుంటున్న చేతివృత్తి వస్తువు పేరు మరియు వివరాలు చెప్పండి.",
    askPrice: "బాగుంది. ఇప్పుడు మీ వస్తువు ధరను రూపాయలలో చెప్పండి. ఉదాహరణకు ఏడు వందల యాభై రూపాయలు.",
    priceConfirmed: (price) => `ధర ${price} రూపాయలుగా నిర్ణయించబడింది. ప్రచురించడానికి 'పబ్లిష్' లేదా 'అవును' అని చెప్పండి, లేదా కొత్త ధర చెప్పండి.`,
    publishedMsg: (title, price) => `${title} ${price} రూపాయలకు ప్రచురించబడింది. మీ డిజిటల్ క్రాఫ్ట్ పాస్‌పోర్ట్ క్యూఆర్ కోడ్ సిద్ధంగా ఉంది.`,
    sampleCraftSpeech: "మట్టితో చేసిన చేతివృత్తి అలంకరణ కుండ, స్టాక్ 15 యూనిట్లు",
    samplePriceSpeech: "ఏడు వందల యాభై రూపాయలు",
    confirmWords: ["confirm", "publish", "పబ్లిష్", "అవును", "సరే", "ఖాయం", "ప్రచురించు"]
  },
  kn: {
    code: "kn-IN",
    label: "Kannada (ಕನ್ನಡ)",
    native: "ಕನ್ನಡ",
    wakeGreeting: "ನಮಸ್ಕಾರ, ನಾನು ಕಲಾಸೇತು. ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಹೆಸರು ಹೇಳಿ, ಭಾಷೆ ಬದಲಿಸಿ ಎನ್ನಿ, ಅಥವಾ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
    languageSwitched: "ಧ್ವನಿ ಮತ್ತು ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.",
    languageSwitchedAskProduct: "ಧ್ವನಿಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಈಗ ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಹೆಸರು ಮತ್ತು ವಿವರಗಳನ್ನು ಹೇಳಿ.",
    askWhichLanguage: "ನೀವು ಯಾವ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ? ಕನ್ನಡ, ತೆಲುಗು, ತಮಿಳು, ಹಿಂದಿ, ಮಲಯಾಳಂ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಹೇಳಿ.",
    greeting: "ನಮಸ್ಕಾರ! ನೀವು ಮಾರಾಟ ಮಾಡಲು ಬಯಸುವ ಕರಕುಶಲ ವಸ್ತುವಿನ ಹೆಸರು ಮತ್ತು ವಿವರಗಳನ್ನು ಹೇಳಿ.",
    askPrice: "ಸರಿ. ಈಗ ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಬೆಲೆಯನ್ನು ರೂಪಾಯಿಗಳಲ್ಲಿ ಹೇಳಿ, ಉದಾಹರಣೆಗೆ ಆರು ನೂರ ಐವತ್ತು ರೂಪಾಯಿ.",
    priceConfirmed: (price) => `ಬೆಲೆಯನ್ನು ${price} ರೂಪಾಯಿಗೆ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ. ಪ್ರಕಟಿಸಲು 'ಪಬ್ಲಿಷ್' ಅಥವಾ 'ಹೌದು' ಎಂದು ಹೇಳಿ.`,
    publishedMsg: (title, price) => `${title} ಅನ್ನು ${price} ರೂಪಾಯಿಗೆ ಪ್ರಕಟಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕ್ರಾಫ್ಟ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ.`,
    sampleCraftSpeech: "ಚನ್ನಪಟ್ಟಣ ಮರದ ಆಟಿಕೆಗಳ ಸೆಟ್, 20 ಯೂನಿಟ್ ಸ್ಟಾಕ್",
    samplePriceSpeech: "ಆರು ನೂರ ಐವತ್ತು ರೂಪಾಯಿ",
    confirmWords: ["confirm", "publish", "ಪಬ್ಲಿಷ್", "ಹೌದು", "ಸರಿ", "ಖಚಿತ", "ಪ್ರಕಟಿಸಿ"]
  },
  ta: {
    code: "ta-IN",
    label: "Tamil (தமிழ்)",
    native: "தமிழ்",
    wakeGreeting: "வணக்கம், நான் கலாசேது. உங்கள் பொருளின் பெயரைச் சொல்லுங்கள், மொழியை மாற்றச் சொல்லுங்கள், அல்லது புகைப்படம் எடுங்கள்.",
    languageSwitched: "குரல் மற்றும் மொழி தமிழுக்கு மாற்றப்பட்டது.",
    languageSwitchedAskProduct: "குரல் தமிழுக்கு மாற்றப்பட்டது. இப்போது உங்கள் பொருளின் பெயர் மற்றும் விவரங்களைச் சொல்லுங்கள்.",
    askWhichLanguage: "நீங்கள் எந்த மொழியைத் தேர்ந்தெடுக்க விரும்புகிறீர்கள்? தமிழ், தெலுங்கு, இந்தி, கன்னடம், மலையாளம் அல்லது ஆங்கிலம் சொல்லுங்கள்.",
    greeting: "வணக்கம்! இன்று நீங்கள் விற்க விரும்பும் கைவினைப் பொருளின் பெயர் மற்றும் விவரங்களைச் சொல்லுங்கள்.",
    askPrice: "நன்று. இப்போது உங்கள் பொருளின் விலையை ரூபாயில் சொல்லுங்கள். உதாரணமாக எண்ணூறு ரூபாய்.",
    priceConfirmed: (price) => `விலை ${price} ரூபாயாக நிர்ணயிக்கப்பட்டது. வெளியிட 'பப்ளிஷ்' அல்லது 'ஆம்' என்று சொல்லுங்கள்.`,
    publishedMsg: (title, price) => `${title} ${price} ரூபாய்க்கு வெளியிடப்பட்டது. உங்கள் டிஜிட்டல் கைவினை பாஸ்போர்ட் தயாராக உள்ளது.`,
    sampleCraftSpeech: "கையால் செய்யப்பட்ட டெரகோட்டா அலங்கார குடம், 10 எண்ணிக்கை",
    samplePriceSpeech: "எண்ணூறு ரூபாய்",
    confirmWords: ["confirm", "publish", "பப்ளிஷ்", "ஆம்", "சரி", "வெளியிடு"]
  },
  ml: {
    code: "ml-IN",
    label: "Malayalam (മലയാളം)",
    native: "മലയാളം",
    wakeGreeting: "നമസ്കാരം, ഞാൻ കലാസേതു. നിങ്ങളുടെ ഉൽപ്പന്നത്തിന്റെ പേര് പറയൂ, ഭാഷ മാറ്റാൻ പറയൂ, അല്ലെങ്കിൽ ഫോട്ടോ എടുക്കൂ.",
    languageSwitched: "ശബ്ദവും ഭാഷയും മലയാളത്തിലേക്ക് മാറ്റിയിരിക്കുന്നു.",
    languageSwitchedAskProduct: "ശബ്ദം മലയാളത്തിലേക്ക് മാറ്റി. ഇനി നിങ്ങൾ വിൽക്കാൻ ആഗ്രഹിക്കുന്ന ഉൽപ്പന്നത്തിന്റെ പേരും വിവരങ്ങളും പറയൂ.",
    askWhichLanguage: "ഏത് ഭാഷയാണ് വേണ്ടത്? മലയാളം, തെലുങ്ക്, തമിഴ്, ഹിന്ദി, കന്നഡ അല്ലെങ്കിൽ ഇംഗ്ലീഷ് പറയൂ.",
    greeting: "നമസ്കാരം! നിങ്ങൾ വിൽക്കാൻ ആഗ്രഹിക്കുന്ന കരകൗശല വസ്തുവിന്റെ പേരും വിവരങ്ങളും പറയൂ.",
    askPrice: "നന്നായി. ഇനി ഉൽപ്പന്നത്തിന്റെ വില രൂപയിൽ പറയൂ. ഉദാഹരണത്തിന് ആയിരത്തി ഇരുനൂറ് രൂപ.",
    priceConfirmed: (price) => `വില ${price} രൂപയായി നിശ്ചയിച്ചു. പ്രസിദ്ധീകരിക്കാൻ 'പബ്ലിഷ്' അല്ലെങ്കിൽ 'അതെ' എന്ന് പറയുക.`,
    publishedMsg: (title, price) => `${title} ${price} രൂപയ്ക്ക് പ്രസിദ്ധീകരിച്ചു. നിങ്ങളുടെ ഡിജിటൽ ക്രാഫ്റ്റ് പാസ്‌പോർട്ട് തയ്യാറാണ്.`,
    sampleCraftSpeech: "കൈകൊണ്ട് നെയ്ത മുള കൂട, 12 എണ്ണം സ്റ്റോക്ക്",
    samplePriceSpeech: "ആയിരത്തി ഇരുനൂറ് രൂപ",
    confirmWords: ["confirm", "publish", "പബ്ലിഷ്", "അതെ", "ശരി", "പ്രസിദ്ധീകരിക്കുക"]
  }
};

const MULTILINGUAL_CATEGORY_RULES = [
  {
    category: "Pottery",
    defaultTitle: "Handcrafted Earthen Terracotta Pot",
    defaultMaterials: "Natural riverbed clay & mineral glaze",
    keywords: ["pot", "pottery", "clay", "terracotta", "vase", "cup", "pitcher", "lamp", "diya", "ceramic", "stoneware", "मिट्टी", "घड़ा", "दीया", "కుండ", "మట్టి", "దీపం", "ಮಡಿಕೆ", "ಮಣ್ಣು", "குடம்", "மண்", "மண்பாண்டம்", "കലം", "മണ്ണ്"]
  },
  {
    category: "Handloom",
    defaultTitle: "Handwoven Heritage Stole",
    defaultMaterials: "Handspun cotton & natural plant dyes",
    keywords: ["saree", "stole", "dupatta", "shawl", "silk", "cotton", "handloom", "fabric", "weave", "cushion", "throw", "cloth", "textile", "साड़ी", "दुपट्टा", "हथकरघा", "चदर", "చీర", "దుపట్టా", "చేనేత", "ಸೀರೆ", "ಕೈಮಗ್ಗ", "புடவை", "கைத்தறி", "സാരി", "കൈത്തറി"]
  },
  {
    category: "Bamboo",
    defaultTitle: "Handwoven Cane & Bamboo Basket",
    defaultMaterials: "Seasoned Assam bamboo & natural cane",
    keywords: ["bamboo", "cane", "basket", "tray", "shade", "wicker", "बांस", "टोकरी", "వెదురు", "బుట్ట", "ಬಿದಿರು", "ಬುಟ್ಟಿ", "மூங்கில்", "கூடை", "മുള", "കൂട"]
  },
  {
    category: "Wooden crafts",
    defaultTitle: "Hand-Carved Artisan Woodcraft",
    defaultMaterials: "Seasoned teak / ivory wood & natural vegetable lacquer",
    keywords: ["wood", "wooden", "carved", "toy", "channapatna", "walnut", "sheesham", "box", "लकड़ी", "खिलौना", "చెక్క", "బొమ్మ", "ಮರದ", "ಆಟಿಕೆ", "ಚನ್ನಪಟ್ಟಣ", "மரம்", "பொம்மை", "മരം", "കളിപ്പാട്ടം"]
  },
  {
    category: "Jewellery",
    defaultTitle: "Artisan Handcrafted Heritage Jewellery",
    defaultMaterials: "Hand-cast Dhokra brass / 92.5 sterling silver",
    keywords: ["jewellery", "jewelry", "earring", "necklace", "bangle", "cuff", "pendant", "silver", "brass", "dhokra", "गहने", "झुमका", "हार", "నగలు", "చెవిపోగులు", "ಆಭರಣ", "ನகை", "ஆபரணம்", "ആഭരണം"]
  },
  {
    category: "Traditional art",
    defaultTitle: "Traditional Hand-Painted Folk Artwork",
    defaultMaterials: "Handmade paper & natural mineral pigments",
    keywords: ["painting", "art", "madhubani", "pattachitra", "canvas", "wall", "folk", "frame", "पेंटिंग", "मधुबनी", "చిత్రం", "కళ", "ಚಿತ್ರಕಲೆ", "ஓவியம்", "ചിത്രകല"]
  }
];

let voiceState = {
  lang: "en",
  step: 1, // 1: Describe/Snap Craft, 2: Fix Price by Voice, 3: Review & Publish, 4: Passport Generated
  isListening: false,
  isSiriCommandListening: false,
  recognition: null,
  siriCommandRecognition: null,
  wakeEnabled: true,
  wakeStatus: "starting", // 'listening' | 'needs_gesture' | 'paused' | 'unsupported'
  wakeRecognition: null,
  wakeDebounceTimer: null,
  lastWakeAt: 0,
  cameraStream: null,
  lastPhotoSuggestion: null,
  draft: {
    title: "",
    category: "Pottery",
    price: 0,
    stock: 10,
    materials: "",
    desc: "",
    artisan: "Meera Devi",
    state: "Rajasthan",
    img: null
  },
  lastPublishedProduct: null
};

function speakVoiceFeedback(text, langKey, onDone) {
  if (!("speechSynthesis" in window) || !text) {
    if (typeof onDone === "function") setTimeout(onDone, 250);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const cfg = VOICE_LANG_CONFIG[langKey || voiceState.lang] || VOICE_LANG_CONFIG.en;
    utter.lang = cfg.code;
    utter.rate = 1.0;

    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      // Brief pause after TTS finishes so laptop speakers do not bleed into the microphone
      if (typeof onDone === "function") setTimeout(onDone, 320);
    };
    utter.onend = finishOnce;
    utter.onerror = finishOnce;
    // Safety fallback in case browser TTS hangs without firing onend
    setTimeout(finishOnce, Math.min(6000, Math.max(1500, text.length * 75)));
    window.speechSynthesis.speak(utter);
  } catch (e) {
    if (typeof onDone === "function") setTimeout(onDone, 250);
  }
}

// ============================================================
// SIRI-LIKE "HEY KALASETU" WAKE-WORD ENGINE & FLOATING ORB
// ============================================================

const WAKE_PHRASES = [
  "hey kalasetu", "hey kala setu", "hey kala satu", "hey kala sethu", "hey call a setu",
  "ok kalasetu", "okay kalasetu", "hello kalasetu", "hi kalasetu", "hey calasetu",
  "hey karasetu", "a kalasetu", "kalasetu", "kala setu", "kala satu", "calasetu",
  "हे कलासेतु", "कलासेतु", "హే కళాసేతు", "కళాసేతు",
  "ಹೇ ಕಲಾಸೇತು", "ಕಲಾಸೇತು", "ஹே கலாசேது", "கலாசேது",
  "ഹേ കലാസേതു", "കലാസേതു"
];

function extractWakeWordCommand(rawTranscript) {
  const text = (rawTranscript || "").toLowerCase().trim();
  if (!text) return null;

  for (const phrase of WAKE_PHRASES) {
    const idx = text.indexOf(phrase);
    if (idx !== -1) {
      return text.slice(idx + phrase.length).trim();
    }
  }

  // Phonetic regex fallback for accents (e.g. "hey kala set to", "hey kalasethu")
  const phoneticMatch = text.match(/(?:hey|hi|ok|okay|hello|a)?\s*(?:k|c)al[aeo]?\s*s[aei][tdh]+(?:u|oo|o)?\b(.*)$/i);
  if (phoneticMatch) {
    return (phoneticMatch[1] || "").trim();
  }
  return null;
}

function initHandsFreeWakeWord() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    voiceState.wakeEnabled = false;
    voiceState.wakeStatus = "unsupported";
    updateSiriOrbUI();
    return;
  }

  // Try starting automatically right away
  startWakeWordListener(true);

  // If browser requires a user gesture before accessing mic, unlock on very first click/tap anywhere
  const unlockOnGesture = () => {
    if (voiceState.wakeEnabled && voiceState.wakeStatus !== "listening" && !voiceState.isListening && !voiceState.isSiriCommandListening) {
      startWakeWordListener(true);
    }
  };
  document.addEventListener("pointerdown", unlockOnGesture, { once: true, passive: true });
  document.addEventListener("keydown", unlockOnGesture, { once: true, passive: true });
}

function toggleWakeWordListener() {
  if (voiceState.wakeEnabled && voiceState.wakeStatus === "listening") {
    stopWakeWordListener();
    showToast('"Hey KalaSetu" wake listener paused');
  } else {
    startWakeWordListener(false);
  }
}

function startWakeWordListener(silent = false) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    voiceState.wakeStatus = "unsupported";
    updateSiriOrbUI();
    if (!silent) {
      showToast("Speech Recognition not supported here — tap the KalaSetu Orb anytime!");
      triggerSiriOverlay();
    }
    return;
  }

  // Do not interrupt if active modal dictation or Siri command mic is running
  if (voiceState.isListening || voiceState.isSiriCommandListening) return;

  if (voiceState.wakeRecognition) {
    try { voiceState.wakeRecognition.stop(); } catch (e) {}
    voiceState.wakeRecognition = null;
  }

  voiceState.wakeEnabled = true;
  const rec = new SpeechRec();
  rec.lang = (VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en).code;
  rec.continuous = true;
  rec.interimResults = true;

  rec.onstart = () => {
    voiceState.wakeStatus = "listening";
    updateSiriOrbUI();
  };

  rec.onresult = (event) => {
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      const text = (result[0].transcript || "").trim();
      const heardPreview = document.getElementById("siriWakeHeardText");
      if (heardPreview && text) {
        heardPreview.innerText = `Heard: "${text}"`;
      }

      const trailingCmd = extractWakeWordCommand(text);
      if (trailingCmd !== null) {
        const now = Date.now();
        if (now - voiceState.lastWakeAt < 2500) return;

        // If the user is still speaking (e.g. "Hey KalaSetu..." -> "...change voice to telugu"),
        // wait briefly for the trailing command instead of cutting them off mid-sentence.
        if (!result.isFinal && trailingCmd.length < 3) {
          clearTimeout(voiceState.wakeDebounceTimer);
          voiceState.wakeDebounceTimer = setTimeout(() => {
            if (Date.now() - voiceState.lastWakeAt >= 2500) {
              voiceState.lastWakeAt = Date.now();
              onHeyKalaSetuDetected("");
            }
          }, 750);
          return;
        }

        clearTimeout(voiceState.wakeDebounceTimer);
        voiceState.lastWakeAt = now;
        onHeyKalaSetuDetected(trailingCmd);
        break;
      }
    }
  };

  rec.onerror = (err) => {
    if (err.error === "not-allowed" || err.error === "service-not-allowed") {
      voiceState.wakeStatus = "needs_gesture";
      updateSiriOrbUI();
      if (!silent) {
        showToast("Please allow Microphone access in your browser for hands-free 'Hey KalaSetu'.");
      }
    }
  };

  rec.onend = () => {
    // Auto-restart background wake listener if still enabled and no active mic is open
    if (voiceState.wakeEnabled && !voiceState.isListening && !voiceState.isSiriCommandListening) {
      setTimeout(() => {
        if (voiceState.wakeEnabled && !voiceState.isListening && !voiceState.isSiriCommandListening) {
          startWakeWordListener(true);
        }
      }, 350);
    }
  };

  voiceState.wakeRecognition = rec;
  try {
    rec.start();
    voiceState.wakeStatus = "listening";
    updateSiriOrbUI();
    if (!silent) {
      showToast('Hands-free "Hey KalaSetu" is active! Say "Hey KalaSetu" anytime.');
    }
  } catch (e) {
    voiceState.wakeStatus = "needs_gesture";
    updateSiriOrbUI();
  }
}

function suspendWakeWordListener() {
  if (voiceState.wakeRecognition) {
    try { voiceState.wakeRecognition.stop(); } catch (e) {}
    voiceState.wakeRecognition = null;
  }
}

function stopWakeWordListener() {
  voiceState.wakeEnabled = false;
  voiceState.wakeStatus = "paused";
  suspendWakeWordListener();
  updateSiriOrbUI();
}

// Multi-lingual voice language switch detector (works regardless of current active language)
const LANGUAGE_SWITCH_SYNONYMS = {
  en: ["english", "inglish", "anglish", "इंग्लिश", "अंग्रेजी", "अंग्रेज़ी", "ఇంగ్లీష్", "ఇంగ్లీషు", "ఆంగ్లం", "ಇಂಗ್ಲಿಷ್", "ಆಂಗ್ಲ", "இங்கிலீஷ்", "ஆங்கிலம்", "ഇംഗ്ലീഷ്"],
  hi: ["hindi", "hendi", "hindee", "हिन्दी", "हिंदी", "हिंदि", "హిందీ", "ಹಿಂದಿ", "இந்தி", "ஹிந்தி", "ഹിന്ദി"],
  te: ["telugu", "telgu", "telegu", "telagu", "तेलुगु", "तेलुगू", "తెలుగు", "తెలుగులో", "తెలుగులోకి", "ತೆಲುಗು", "தெலுங்கு", "തെലുങ്ക്"],
  kn: ["kannada", "kanada", "kannad", "कन्नड़", "कन्नडा", "కన్నడ", "కన్నడం", "ಕನ್ನಡ", "ಕನ್ನಡಕ್ಕೆ", "கன்னடம்", "கன்னடா", "കന്നഡ"],
  ta: ["tamil", "thamil", "tamizh", "तमिल", "तमिळ", "తమిళం", "తమిళ", "తమిళ్", "తమిళంలో", "ತಮಿಳು", "தமிழ்", "தமிழில்", "തമിഴ്"],
  ml: ["malayalam", "malyalam", "malayalum", "मलयालम", "మలయాళం", "మలయాళ", "మలయాళంలో", "ಮಲಯಾಳಂ", "മலையாளம்", "മലയാളം", "മലയാളത്തിൽ"]
};

const LANGUAGE_INTENT_KEYWORDS = [
  "change", "switch", "set", "voice", "language", "speak", "talk", "convert", "audio", "accent", "mode",
  "बदल", "बदलो", "भाषा", "आवाज", "आवाज़", "बोलो", "करो",
  "మార్చు", "మార్చండి", "మార్చ", "భాష", "వాయిస్", "గొంతు", "మాట్లాడు", "లోకి",
  "ಬದಲಿಸಿ", "ಬದಲಾಯಿಸಿ", "ಭಾಷೆ", "ಧ್ವನಿ", "ಮಾತನಾಡು", "ಗೆ",
  "மாற்று", "மாத்து", "மொழி", "குரல்", "பேசு", "க்கு",
  "മാറ്റു", "മാറ്റുക", "മാറ്റൂ", "ഭാഷ", "ശബ്ദം", "സംസാരിക്കു", "ലേക്ക്"
];

/**
 * Checks if the user is asking to change voice/language (even if no target language was recognized yet),
 * so we NEVER treat "change voice..." or "change language..." as a product name.
 */
function isVoiceOrLanguageMetaCommand(rawText) {
  const text = (rawText || "").toLowerCase().trim();
  if (!text) return false;
  if (/(change|switch|set|convert)\s+(the\s+)?(voice|language|lang|speech|audio|accent)/i.test(text)) return true;
  if (/(voice|language)\s+(change|switch|to)/i.test(text)) return true;
  if (/(భాష|వాయిస్|గొంతు)\s*(మార్చ|మార్చు|మార్చండి)/i.test(text)) return true;
  if (/(भाषा|आवाज़|आवाज)\s*(बदल|बदलो)/i.test(text)) return true;
  if (/(மொழி|குரல்)\s*(மாற்று|மாத்து)/i.test(text)) return true;
  if (/(ഭാഷ|ശബ്ദം)\s*(മാറ്റു|മാറ്റുക|മാറ്റൂ)/i.test(text)) return true;
  if (/(ಭಾಷೆ|ಧ್ವನಿ)\s*(ಬದಲಿಸಿ|ಬದಲಾಯಿಸಿ)/i.test(text)) return true;
  return false;
}

/**
 * Detects a spoken request to switch voice language in ANY of the 6 languages.
 * If multiple languages are mentioned (e.g. "from Telugu to Tamil"), selects the LAST mentioned target.
 */
function detectLanguageSwitchIntent(rawText) {
  const text = (rawText || "").toLowerCase().trim();
  if (!text) return null;

  let bestMatchLang = null;
  let bestMatchPos = -1;

  for (const [langKey, synonyms] of Object.entries(LANGUAGE_SWITCH_SYNONYMS)) {
    for (const word of synonyms) {
      const idx = text.lastIndexOf(word.toLowerCase());
      if (idx !== -1 && idx >= bestMatchPos) {
        bestMatchPos = idx;
        bestMatchLang = langKey;
      }
    }
  }

  if (!bestMatchLang) return null;

  const hasIntent = LANGUAGE_INTENT_KEYWORDS.some(kw => text.includes(kw.toLowerCase()));
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (hasIntent || wordCount <= 5) {
    return bestMatchLang;
  }
  return null;
}

function applyVoiceLanguageSwitch(targetLang, options = {}) {
  const cfg = VOICE_LANG_CONFIG[targetLang];
  if (!cfg) return;

  voiceState.lang = targetLang;
  renderVoiceLanguageButtons();
  updateSiriOrbUI();

  const promptEl = document.getElementById("voiceStepPromptText");
  if (promptEl) promptEl.innerText = voiceState.step === 2 ? cfg.askPrice : cfg.greeting;

  const pricePromptEl = document.getElementById("voicePricePromptText");
  if (pricePromptEl) pricePromptEl.innerText = cfg.askPrice;

  const siriGreetingEl = document.getElementById("siriOverlayGreeting");
  if (siriGreetingEl) siriGreetingEl.innerText = cfg.languageSwitchedAskProduct;

  const heardEl = document.getElementById("siriWakeHeardText");
  if (heardEl) heardEl.innerText = `✓ ${cfg.label}`;

  showToast(`Voice & language changed to ${cfg.label}`);

  // If requested after wake word / overlay, transition into the guided Voice Registration flow
  // starting at Step 1 (Product Name) in the new language!
  if (options.startProductFlow) {
    closeSiriOverlay(true);
    openVoiceAssistantModal("voice", false);
    const craftInput = document.getElementById("voiceCraftTranscript");
    if (craftInput) craftInput.value = "";
    const stepPrompt = document.getElementById("voiceStepPromptText");
    if (stepPrompt) stepPrompt.innerText = cfg.languageSwitchedAskProduct;

    speakVoiceFeedback(cfg.languageSwitchedAskProduct, targetLang, () => {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden") && voiceState.step === 1) {
        startVoiceListening("craft");
      }
    });
    return;
  }

  const msgToSpeak = options.resumeModalMode === "craft" ? cfg.languageSwitchedAskProduct : cfg.languageSwitched;
  speakVoiceFeedback(msgToSpeak, targetLang, () => {
    if (options.resumeOverlayMic) {
      const overlay = document.getElementById("siriWakeOverlay");
      if (overlay && !overlay.classList.contains("hidden")) {
        startSiriFollowupCommandMic();
        return;
      }
    }
    if (options.resumeModalMode) {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden")) {
        startVoiceListening(options.resumeModalMode);
        return;
      }
    }
    if (options.resumeWake && voiceState.wakeEnabled) {
      startWakeWordListener(true);
    }
  });
}

function updateSiriOrbUI() {
  const pill = document.getElementById("siriWakeTogglePill");
  const ring = document.getElementById("siriOrbPulseRing");
  const langTag = (VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en).native;
  if (pill) {
    if (voiceState.wakeStatus === "listening") {
      pill.innerText = `🎙️ "Hey KalaSetu" (${langTag})`;
      pill.className = "px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#46634D] text-white shadow-lg border border-white/20 transition";
    } else if (voiceState.wakeStatus === "needs_gesture") {
      pill.innerText = `Tap to allow "Hey KalaSetu" (${langTag})`;
      pill.className = "px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#A64B32] text-white shadow-lg border border-white/20 animate-pulse transition";
    } else {
      pill.innerText = `"Hey KalaSetu" Paused (${langTag})`;
      pill.className = "px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#34251F]/90 text-[#FAF7F2] shadow-lg border border-white/10 hover:bg-[#34251F] transition";
    }
  }
  if (ring) {
    const active = voiceState.wakeStatus === "listening";
    ring.classList.toggle("animate-ping", active);
    ring.classList.toggle("opacity-60", active);
    ring.classList.toggle("opacity-0", !active);
  }
}

function onHeyKalaSetuDetected(trailingCommand) {
  suspendWakeWordListener();
  playSiriChime();
  triggerSiriOverlay(trailingCommand);
}

function playSiriChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch (e) {}
}

function triggerSiriOverlay(commandText) {
  const overlay = document.getElementById("siriWakeOverlay");
  if (!overlay) return;
  overlay.classList.remove("hidden");
  suspendWakeWordListener();

  const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
  const subEl = document.getElementById("siriOverlayGreeting");
  const heardEl = document.getElementById("siriWakeHeardText");

  // If the artisan already spoke a command right after "Hey KalaSetu ..."
  if (commandText && commandText.length > 2) {
    if (heardEl) heardEl.innerText = `"Hey KalaSetu ${commandText}"`;
    handleHandsFreeSiriCommand(commandText);
    return;
  }

  if (heardEl) heardEl.innerText = 'Listening for your command…';
  if (subEl) subEl.innerText = cfg.wakeGreeting;

  // Speak short response and IMMEDIATELY listen hands-free for what the artisan says next!
  speakVoiceFeedback("Yes, I am listening.", voiceState.lang, () => {
    if (!overlay.classList.contains("hidden")) {
      startSiriFollowupCommandMic();
    }
  });
}

function startSiriFollowupCommandMic() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) return;

  stopSiriFollowupCommandMic();
  suspendWakeWordListener();

  const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
  const rec = new SpeechRec();
  rec.lang = cfg.code;
  rec.continuous = false;
  rec.interimResults = true;

  voiceState.isSiriCommandListening = true;
  voiceState.siriCommandRecognition = rec;
  const heardEl = document.getElementById("siriWakeHeardText");
  if (heardEl) heardEl.innerText = `🎙️ Listening (${cfg.native}) — speak now…`;

  rec.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    if (heardEl && transcript.trim()) {
      heardEl.innerText = `"${transcript.trim()}"`;
    }
    if (event.results[event.results.length - 1].isFinal && transcript.trim()) {
      voiceState.isSiriCommandListening = false;
      handleHandsFreeSiriCommand(transcript.trim());
    }
  };

  rec.onerror = () => {
    voiceState.isSiriCommandListening = false;
  };

  rec.onend = () => {
    voiceState.isSiriCommandListening = false;
  };

  try {
    rec.start();
  } catch (e) {
    voiceState.isSiriCommandListening = false;
  }
}

function stopSiriFollowupCommandMic() {
  if (voiceState.siriCommandRecognition) {
    try { voiceState.siriCommandRecognition.stop(); } catch (e) {}
    voiceState.siriCommandRecognition = null;
  }
  voiceState.isSiriCommandListening = false;
}

function isGreetingOrFillerOnly(rawText) {
  const text = (rawText || "").toLowerCase().replace(/[.,!?'"।]/g, " ").trim();
  if (!text) return true;

  // Reject echo of assistant's own prompt or wake phrases
  if (/(yes i am listening|i am listening|tell me your product|changed to|spoken|namaste|listening)/i.test(text)) {
    return true;
  }

  const fillerTokens = new Set([
    "hi", "hello", "hey", "ok", "okay", "yes", "yeah", "no", "hmm", "uh", "um",
    "namaste", "namaskaram", "vanakkam", "namaskara", "kalasetu", "kala", "setu",
    "voice", "assistant", "start", "open", "listen", "speak", "please", "ji",
    "हाँ", "हां", "नमस्ते", "ठीक", "अरे",
    "హలో", "నమస్కారం", "సరే", "అవును", "హే",
    "ಹಲೋ", "ನಮಸ್ಕಾರ", "ಸರಿ", "ಹೌದು",
    "வணக்கம்", "ஹலோ", "சரி", "ஆம்",
    "നമസ്കാരം", "ഹലോ", "ശരി", "അതെ"
  ]);

  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  if (words.every(w => fillerTokens.has(w))) return true;
  if (words.length === 1 && words[0].length < 3) return true;
  return false;
}

function handleHandsFreeSiriCommand(commandText) {
  const cmd = (commandText || "").trim();
  if (!cmd) return;

  // 1. Check for voice/language switch in ANY language first -> change language, then ask for product name!
  const targetLang = detectLanguageSwitchIntent(cmd);
  if (targetLang) {
    applyVoiceLanguageSwitch(targetLang, { startProductFlow: true });
    return;
  }

  // 2. If user said "change voice" / "change language" without naming the language yet, ask which language!
  if (isVoiceOrLanguageMetaCommand(cmd)) {
    const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
    const subEl = document.getElementById("siriOverlayGreeting");
    if (subEl) subEl.innerText = cfg.askWhichLanguage;
    speakVoiceFeedback(cfg.askWhichLanguage, voiceState.lang, () => {
      const overlay = document.getElementById("siriWakeOverlay");
      if (overlay && !overlay.classList.contains("hidden")) {
        startSiriFollowupCommandMic();
      }
    });
    return;
  }

  if (/(photo|picture|camera|snap|scan|फोटो|कैमरा|ఫోటో|కెమెరా|ಫೋಟೋ|புகைப்படம்|ഫോട്ടോ)/i.test(cmd)) {
    closeSiriOverlay(true);
    openVoiceAssistantModal("camera");
    setTimeout(() => startLiveCamera(), 350);
    return;
  }
  if (/(catalog|shop|store|browse|products)/i.test(cmd)) {
    closeSiriOverlay();
    switchView("catalog");
    return;
  }
  if (/(artisan|studio|portal|dashboard)/i.test(cmd)) {
    closeSiriOverlay();
    switchView("artisan-portal");
    return;
  }

  // 3. If user said a greeting/filler OR asked to upload/add/sell a product (without naming the item yet),
  // open Step 1 blank and ASK them for the product name — NEVER guess "Pottery" or skip to Price!
  if (
    isGreetingOrFillerOnly(cmd) ||
    /^(upload|sell|register|add|list|create|new|start)(\s+(a|my|new|one))?(\s+(product|item|craft))?$/i.test(cmd) ||
    (/(बेचना|అమ్మాలి|మారಾಟ|விற்க|വിൽക്കാൻ)/i.test(cmd) && cmd.split(/\s+/).length <= 3)
  ) {
    closeSiriOverlay(true);
    openVoiceAssistantModal("voice", true);
    return;
  }

  // 4. Only when the artisan actually spoke a real product name/description, apply it cleanly
  closeSiriOverlay(true);
  openVoiceAssistantModal("voice", false);
  const craftBox = document.getElementById("voiceCraftTranscript");
  if (craftBox) craftBox.value = cmd;
  applyCraftTranscript(cmd, true);
}

function closeSiriOverlay(keepSuspended = false) {
  stopSiriFollowupCommandMic();
  const overlay = document.getElementById("siriWakeOverlay");
  if (overlay) overlay.classList.add("hidden");
  if (!keepSuspended && voiceState.wakeEnabled) {
    setTimeout(() => startWakeWordListener(true), 300);
  }
}

function siriLaunchAction(action) {
  closeSiriOverlay(action !== "artisan");
  if (action === "voice") {
    openVoiceAssistantModal("voice", true);
  } else if (action === "camera") {
    openVoiceAssistantModal("camera");
  } else if (action === "artisan") {
    switchView("artisan-portal");
  }
}

// ============================================================
// AI PRODUCT PHOTO / CAMERA ANALYZER (NAME, CATEGORY & PRICE)
// ============================================================

function togglePhotoAnalyzerPanel(forceShow) {
  const panel = document.getElementById("voicePhotoAiPanel");
  if (!panel) return;
  const willShow = typeof forceShow === "boolean" ? forceShow : panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willShow);
  if (!willShow) {
    stopCameraStream();
  }
}

async function startLiveCamera() {
  const box = document.getElementById("liveCameraContainer");
  const video = document.getElementById("liveCameraVideo");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Camera preview unavailable here — opening file/camera picker.");
    document.getElementById("photoUploadInput")?.click();
    return;
  }

  try {
    stopCameraStream();
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    voiceState.cameraStream = stream;
    video.srcObject = stream;
    box.classList.remove("hidden");
  } catch (err) {
    showToast("Camera permission denied or unavailable — choose a photo from your device instead.");
    document.getElementById("photoUploadInput")?.click();
  }
}

function stopCameraStream() {
  if (voiceState.cameraStream) {
    voiceState.cameraStream.getTracks().forEach(t => t.stop());
    voiceState.cameraStream = null;
  }
  const box = document.getElementById("liveCameraContainer");
  if (box) box.classList.add("hidden");
}

function captureLiveCameraPhoto() {
  const video = document.getElementById("liveCameraVideo");
  if (!video || !video.videoWidth) return;

  const maxDim = 720;
  const scale = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
  const w = Math.round(video.videoWidth * scale);
  const h = Math.round(video.videoHeight * scale);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, w, h);

  const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
  stopCameraStream();
  processCraftPhotoDataUrl(dataUrl, "camera_capture.jpg");
}

function handleCraftPhotoUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 720;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const resized = canvas.toDataURL("image/jpeg", 0.78);
      processCraftPhotoDataUrl(resized, file.name);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/**
 * Analyzes pixel color palette, contrast, and filename cues to infer
 * craft category, dominant finish, 3 suggested product names, and fair price.
 * Optionally uses Gemini Vision API if the user saved a Gemini key in localStorage.
 */
async function processCraftPhotoDataUrl(dataUrl, fileName) {
  voiceState.draft.img = dataUrl;
  const preview = document.getElementById("photoAiPreviewImg");
  const resultsBox = document.getElementById("photoAiResultsBox");
  const statusEl = document.getElementById("photoAiAnalyzingBadge");

  if (preview) {
    preview.src = dataUrl;
    preview.classList.remove("hidden");
  }
  if (resultsBox) resultsBox.classList.remove("hidden");
  if (statusEl) {
    statusEl.innerText = "Analyzing craft colors, material texture & market price…";
    statusEl.classList.remove("hidden");
  }

  // 1. Local Canvas Visual Feature Extraction
  const visualProfile = await extractImageVisualProfile(dataUrl, fileName);

  // 2. Optional Gemini Vision enhancement if user provided an API key
  const geminiKey = localStorage.getItem("kalasetu_gemini_api_key");
  let aiResult = null;
  if (geminiKey && geminiKey.trim().length > 10) {
    aiResult = await tryGeminiVisionCraftSuggestion(geminiKey.trim(), dataUrl);
  }

  const finalSuggestion = aiResult || buildLocalPhotoSuggestion(visualProfile);
  voiceState.lastPhotoSuggestion = finalSuggestion;
  renderPhotoSuggestionUI(finalSuggestion);

  if (statusEl) {
    statusEl.innerText = aiResult
      ? "✨ Gemini Vision AI Suggestion Ready"
      : `✨ Smart Craft AI Ready (${finalSuggestion.colorLabel})`;
  }

  speakVoiceFeedback(
    `Based on your photo, I suggest naming it ${finalSuggestion.suggestedNames[0]} in ${finalSuggestion.category}, priced around ${finalSuggestion.suggestedPrice} rupees.`,
    "en"
  );
}

function extractImageVisualProfile(dataUrl, fileName) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const size = 48;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;

      let rSum = 0, gSum = 0, bSum = 0, satSum = 0, edgeSum = 0;
      let terracottaCount = 0, indigoCount = 0, strawGreenCount = 0, darkWoodCount = 0, goldBrassCount = 0, vibrantCount = 0;
      const totalPixels = size * size;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        rSum += r; gSum += g; bSum += b;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        satSum += sat;

        if (i >= 4) {
          edgeSum += Math.abs(r - data[i - 4]) + Math.abs(g - data[i - 3]) + Math.abs(b - data[i - 2]);
        }

        if (r > 130 && g > 55 && g < 130 && b < 95) terracottaCount++;
        if (b > r + 25 && b > 80) indigoCount++;
        if (r > 130 && g > 125 && b < 115 && Math.abs(r - g) < 40) strawGreenCount++;
        if (r < 110 && g < 85 && b < 70 && r > b) darkWoodCount++;
        if (r > 160 && g > 125 && b < 90) goldBrassCount++;
        if (sat > 0.55 && max > 140) vibrantCount++;
      }

      resolve({
        fileName: (fileName || "").toLowerCase(),
        avgR: rSum / totalPixels,
        avgG: gSum / totalPixels,
        avgB: bSum / totalPixels,
        avgSat: satSum / totalPixels,
        edgeDensity: edgeSum / totalPixels,
        terracottaRatio: terracottaCount / totalPixels,
        indigoRatio: indigoCount / totalPixels,
        strawRatio: strawGreenCount / totalPixels,
        woodRatio: darkWoodCount / totalPixels,
        goldRatio: goldBrassCount / totalPixels,
        vibrantRatio: vibrantCount / totalPixels
      });
    };
    img.src = dataUrl;
  });
}

function buildLocalPhotoSuggestion(v) {
  let category = "Pottery";
  let colorLabel = "Earthy Terracotta Tone";
  let names = [
    "Handcrafted Terracotta Heritage Vessel",
    "Sun-Kilned Clay Decorative Vase",
    "Artisan Wheel-Thrown Earthenware"
  ];
  let suggestedPrice = 1250;
  let materials = "Natural riverbed clay & mineral glaze";

  // First check filename hints if user uploaded a named photo
  const fn = v.fileName || "";
  if (/(saree|stole|dupatta|cloth|fabric|silk|handloom|shawl|cushion)/.test(fn)) {
    category = "Handloom";
  } else if (/(bamboo|cane|basket|tray|wicker)/.test(fn)) {
    category = "Bamboo";
  } else if (/(wood|walnut|toy|carv|channapatna|sheesham)/.test(fn)) {
    category = "Wooden crafts";
  } else if (/(jewel|earring|necklace|ring|bangle|silver|brass|dhokra)/.test(fn)) {
    category = "Jewellery";
  } else if (/(paint|art|madhubani|pattachitra|canvas)/.test(fn)) {
    category = "Traditional art";
  } else if (/(pot|vase|clay|terracotta|cup|lamp|diya)/.test(fn)) {
    category = "Pottery";
  } else {
    // Infer purely from visual palette & texture
    const scores = [
      { cat: "Pottery", score: v.terracottaRatio * 2.2 + (v.indigoRatio * 0.8) },
      { cat: "Bamboo", score: v.strawRatio * 2.0 + (v.edgeDensity > 45 ? 0.25 : 0) },
      { cat: "Wooden crafts", score: v.woodRatio * 1.9 },
      { cat: "Jewellery", score: v.goldRatio * 2.1 + (v.edgeDensity > 50 ? 0.2 : 0) },
      { cat: "Traditional art", score: v.vibrantRatio * 2.2 + (v.edgeDensity > 60 ? 0.35 : 0) },
      { cat: "Handloom", score: v.indigoRatio * 1.7 + (v.avgSat < 0.3 ? 0.35 : 0.15) }
    ];
    scores.sort((a, b) => b.score - a.score);
    category = scores[0].cat;
  }

  if (category === "Pottery") {
    if (v.indigoRatio > 0.12) {
      colorLabel = "Indigo & Ivory Stoneware";
      names = ["Indigo Hand-Painted Stoneware Vase", "Jaipur Blue Pottery Decorative Vessel", "Artisan Glazed Clay Amphora"];
      suggestedPrice = 1650;
    } else {
      colorLabel = "Warm Terracotta Clay";
      names = ["Handcrafted Terracotta Earthen Pitcher", "Kiln-Fired Clay Decorative Vase", "Traditional River-Clay Table Vessel"];
      suggestedPrice = 1150;
    }
    materials = "Natural riverbed clay & lead-free mineral glaze";
  } else if (category === "Handloom") {
    colorLabel = v.indigoRatio > 0.15 ? "Natural Indigo Dye" : "Woven Natural Cotton & Silk";
    names = ["Handwoven Natural-Dyed Heritage Stole", "Artisan Loom Cotton-Silk Dupatta", "Traditional Block-Printed Textile Wrap"];
    suggestedPrice = 2250;
    materials = "Handspun organic cotton & natural botanical dyes";
  } else if (category === "Bamboo") {
    colorLabel = "Golden Honey Cane & Bamboo";
    names = ["Handwoven Assam Bamboo Storage Basket", "Artisan Split-Cane Serving Tray", "Eco-Woven Bamboo Lampshade"];
    suggestedPrice = 1050;
    materials = "Seasoned Assam cane & sustainably harvested bamboo";
  } else if (category === "Wooden crafts") {
    colorLabel = "Seasoned Walnut & Rosewood";
    names = ["Hand-Carved Heritage Wooden Keepsake", "Artisan Chiseled Rosewood Décor", "Lacquer-Polished Craft Wood Piece"];
    suggestedPrice = 1850;
    materials = "Seasoned solid hardwood & natural vegetable lacquer";
  } else if (category === "Jewellery") {
    colorLabel = "Antique Dhokra Brass & Silver";
    names = ["Hand-Cast Dhokra Heritage Jewellery", "Artisan Lost-Wax Brass Statement Piece", "Traditional Temple Filigree Ornament"];
    suggestedPrice = 1550;
    materials = "Hand-cast bell metal brass / 92.5 sterling silver";
  } else if (category === "Traditional art") {
    colorLabel = "Rich Natural Mineral Pigments";
    names = ["Hand-Painted Madhubani Folk Art Panel", "Traditional Pattachitra Heritage Painting", "Natural-Pigment Cultural Wall Artwork"];
    suggestedPrice = 3200;
    materials = "Handmade cotton paper & natural mineral pigments";
  }

  const guide = getCategoryPriceGuidance(category);
  return {
    category,
    colorLabel,
    suggestedNames: names,
    suggestedPrice,
    priceRange: `₹${guide.min.toLocaleString("en-IN")} – ₹${guide.max.toLocaleString("en-IN")}`,
    materials,
    desc: `Handcrafted ${category.toLowerCase()} piece featuring ${colorLabel.toLowerCase()} finishes, thoughtfully made by an independent Indian artisan.`
  };
}

async function tryGeminiVisionCraftSuggestion(apiKey, dataUrl) {
  try {
    const base64Data = dataUrl.split(",")[1];
    const mimeType = (dataUrl.match(/data:(.*?);/) || [])[1] || "image/jpeg";
    const prompt = `You are an expert Indian handicraft curator for KalaSetu. Look at this handmade craft photo and respond ONLY with valid JSON:
{"category":"Pottery|Handloom|Bamboo|Wooden crafts|Jewellery|Traditional art","colorLabel":"short color/finish","suggestedNames":["Name 1","Name 2","Name 3"],"suggestedPrice":1200,"materials":"materials used","desc":"2 sentence artisan product description"}`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mimeType, data: base64Data } }] }]
      })
    });
    if (!res.ok) return null;
    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    const guide = getCategoryPriceGuidance(parsed.category || "Pottery");
    return {
      category: parsed.category || "Pottery",
      colorLabel: parsed.colorLabel || "Handmade Artisan Finish",
      suggestedNames: Array.isArray(parsed.suggestedNames) && parsed.suggestedNames.length ? parsed.suggestedNames : ["Handcrafted Heritage Creation"],
      suggestedPrice: parseInt(parsed.suggestedPrice, 10) || guide.avg,
      priceRange: `₹${guide.min.toLocaleString("en-IN")} – ₹${guide.max.toLocaleString("en-IN")}`,
      materials: parsed.materials || getMaterialsByCategory(parsed.category || "Pottery"),
      desc: parsed.desc || "Authentic handmade Indian craft."
    };
  } catch (e) {
    return null;
  }
}

function renderPhotoSuggestionUI(sug) {
  document.getElementById("photoAiCategoryBadge").innerText = `${sug.category} · ${sug.colorLabel}`;
  document.getElementById("photoAiPriceSuggest").innerText = `₹${Number(sug.suggestedPrice).toLocaleString("en-IN")}`;
  document.getElementById("photoAiPriceRange").innerText = `Market range: ${sug.priceRange}`;
  document.getElementById("photoAiMaterials").innerText = sug.materials;

  const namesList = document.getElementById("photoAiNamesList");
  if (namesList) {
    namesList.innerHTML = sug.suggestedNames.map((name, idx) => `
      <button type="button" onclick="applyPhotoSuggestion('${escapeHtmlAttr(name)}')" class="w-full text-left px-3 py-2 rounded-lg border ${idx === 0 ? 'border-[#A64B32] bg-[#A64B32]/5 font-semibold' : 'border-[#E8DFD5] bg-white hover:border-[#A64B32]'} text-xs text-[#34251F] flex justify-between items-center transition">
        <span>${escapeHtml(name)}</span>
        <span class="text-[10px] text-[#A64B32]">Use →</span>
      </button>
    `).join("");
  }
}

function escapeHtmlAttr(str) {
  return String(str || "").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}

function applyPhotoSuggestion(chosenName) {
  const sug = voiceState.lastPhotoSuggestion;
  if (!sug) return;

  voiceState.draft.title = chosenName || sug.suggestedNames[0];
  voiceState.draft.category = sug.category;
  voiceState.draft.price = sug.suggestedPrice;
  voiceState.draft.materials = sug.materials;
  voiceState.draft.desc = sug.desc;

  document.getElementById("voiceCraftTranscript").value = `${voiceState.draft.title} (${sug.category}) - ₹${sug.suggestedPrice}`;
  voiceState.step = 2;
  renderVoiceStep();
  speakVoiceFeedback(VOICE_LANG_CONFIG[voiceState.lang].askPrice, voiceState.lang);
}

function saveOptionalGeminiKey() {
  const input = document.getElementById("geminiVisionKeyInput");
  if (!input) return;
  const val = input.value.trim();
  if (val) {
    localStorage.setItem("kalasetu_gemini_api_key", val);
    showToast("Saved Gemini Vision key locally for enhanced photo analysis!");
  } else {
    localStorage.removeItem("kalasetu_gemini_api_key");
    showToast("Cleared Gemini key — using offline Craft Visual AI.");
  }
}

// ============================================================
// MULTI-LINGUAL SPOKEN PRICE PARSER & VOICE WIZARD
// ============================================================

function parseSpokenPrice(text) {
  if (!text) return null;
  const cleaned = text.toLowerCase().replace(/[,₹]/g, " ").trim();

  const digitMatches = cleaned.match(/\d+/g);
  if (digitMatches && digitMatches.length > 0) {
    const nums = digitMatches.map(n => parseInt(n, 10)).filter(n => n > 0 && n <= 500000);
    const priceCandidate = nums.find(n => n >= 50) || nums[0];
    if (priceCandidate) return priceCandidate;
  }

  const wordValues = {
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9,
    "ten": 10, "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50, "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90,
    "hundred": 100, "thousand": 1000,
    "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पांच": 5, "पाँच": 5, "छह": 6, "सात": 7, "आठ": 8, "नौ": 9,
    "दस": 10, "बीस": 20, "तीस": 30, "चालीस": 40, "पचास": 50, "साठ": 60, "सत्तर": 70, "अस्सी": 80, "नब्बे": 90,
    "सौ": 100, "हजार": 1000, "हज़ार": 1000, "डेढ़": 150, "ढाई": 250,
    "ఒక": 1, "ఒకటి": 1, "రెండు": 2, "మూడు": 3, "నాలుగు": 4, "ఐదు": 5, "ఆరు": 6, "ఏడు": 7, "ఎనిమిది": 8, "తొమ్మిది": 9,
    "పది": 10, "ఇరవై": 20, "ముప్పై": 30, "నలభై": 40, "యాభై": 50, "అరవై": 60, "డెబ్బై": 70, "ఎనభై": 80, "తొంభై": 90,
    "వంద": 100, "వందల": 100, "నూరు": 100, "వెయ్యి": 1000, "వేల": 1000,
    "ಒಂದು": 1, "ಎರಡು": 2, "ಮೂರು": 3, "ನಾಲ್ಕು": 4, "ಐದು": 5, "ಆರು": 6, "ಏಳು": 7, "ಎಂಟು": 8, "ಒಂಬತ್ತು": 9,
    "ಹತ್ತು": 10, "ಇಪ್ಪತ್ತು": 20, "ಮೂವತ್ತು": 30, "ನಲವತ್ತು": 40, "ಐವತ್ತು": 50, "ಅರವತ್ತು": 60, "ಎಪ್ಪತ್ತು": 70, "ಎಂಬತ್ತು": 80, "ತೊಂಬತ್ತು": 90,
    "ನೂರು": 100, "ನೂರ": 100, "ಸಾವಿರ": 1000,
    "ஒன்று": 1, "இரண்டு": 2, "மூன்று": 3, "நான்கு": 4, "ஐந்து": 5, "ஆறு": 6, "ஏழு": 7, "எட்டு": 8, "ஒன்பது": 9,
    "பத்து": 10, "இருபது": 20, "முப்பது": 30, "நாற்பது": 40, "ஐம்பது": 50, "அறுபது": 60, "எழுபது": 70, "எண்பது": 80, "தொண்ணூறு": 90,
    "நூறு": 100, "நூற்று": 100, "எண்ணூறு": 800, "ஆயிரம்": 1000, "ஆயிரத்து": 1000,
    "ഒന്ന്": 1, "രണ്ട്": 2, "മൂന്ന്": 3, "നാല്": 4, "അഞ്ച്": 5, "ആറ്": 6, "ഏഴ്": 7, "എട്ട്": 8, "ഒമ്പത്": 9,
    "പത്ത്": 10, "ഇരുപത്": 20, "മുപ്പത്": 30, "നാൽപ്പത്": 40, "അമ്പത്": 50, "അറുപത്": 60, "എഴുപത്": 70, "എൺപത്": 80, "തൊണ്ണൂറ്": 90,
    "നൂറ്": 100, "ഇരുനൂറ്": 200, "ആയിരം": 1000, "ആയിരത്തി": 1000
  };

  const tokens = cleaned.split(/[\s.,!?-]+/).filter(Boolean);
  let total = 0;
  let current = 0;
  let matchedAny = false;

  tokens.forEach(tok => {
    const val = wordValues[tok];
    if (!val) return;
    matchedAny = true;
    if (val === 1000) {
      current = (current || 1) * 1000;
      total += current;
      current = 0;
    } else if (val === 100) {
      current = (current || 1) * 100;
    } else {
      current += val;
    }
  });

  total += current;
  return matchedAny && total > 0 ? total : null;
}

function getCategoryPriceGuidance(category) {
  const catProducts = PRODUCTS.filter(p => p.category === category);
  if (catProducts.length === 0) return { min: 650, max: 3500, avg: 1450 };
  const prices = catProducts.map(p => p.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const avg = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length / 10) * 10;
  return { min, max, avg };
}

function parseMultilingualCraftSpeech(transcript, langKey) {
  const text = (transcript || "").trim();
  const lower = text.toLowerCase();

  let detectedRule = null;
  for (const rule of MULTILINGUAL_CATEGORY_RULES) {
    if (rule.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      detectedRule = rule;
      break;
    }
  }

  let stock = 10;
  const stockMatch = text.match(/(\d+)\s*(units?|pieces?|pcs|पीस|यूनिट|యూనిట్లు|పీసులు|ಯೂನಿಟ್|எண்ணிக்கை|എണ്ണം)/i);
  if (stockMatch) {
    stock = Math.max(1, parseInt(stockMatch[1], 10));
  }

  // ONLY extract a price in Step 1 if explicit currency/price words were spoken (never auto-guess!)
  let extractedPrice = null;
  if (/(rupees|rs\b|₹|price|रुपये|रुपए|कीमत|రూపాయ|ధర|రేటు|ರೂಪಾಯಿ|ಬೆಲೆ|ரூபாய்|விலை|രൂപ|വില)/i.test(text)) {
    const p = parseSpokenPrice(text);
    if (p && p !== stock && p >= 20) extractedPrice = p;
  }

  // Preserve the artisan's actual spoken product name instead of replacing unknown items with "Pottery"
  let title = "";
  const cleanedEnglish = text.match(/[a-zA-Z0-9]{2,}/g);
  if (cleanedEnglish && cleanedEnglish.length >= 1 && !/[^\x00-\x7F]/.test(text)) {
    const filtered = cleanedEnglish.filter(w =>
      !["price", "rupees", "rs", "stock", "units", "unit", "with", "made", "from", "upload", "want", "sell", "this", "is", "my", "product", "name", "a", "an", "the"].includes(w.toLowerCase()) &&
      !/^\d+$/.test(w)
    );
    if (filtered.length >= 1) {
      title = filtered.slice(0, 6).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    }
  }

  if (!title && text.length > 0) {
    title = text
      .replace(/(\d+)\s*(units?|pieces?|pcs|पीस|यूनिट|యూనిట్లు|పీసులు|ಯೂನಿಟ್|எண்ணிக்கை|എണ്ണം)/gi, "")
      .replace(/(\d+)\s*(rupees|rs|₹|रुपये|రూపాయ|ರೂಪಾಯಿ|ரூபாய்|രൂപ)/gi, "")
      .trim()
      .slice(0, 60);
  }

  if (!title && detectedRule) {
    title = detectedRule.defaultTitle;
  }

  const category = detectedRule ? detectedRule.category : "Pottery";
  const materials = detectedRule ? detectedRule.defaultMaterials : "Handmade natural artisan materials";

  return {
    title: title || "Handcrafted Artisan Creation",
    category,
    materials,
    stock,
    price: extractedPrice,
    desc: text ? `Artisan voice listing (${VOICE_LANG_CONFIG[langKey].native}): "${text}". Handcrafted in small batches.` : "Handcrafted in small batches."
  };
}

function openVoiceAssistantModal(initialFocus = "voice", autoStartMic = false) {
  const modal = document.getElementById("voiceAssistantModal");
  if (!modal) return;

  suspendWakeWordListener();

  const activeArtisanSelect = document.getElementById("artisanSelector");
  let activeArtisanName = "Meera Devi";
  let activeArtisanState = "Rajasthan";
  if (activeArtisanSelect && activeArtisanSelect.value) {
    const a = ARTISANS.find(item => item.id === activeArtisanSelect.value);
    if (a) {
      activeArtisanName = a.name;
      activeArtisanState = a.state;
    }
  }

  // Always start with a completely clean draft so old product names or prices NEVER leak in
  voiceState.step = 1;
  voiceState.lastPublishedProduct = null;
  voiceState.lastPhotoSuggestion = null;
  voiceState.draft = {
    title: "",
    category: "Pottery",
    price: 0,
    stock: 10,
    materials: "",
    desc: "",
    artisan: activeArtisanName,
    state: activeArtisanState,
    img: null
  };

  ["voiceCraftTranscript", "voicePriceTranscript", "voiceFixedPriceInput"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const priceBadge = document.getElementById("voicePriceDetectedBadge");
  if (priceBadge) {
    priceBadge.innerText = "";
    priceBadge.classList.add("hidden");
  }

  const keyInput = document.getElementById("geminiVisionKeyInput");
  if (keyInput) keyInput.value = localStorage.getItem("kalasetu_gemini_api_key") || "";

  renderVoiceStep();
  modal.classList.remove("hidden");

  if (initialFocus === "camera") {
    togglePhotoAnalyzerPanel(true);
  } else {
    togglePhotoAnalyzerPanel(false);
    if (autoStartMic) {
      speakVoiceFeedback(VOICE_LANG_CONFIG[voiceState.lang].greeting, voiceState.lang, () => {
        if (!modal.classList.contains("hidden") && voiceState.step === 1) {
          startVoiceListening("craft");
        }
      });
    }
  }
}

function closeVoiceAssistantModal() {
  stopVoiceRecognition();
  stopCameraStream();
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  const modal = document.getElementById("voiceAssistantModal");
  if (modal) modal.classList.add("hidden");
  if (voiceState.wakeEnabled) {
    setTimeout(() => startWakeWordListener(true), 350);
  }
}

function selectVoiceLanguage(langKey) {
  if (!VOICE_LANG_CONFIG[langKey]) return;
  voiceState.lang = langKey;
  renderVoiceLanguageButtons();
  updateSiriOrbUI();
  const cfg = VOICE_LANG_CONFIG[langKey];
  const promptEl = document.getElementById("voiceStepPromptText");
  if (promptEl) {
    promptEl.innerText = voiceState.step === 2 ? cfg.askPrice : cfg.greeting;
  }
  const pricePromptEl = document.getElementById("voicePricePromptText");
  if (pricePromptEl) pricePromptEl.innerText = cfg.askPrice;
  speakVoiceFeedback(voiceState.step === 2 ? cfg.askPrice : cfg.greeting, langKey);
}

function renderVoiceLanguageButtons() {
  document.querySelectorAll(".voice-lang-btn").forEach(btn => {
    const active = btn.dataset.lang === voiceState.lang;
    btn.className = active
      ? "voice-lang-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#A64B32] text-white shadow-sm transition"
      : "voice-lang-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FAF7F2] text-[#34251F] border border-[#E8DFD5] hover:border-[#A64B32] transition";
  });
}

function renderVoiceStep() {
  renderVoiceLanguageButtons();
  const cfg = VOICE_LANG_CONFIG[voiceState.lang];

  [1, 2, 3, 4].forEach(s => {
    const panel = document.getElementById(`voiceStepPanel-${s}`);
    if (panel) panel.classList.toggle("hidden", voiceState.step !== s);
    const pill = document.getElementById(`voiceStepPill-${s}`);
    if (pill) {
      if (s === voiceState.step) {
        pill.className = "px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#A64B32] text-white";
      } else if (s < voiceState.step) {
        pill.className = "px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#46634D]/15 text-[#46634D]";
      } else {
        pill.className = "px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#EEE5D9] text-[#796A60]";
      }
    }
  });

  if (voiceState.step === 1) {
    document.getElementById("voiceStepPromptText").innerText = cfg.greeting;
  } else if (voiceState.step === 2) {
    const summaryEl = document.getElementById("voicePriceProductSummary");
    if (summaryEl) {
      summaryEl.innerText = `Product: ${voiceState.draft.title} (${voiceState.draft.category})`;
    }
    document.getElementById("voicePricePromptText").innerText = cfg.askPrice;
    const guide = getCategoryPriceGuidance(voiceState.draft.category);
    document.getElementById("voicePriceGuidance").innerText =
      `Advisory market range for ${voiceState.draft.category}: ₹${guide.min.toLocaleString("en-IN")} – ₹${guide.max.toLocaleString("en-IN")} (Avg ₹${guide.avg.toLocaleString("en-IN")})`;
    // NEVER pre-fill an unconfirmed price! Leave blank until the artisan speaks or enters their price.
    document.getElementById("voiceFixedPriceInput").value = voiceState.draft.price > 0 ? voiceState.draft.price : "";
  } else if (voiceState.step === 3) {
    document.getElementById("voiceReviewTitle").value = voiceState.draft.title;
    document.getElementById("voiceReviewCategory").value = voiceState.draft.category;
    document.getElementById("voiceReviewPrice").value = voiceState.draft.price || 850;
    document.getElementById("voiceReviewStock").value = voiceState.draft.stock || 10;
    document.getElementById("voiceReviewMaterials").value = voiceState.draft.materials;
    document.getElementById("voiceReviewDesc").value = voiceState.draft.desc;
    const thumb = document.getElementById("voiceReviewPhotoThumb");
    if (thumb) {
      if (voiceState.draft.img) {
        thumb.src = voiceState.draft.img;
        thumb.classList.remove("hidden");
      } else {
        thumb.classList.add("hidden");
      }
    }
  } else if (voiceState.step === 4 && voiceState.lastPublishedProduct) {
    const p = voiceState.lastPublishedProduct;
    document.getElementById("voiceSuccessTitle").innerText = p.name;
    document.getElementById("voiceSuccessMeta").innerText = `${p.category} · ₹${Number(p.price).toLocaleString("en-IN")} · Passport ${p.passportId}`;
    const canvas = document.getElementById("voiceSuccessQrCanvas");
    drawQrToCanvas(canvas, getPassportUrl(p), 190, 10);
  }
}

function startVoiceListening(mode) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast("Browser speech API unavailable — using Sample Voice Demo.");
    simulateVoiceInput(mode);
    return;
  }

  // Pause background wake listener while actively dictating
  if (voiceState.wakeRecognition) {
    try { voiceState.wakeRecognition.stop(); } catch (e) {}
  }

  stopVoiceRecognition();
  const cfg = VOICE_LANG_CONFIG[voiceState.lang];
  const rec = new SpeechRec();
  rec.lang = cfg.code;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  voiceState.recognition = rec;
  voiceState.isListening = true;
  updateMicStatusUI(mode, true);

  rec.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    const targetInput = document.getElementById(mode === "price" ? "voicePriceTranscript" : "voiceCraftTranscript");
    if (targetInput) targetInput.value = transcript;

    if (event.results[event.results.length - 1].isFinal) {
      if (mode === "price") {
        applySpokenPriceTranscript(transcript);
      } else {
        applyCraftTranscript(transcript);
      }
    }
  };

  rec.onerror = (err) => {
    voiceState.isListening = false;
    updateMicStatusUI(mode, false);
    showToast(`Mic note (${err.error || "unavailable"}) — you can use Sample Voice or type directly.`);
  };

  rec.onend = () => {
    voiceState.isListening = false;
    updateMicStatusUI(mode, false);
  };

  try {
    rec.start();
  } catch (e) {
    voiceState.isListening = false;
    updateMicStatusUI(mode, false);
  }
}

function stopVoiceRecognition() {
  if (voiceState.recognition) {
    try { voiceState.recognition.stop(); } catch (e) {}
    voiceState.recognition = null;
  }
  voiceState.isListening = false;
  updateMicStatusUI("craft", false);
  updateMicStatusUI("price", false);
}

function updateMicStatusUI(mode, listening) {
  const btnId = mode === "price" ? "voicePriceMicBtn" : "voiceCraftMicBtn";
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (listening) {
    btn.classList.add("ring-4", "ring-[#A64B32]/40", "animate-pulse");
    btn.innerHTML = `<span>🎙️</span><span>Listening (${VOICE_LANG_CONFIG[voiceState.lang].native})...</span>`;
  } else {
    btn.classList.remove("ring-4", "ring-[#A64B32]/40", "animate-pulse");
    btn.innerHTML = mode === "price"
      ? `<span>🎙️</span><span>Speak Price in ${VOICE_LANG_CONFIG[voiceState.lang].native}</span>`
      : `<span>🎙️</span><span>Start Speaking (${VOICE_LANG_CONFIG[voiceState.lang].native})</span>`;
  }
}

function simulateVoiceInput(mode) {
  const cfg = VOICE_LANG_CONFIG[voiceState.lang];
  if (mode === "price") {
    document.getElementById("voicePriceTranscript").value = cfg.samplePriceSpeech;
    applySpokenPriceTranscript(cfg.samplePriceSpeech);
  } else {
    document.getElementById("voiceCraftTranscript").value = cfg.sampleCraftSpeech;
    applyCraftTranscript(cfg.sampleCraftSpeech);
  }
}

function applyCraftTranscript(transcript, autoListenPrice = true) {
  const text = (transcript || document.getElementById("voiceCraftTranscript").value || "").trim();
  if (!text) {
    showToast("Please speak, snap a photo, or describe your craft first.");
    return;
  }

  // Allow switching voice/language mid-dictation in Step 1, then re-ask for product name in the new language
  const targetLang = detectLanguageSwitchIntent(text);
  if (targetLang) {
    document.getElementById("voiceCraftTranscript").value = "";
    applyVoiceLanguageSwitch(targetLang, { resumeModalMode: "craft" });
    return;
  }

  // Prevent greetings, wake-word echoes, or "change voice" meta commands from becoming a product name
  if (isVoiceOrLanguageMetaCommand(text)) {
    const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
    document.getElementById("voiceCraftTranscript").value = "";
    document.getElementById("voiceStepPromptText").innerText = cfg.askWhichLanguage;
    speakVoiceFeedback(cfg.askWhichLanguage, voiceState.lang, () => {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden") && voiceState.step === 1) {
        startVoiceListening("craft");
      }
    });
    return;
  }

  if (isGreetingOrFillerOnly(text)) {
    const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
    document.getElementById("voiceCraftTranscript").value = "";
    document.getElementById("voiceStepPromptText").innerText = cfg.greeting;
    speakVoiceFeedback(cfg.greeting, voiceState.lang, () => {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden") && voiceState.step === 1) {
        startVoiceListening("craft");
      }
    });
    return;
  }

  const parsed = parseMultilingualCraftSpeech(text, voiceState.lang);
  voiceState.draft.title = parsed.title;
  voiceState.draft.category = parsed.category;
  voiceState.draft.materials = parsed.materials;
  voiceState.draft.stock = parsed.stock;
  voiceState.draft.desc = parsed.desc;
  voiceState.draft.price = parsed.price || 0;

  voiceState.step = 2;
  renderVoiceStep();

  const cfg = VOICE_LANG_CONFIG[voiceState.lang];
  const promptMsg = parsed.price
    ? `${cfg.priceConfirmed(parsed.price)} Say confirm to publish, or speak a new price.`
    : cfg.askPrice;

  speakVoiceFeedback(promptMsg, voiceState.lang, () => {
    const modal = document.getElementById("voiceAssistantModal");
    if (autoListenPrice && modal && !modal.classList.contains("hidden") && voiceState.step === 2) {
      startVoiceListening("price");
    }
  });
}

function applySpokenPriceTranscript(transcript) {
  const text = (transcript || document.getElementById("voicePriceTranscript").value || "").trim();
  if (!text) return;

  // Allow switching voice/language mid-dictation in Step 2
  const targetLang = detectLanguageSwitchIntent(text);
  if (targetLang) {
    document.getElementById("voicePriceTranscript").value = "";
    applyVoiceLanguageSwitch(targetLang, { resumeModalMode: "price" });
    return;
  }

  if (isVoiceOrLanguageMetaCommand(text)) {
    const cfg = VOICE_LANG_CONFIG[voiceState.lang] || VOICE_LANG_CONFIG.en;
    document.getElementById("voicePriceTranscript").value = "";
    speakVoiceFeedback(cfg.askWhichLanguage, voiceState.lang, () => {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden") && voiceState.step === 2) {
        startVoiceListening("price");
      }
    });
    return;
  }

  const cfg = VOICE_LANG_CONFIG[voiceState.lang];
  const lower = text.toLowerCase();

  if (cfg.confirmWords.some(w => lower.includes(w.toLowerCase()))) {
    const typedPrice = parseInt(document.getElementById("voiceFixedPriceInput").value, 10);
    const activePrice = (typedPrice > 0 ? typedPrice : 0) || (voiceState.draft.price > 0 ? voiceState.draft.price : 0);
    if (activePrice > 0) {
      voiceState.draft.price = activePrice;
      confirmVoicePriceAndProceed();
      if (/(publish|save|पब्लिश|పబ్లిష్|ಪಬ್ಲಿಷ್|பப்ளிஷ்|പബ്ലിഷ്|प्रका|ప్రచుర|ಪ್ರಕಟ|வெளியி|പ്രസിദ്ധ)/i.test(lower)) {
        publishVoiceProduct();
      }
      return;
    } else {
      // Price has NOT been spoken yet — ask for price instead of auto-fixing!
      speakVoiceFeedback(cfg.askPrice, voiceState.lang, () => {
        const modal = document.getElementById("voiceAssistantModal");
        if (modal && !modal.classList.contains("hidden") && voiceState.step === 2) {
          startVoiceListening("price");
        }
      });
      return;
    }
  }

  const deltaNum = parseSpokenPrice(text);
  const currentPrice = parseInt(document.getElementById("voiceFixedPriceInput").value, 10) || voiceState.draft.price || 500;

  let newPrice = deltaNum;
  if (deltaNum && /(increase|add|plus|\+|बढ़ा|పెంచు|ಹೆಚ್ಚಿಸು|அதிகரி|കൂട്ടു)/i.test(text)) {
    newPrice = currentPrice + deltaNum;
  } else if (deltaNum && /(decrease|reduce|minus|less|\-|कम|తగ్గించు|ಕಡಿಮೆ|குறை|കുറയ്)/i.test(text)) {
    newPrice = Math.max(50, currentPrice - deltaNum);
  }

  if (newPrice && newPrice > 0) {
    voiceState.draft.price = newPrice;
    document.getElementById("voiceFixedPriceInput").value = newPrice;
    document.getElementById("voicePriceDetectedBadge").innerText = `Detected Price: ₹${newPrice.toLocaleString("en-IN")}`;
    document.getElementById("voicePriceDetectedBadge").classList.remove("hidden");
    speakVoiceFeedback(cfg.priceConfirmed(newPrice), voiceState.lang, () => {
      const modal = document.getElementById("voiceAssistantModal");
      if (modal && !modal.classList.contains("hidden") && voiceState.step === 2) {
        startVoiceListening("price");
      }
    });
  } else {
    showToast("Could not detect a numeric price — please speak the amount clearly or enter below.");
  }
}

function adjustVoicePrice(delta) {
  const input = document.getElementById("voiceFixedPriceInput");
  const cur = parseInt(input.value, 10) || 500;
  const next = Math.max(50, cur + delta);
  input.value = next;
  voiceState.draft.price = next;
}

function confirmVoicePriceAndProceed() {
  const input = document.getElementById("voiceFixedPriceInput");
  const val = parseInt(input.value, 10);
  if (!val || val <= 0) {
    showToast("Please enter or speak a valid price in ₹.");
    return;
  }
  voiceState.draft.price = val;
  voiceState.step = 3;
  renderVoiceStep();
}

function publishVoiceProduct(e) {
  if (e) e.preventDefault();
  const title = document.getElementById("voiceReviewTitle").value.trim();
  const category = document.getElementById("voiceReviewCategory").value;
  const price = parseInt(document.getElementById("voiceReviewPrice").value, 10);
  const stock = parseInt(document.getElementById("voiceReviewStock").value, 10) || 10;
  const materials = document.getElementById("voiceReviewMaterials").value.trim();
  const desc = document.getElementById("voiceReviewDesc").value.trim();

  if (!title || !price || price <= 0) {
    showToast("Please verify title and price before publishing.");
    return;
  }

  const created = registerNewProduct({
    name: title,
    category,
    price,
    stock,
    materials,
    desc,
    artisan: voiceState.draft.artisan,
    state: voiceState.draft.state,
    img: voiceState.draft.img
  });

  voiceState.lastPublishedProduct = created;
  voiceState.step = 4;
  renderVoiceStep();

  const cfg = VOICE_LANG_CONFIG[voiceState.lang];
  speakVoiceFeedback(cfg.publishedMsg(created.name, created.price), voiceState.lang);
  showToast(`Published "${created.name}" & generated Craft Passport ${created.passportId}!`);
}

function openLastPublishedPassport() {
  if (!voiceState.lastPublishedProduct) return;
  const pid = voiceState.lastPublishedProduct.passportId;
  closeVoiceAssistantModal();
  openCraftPassport(pid);
}
