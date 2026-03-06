// ============================================================
// 🎂 BIRTHDAY SLIDESHOW CONFIGURATION
// ============================================================
// Edit this file to customize the entire experience.
// No need to touch any component code!
// ============================================================

// ------------------------------------------------------------
// 🎨 THEME CONFIG
// ------------------------------------------------------------
export const THEME = {
  PRIMARY_COLOR: "#e91e8c",       // Hot pink
  SECONDARY_COLOR: "#7c3aed",    // Purple
  ACCENT_COLOR: "#f59e0b",       // Amber/Gold
  GRADIENT_STYLE: "spotify" as GradientStyle,

  // Text colors
  TEXT_PRIMARY: "#ffffff",
  TEXT_SECONDARY: "rgba(255,255,255,0.8)",
  TEXT_MUTED: "rgba(255,255,255,0.6)",

  // Card
  CARD_BG: "rgba(255,255,255,0.95)",
  CARD_TEXT: "#1a1a2e",
};

export type GradientStyle = "spotify" | "sunset" | "neon" | "pastel";

export const GRADIENT_PRESETS: Record<GradientStyle, string[][]> = {
  spotify: [
    ["#1a0a2e", "#3d1259", "#e91e8c"],       // Deep indigo → plum → hot pink
    ["#2d1b69", "#e91e8c", "#ff6b9d"],        // Royal purple → hot pink → rose
    ["#0f0c29", "#7c3aed", "#e91e8c"],        // Midnight → violet → pink
    ["#1a1a3e", "#c471ed", "#f64f59"],         // Navy → lavender → coral
    ["#2b1055", "#d53369", "#f7971e"],         // Deep purple → cherry → warm gold
  ],
  sunset: [
    ["#2d1b4e", "#e96443", "#904e95"],        // Twilight purple → burnt orange → amethyst
    ["#1a0a2e", "#ff6b6b", "#feca57"],        // Night → coral → golden
    ["#2d1b69", "#fc5c7d", "#ffb347"],        // Indigo → watermelon → peach
    ["#0f0c29", "#e17055", "#fdcb6e"],        // Midnight → terracotta → marigold
    ["#2b1055", "#ff9a9e", "#fad0c4"],        // Deep plum → blush → cream
  ],
  neon: [
    ["#0a0a2e", "#e040fb", "#00e5ff"],        // Void → magenta → cyan
    ["#12002e", "#ff006e", "#8338ec"],         // Deep space → neon red → electric purple
    ["#0a0020", "#3a86ff", "#ff006e"],         // Abyss → electric blue → neon pink
    ["#0d001a", "#fb5607", "#ff006e"],         // Black → neon orange → hot pink
    ["#0a0a2e", "#8338ec", "#ff006e"],         // Void → vivid violet → neon rose
  ],
  pastel: [
    ["#2d1b4e", "#c9b1ff", "#ffb7c5"],        // Deep violet → soft lilac → baby pink
    ["#1a1a3e", "#b8c6db", "#f5c6ec"],        // Dark slate → cloud blue → cotton candy
    ["#2b1055", "#fbc2eb", "#a6c1ee"],        // Plum → rose quartz → serenity
    ["#1a0a2e", "#d4a5ff", "#ffd1dc"],        // Midnight → wisteria → blush
    ["#2d1b4e", "#f0c6ff", "#b8e0d2"],        // Grape → orchid → mint
  ],
};

// ------------------------------------------------------------
// 🎵 MUSIC CONFIG
// ------------------------------------------------------------
export const MUSIC = {
  // Replace this path with your actual audio file in /public
  SOURCE: "/stunner.mp3",
  FADE_IN_DURATION: 3000,       // ms
  FADE_OUT_DURATION: 3000,      // ms
  SWELL_VOLUME: 0.9,            // volume during appreciation slide
  NORMAL_VOLUME: 0.5,           // normal playback volume
  LOW_VOLUME: 0.3,              // during speech-heavy slides
};

// ------------------------------------------------------------
// 🖼️ IMAGE CONFIG
// ------------------------------------------------------------
// Replace placeholder strings with actual image paths in /public/photos/
export const IMAGES = {
  // Hong Kong — 4 photos
  PHOTO_HK_1: "/images/hongkong/IMG_7597.jpg",
  PHOTO_HK_2: "/images/hongkong/IMG_7823.jpg",
  PHOTO_HK_3: "/images/hongkong/IMG_7894.jpg",
  PHOTO_HK_4: "/images/hongkong/IMG_7895.jpg",

  // Beijing — 4 photos
  PHOTO_BEIJING_1: "/images/beijing/IMG_8738.jpg",
  PHOTO_BEIJING_2: "/images/beijing/IMG_8935.jpg",
  PHOTO_BEIJING_3: "/images/beijing/IMG_9019.jpg",
  PHOTO_BEIJING_4: "/images/beijing/IMG_9179.jpg",

  // Japan — Osaka & Nagoya (4 photos)
  PHOTO_NAGOYA_1: "/images/japan/IMG_1607.jpg",
  PHOTO_NAGOYA_2: "/images/japan/IMG_1625.jpg",
  PHOTO_OSAKA_1: "/images/japan/IMG_1679.jpg",
  PHOTO_OSAKA_2: "/images/japan/IMG_1795.jpg",

  // Japan — Tokyo (3 photos)
  PHOTO_TOKYO_1: "/images/japan/IMG_2335.jpg",
  PHOTO_TOKYO_2: "/images/japan/IMG_2638.jpg",
  PHOTO_TOKYO_3: "/images/japan/IMG_2716.jpg",

  // New Year — 1 photo
  PHOTO_NEW_YEAR: "/images/newyear.JPG",

  // SM Concert — 1 photo
  PHOTO_SM_CONCERT: "/images/sm.JPG",

  // Valentine — 1 photo
  PHOTO_VALENTINE: "/images/valentine.JPG",
};

// ------------------------------------------------------------
// 📝 CONTENT CONFIG
// ------------------------------------------------------------
export const CONTENT = {
  // Her name
  NAME: "Kanpan",

  // Slide 1 — Intro
  INTRO_TITLE_SUFFIX: "Year 29 → 30",
  INTRO_SUBTITLE: "A year of adventures together",

  // Slide 2 — Year Intro
  YEAR_INTRO_TEXT: "This year was full of unforgettable moments.",

  // Slide 3 — Hong Kong
  HK_TITLE: "Hong Kong 🇭🇰",
  HK_SUBTITLE: "City lights & midnight walks",

  // Slide 4 — Beijing
  BEIJING_TITLE: "Beijing 🇨🇳",
  BEIJING_SUBTITLE: "Lost in history, found in each other",

  // Slide 5 — Japan: Osaka & Nagoya
  JAPAN_OSAKA_NAGOYA_TITLE: "Osaka & Nagoya 🇯🇵",
  JAPAN_OSAKA_NAGOYA_SUBTITLE: "Street food & castle towns",
  JAPAN_OSAKA_NAGOYA_PHOTOS: [
    { src: "PHOTO_OSAKA_1" as keyof typeof IMAGES, label: "Osaka" },
    { src: "PHOTO_OSAKA_2" as keyof typeof IMAGES, label: "Osaka" },
    { src: "PHOTO_NAGOYA_1" as keyof typeof IMAGES, label: "Nagoya" },
    { src: "PHOTO_NAGOYA_2" as keyof typeof IMAGES, label: "Nagoya" },
  ],

  // Slide 6 — Japan: Tokyo
  JAPAN_TOKYO_TITLE: "Tokyo 🗼",
  JAPAN_TOKYO_SUBTITLE: "Our shopping sprees & first snow ❄️",
  JAPAN_TOKYO_PHOTOS: [
    { src: "PHOTO_TOKYO_1" as keyof typeof IMAGES, label: "Tokyo" },
    { src: "PHOTO_TOKYO_2" as keyof typeof IMAGES, label: "Tokyo" },
    { src: "PHOTO_TOKYO_3" as keyof typeof IMAGES, label: "Tokyo" },
  ],

  // Slide 7 — New Year
  NEW_YEAR_TITLE: "New Year 2026 🎆",
  NEW_YEAR_SUBTITLE: "Starting another year side by side",

  // Slide 8 — SM Concert
  CONCERT_TITLE: "SM Concert 🎶",
  CONCERT_SUBTITLE: "Screaming, dancing, living our best life",

  // Slide 9 — Valentine
  VALENTINE_TITLE: "Valentine's Day 💝",
  VALENTINE_SUBTITLE: "Every day feels like Valentine's with you",

  // Slide 10 — Year Stats
  STATS_TITLE: "Our Year in Numbers",
  STATS: [
    { label: "Countries explored", value: 3, suffix: "" },
    { label: "Cities visited", value: 7, suffix: "+" },
    { label: "Memories made", value: 999, suffix: " ∞" },
  ],

  // Slide 11 — Appreciation
  APPRECIATION_LINES: [
    "This past year with you",
    "has been the best chapter yet.",
    "Here's to writing the next one together.",
  ],

  // Slide 12 — Final
  FINAL_TITLE: "Level 30 Unlocked 🎂",
  FINAL_INSTRUCTION: "Tap to open your birthday message",

  // Birthday Message Card
  BIRTHDAY_MESSAGE: [
    "Happy 30th Birthday ❤️",
    "",
    "This year we explored the world together,",
    "from Hong Kong nights to Tokyo lights.",
    "",
    "Every trip, every concert, every quiet moment —",
    "they all reminded me how lucky I am.",
    "",
    "Thank you for every laugh,",
    "every adventure,",
    "and every memory we share.",
    "",
    "The best chapters of our life",
    "are still ahead.",
    "",
    "Love,",
    "Pongsakorn",
  ],

  // Final Surprise
  SURPRISE_BUTTON: "Tap for one more surprise 🎁",
  SURPRISE_TEXT: "I love you ❤️",

  // Prize Wheel
  WHEEL_TITLE: "Spin for your birthday gift! 🎁",
  WHEEL_BUTTON: "SPIN!",
  WHEEL_RESULT_PREFIX: "You won:",
  WHEEL_PRIZES: [
    "Louis Vuitton Accessory 👜",
    "Mystery Gift Box 🎁",
    "Weekend Getaway ✈️",
    "Luxury Spa Day 💆‍♀️",
    "Dinner at a Fancy Restaurant 🍽️",
    "Shopping Date 🛍️",
    "Aquarium Date 🐠",
    "Zoo Adventure 🦒",
  ],
  // Index of the rigged winning prize (Louis Vuitton)
  WHEEL_WINNING_INDEX: 0,
};

// ------------------------------------------------------------
// ⚙️ SLIDESHOW BEHAVIOR CONFIG
// ------------------------------------------------------------
export const SLIDESHOW = {
  AUTO_ADVANCE_MS: 8000,        // Auto-advance after 8 seconds
  LOADING_DURATION_MS: 2500,    // Loading screen duration
  LOADING_TEXT: "Loading your year together...",
  TOTAL_SLIDES: 12,

  // Click to Start screen
  START_TITLE: "Happy Birthday 🎂",
  START_SUBTITLE: "A special gift just for you",
  START_BUTTON: "Tap to Start ✨",
};
