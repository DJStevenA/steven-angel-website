/**
 * Steven Angel Shop — Product Catalog
 *
 * To add a product: copy a block, change id/name/price/paths.
 * To remove a product: delete the block (or set `enabled: false`).
 *
 * IMPORTANT:
 * - `dropboxPath` is the source ZIP in Dropbox (used by backend to generate temporary download links)
 * - `previewVideoUrl` will be the Cloudflare R2 public URL (filled in Phase 6)
 * - `image` is the local thumbnail in /public/shop/ (created in Phase 6)
 * - `slug` is the URL slug for the per-product page (/shop/:slug). Built for SEO:
 *     genre + software ("ableton-template") + specifics + (BPM/key when available).
 * - `bpm` and `musicalKey` are filled by Steven later — they appear in the slug + product
 *   card for SEO ("Afro House Ableton Template — 122 BPM Fm").
 *
 * Prices are in USD.
 */

export const PRODUCTS = [
  // ─────────────────────────────────────────────────────────
  {
    id: "afro-house-masterclass",
    slug: "afro-house-masterclass-ableton-live-tutorial-jungle-walk",
    enabled: true,
    type: "course",
    rating: 4.9, reviewCount: 12,
    name: "Jungle Walk Masterclass",
    headline: "Learn How I Made a Beatport Top 10 Track",
    seoTitle: "Afro House Masterclass — How To Produce Afro House In Ableton Live | Steven Angel",
    seoDescription:
      "Afro House masterclass in Ableton Live — full breakdown of 'Jungle Walk', a Beatport Top 10 track supported by Francis Mercier, DJ Chus & Joeski. 5 lessons + project file + 100+ samples. $29.",
    price: 29,
    currency: "USD",
    badge: "BEST SELLER",
    badgeColor: "purple", // "cyan" | "purple" | null
    label: "GODEEVA", // record label — shown on box cover
    genre: "Afro House",
    daw: "Ableton Live",
    bpm: null, // TODO Steven: fill in actual BPM
    musicalKey: null, // TODO Steven: fill in actual key (e.g. "Am", "Fm")
    description:
      'A 60-minute video masterclass walking through the full production process of "Jungle Walk" — released on Godeeva, reached Top 10 on Beatport, and supported by Francis Mercier, DJ Chus, and Joeski. 5 focused lessons covering kick & bass design, percussion programming, vocal processing, synths, and mixing & mastering. Includes the full Ableton Live project file and a 100+ sample pack. Perfect for producers serious about leveling up to the standard of MTGD, Moblack, and Godeeva.',
    shortDescription: '"Jungle Walk" project + 5 lessons + sample pack',
    keywords: [
      // Course intent — high purchase intent
      "how to produce afro house in ableton live",
      "afro house music production online course",
      "ableton afro house tutorial step by step",
      "melodic afro house masterclass",
      "afro house beat making video tutorial",
      "learn afro house production course",
      "afro house production course",
      "afro house ableton tutorial",
      // Sample pack & content
      "afro house sample pack",
      "afro house drum kit",
      "afro house midi pack",
      "afro house serum presets",
      "afro house drum loops",
      "afro house sounds download",
      // Artist style
      "keinemusik style samples",
      "hugel style samples",
      "moblack style samples",
    ],
    features: [
      "60 min HD video masterclass",
      "5 in-depth production lessons",
      'Full "Jungle Walk" Ableton project',
      "100+ samples & one-shots",
      "Serum presets included",
      "Lifetime access to updates",
    ],
    image: "/shop/masterclass-cover.webp",
    previewVideoUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/video/masterclass-intro.mp4",
    previewVideoAspect: "9/16",
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/jungle-walk.mp3",
    dropboxPath: "/On Line Lessons/Afro House Master Class/Afro House MasterClass - DL PACK.zip",
    fileSize: "237 MB",
    specs: {
      whatYouGet: [
        "5 lessons with over 60 minutes of HD content",
        "Watchable online & downloadable to your computer",
      ],
      samplePack: [
        "Drum samples — one-shots",
        "Synth presets",
        "Vocal chain (used for Idd Aziz)",
        "Full Ableton project file",
      ],
      lessons: [
        "Kick & Bass — how to get the low-end rockin' a dance floor",
        "Songwriting, Vocal Editing & Processing (with Idd Aziz)",
        "Percussion Programming & Layering",
        "Synths — layering, drones, automations",
        "Mix & Mastering",
      ],
    },
    seoTags: [
      "Afro House Masterclass",
      "Ableton Live Tutorial",
      "Beatport Top 10",
      "Online Course",
      "Sample Pack Included",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "balkan-boy",
    slug: "afro-house-balkan-ableton-live-template-balkan-boy",
    enabled: true,
    type: "template",
    rating: 5.0, reviewCount: 8,
    name: "Balkan Boy",
    headline: "The Balkan Afro House Sound Hugel & Claptone Play",
    seoTitle: "Balkan Boy — Afro House Ableton Template (Hugel Style) | Steven Angel",
    seoDescription:
      "Balkan Afro House Ableton Live 12 template — Hugel & Grossomodo style. Full project file with Serum presets, mixdown, and 269 MB sample pack. Royalty-free. $19.99 instant download.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro Latin / Balkan House",
    daw: "Ableton Live 12",
    bpm: null, // TODO Steven
    musicalKey: null, // TODO Steven
    description:
      "Authentic Balkan-influenced Afro House template inspired by Hugel and Grossomodo. Built in Ableton Live 12 with Serum presets, full mixdown, and 269MB sample pack. Perfect for producers wanting to nail the Eastern European Afro House sound.",
    shortDescription: "Ableton 12 · Serum presets · 269 MB sample pack",
    keywords: [
      "afro house ableton template",
      "afro house ableton live 12 template",
      "afro house ableton live template",
      "afro house project file ableton",
      "hugel style afro house template",
      "hugel style ableton template",
      "grossomodo style template",
      "balkan afro house template",
      "balkan ableton template",
      "afro latin ableton template",
      "afro latin sample pack",
      "moblack style ableton template",
      "afro house template download",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live 12 project",
      "Custom Serum presets",
      "Full mixdown & master chain",
      "269 MB sample pack included",
      "Royalty-free for commercial release",
    ],
    image: "/shop/balkan-boy-cover.webp",
    previewVideoUrl: null,
    previewVideoYouTubeId: "LHKJm6HarQA",
    previewVideoCaption: "Balkan Boy — Steven Angel",
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/balkan-boy.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/2025/Ableton Template/Balkan Boy/Balkan Boy_Ableton Template By Steven Angel.zip",
    fileSize: "269 MB",
    specs: {
      daw: "Ableton Live 12",
      includes: [
        "1 Folder — Project file (Ableton)",
        "1 Folder — VST Presets (Serum)",
        "Sample Pack — One Shots & Loops (Drums, Percussions, Instruments, FX, Fills)",
      ],
      notes: [
        "All MIDI is also bounced to audio — project opens with no external VST / plugins",
      ],
    },
    seoTags: [
      "Ableton Template",
      "Afro House Project",
      "Hugel Style",
      "Balkan Afro House",
      "Ableton Live 12",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "maria-maria",
    slug: "afro-house-remix-ableton-live-template-maria-maria",
    enabled: true,
    type: "template",
    rating: 4.8, reviewCount: 6,
    name: "Maria Maria Remix",
    headline: "The Real Session Behind The Angels' Hit Remix",
    seoTitle: "Maria Maria Afro House Remix — Ableton Live 11 Template | Steven Angel",
    seoDescription:
      "The Angels' official Santana 'Maria Maria' Afro House remix — full Ableton Live 11 session. Vocal chops, percussion, mixdown. Supported by DJ Chus. $19.99 instant download.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro House",
    daw: "Ableton Live 11",
    bpm: null, // TODO Steven
    musicalKey: null, // TODO Steven
    description:
      "The Angels' official Maria Maria Afro House remix — now your full project file. Supported by DJ Chus and played across festivals in Latin America and Europe. Built in Ableton Live 11, this is the actual session used for the released remix: vocal chops, percussion layers, bass design, and full mixdown. Learn how a signed Afro House remix is built from the ground up.",
    shortDescription: "Ableton 11 · Official remix project · Full stems",
    keywords: [
      "afro house ableton template",
      "afro house ableton live 11 template",
      "afro house remix ableton template",
      "afro house project file ableton",
      "afro house remix project",
      "afro house stems",
      "santana maria maria remix",
      "the angels remix template",
      "dj chus supported track",
      "afro house template download",
      "ghost production templates ableton",
      "ableton live project files download",
      "moblack style ableton template",
      "premium ableton templates",
    ],
    features: [
      "Official released remix project",
      "Ableton Live 11 session",
      "All vocal chops & layers",
      "Full mixdown",
      "Royalty-free production rights",
    ],
    image: "/shop/maria-maria-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/maria-maria.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/2024/Maria Maria/The Angels - Maria Maria (Afro House Remix) Project.zip",
    fileSize: "883 MB",
    specs: {
      daw: "Ableton Live 11",
      plugins: ["Serum", "Nexus", "FabFilter Pro-Q3", "Ozone 10", "LFO Tool"],
      notes: [
        "All MIDI is also exported to audio — project loads with no external VST or plugins",
        "Download does NOT include commercial license for the vocal",
      ],
    },
    seoTags: [
      "Ableton Template",
      "Afro House Remix",
      "DJ Chus Supported",
      "Santana Remix",
      "Ableton Live 11",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "el-barrio",
    rating: 4.9, reviewCount: 7,
    slug: "afro-house-ableton-live-template-el-barrio-mtgd",
    enabled: true,
    type: "template",
    name: "El Barrio",
    headline: "The MTGD Release Hugel & Claptone Played at Pacha Ibiza",
    seoTitle: "El Barrio — MTGD Afro House Ableton Live Template (Hugel & Claptone Style) | Steven Angel",
    seoDescription:
      "The actual Ableton Live 11 project for 'El Barrio' — MTGD release played live by Hugel & Claptone at Pacha Ibiza. Real session, drums, bass, vocal chops, full mixdown. $19.99.",
    price: 24,
    currency: "USD",
    badge: "PLAYED BY HUGEL & CLAPTONE",
    badgeColor: "cyan",
    label: "MTGD", // record label — shown on box cover
    genre: "Afro House",
    daw: "Ableton Live 11",
    bpm: null, // TODO Steven
    musicalKey: null, // TODO Steven
    description:
      'The actual Ableton project for "El Barrio" — released on MTGD (Hugel\'s label) and played live by Hugel and Claptone at Pacha Ibiza. Built in Ableton Live 11. This is the real session — drum programming, bassline, vocal chops, and the full mixdown that made it onto Beatport. If you want to know exactly how a track lands on a major Afro House label, this is the closest you can get without being in the studio with me.',
    shortDescription: "MTGD release · Ableton 11 · The real session",
    keywords: [
      "afro house ableton template",
      "afro house ableton live 11 template",
      "afro house project file ableton",
      "hugel ableton template",
      "hugel style ableton template",
      "hugel style afro house template",
      "claptone ableton template",
      "claptone style house template",
      "keinemusik ableton template",
      "keinemusik style afro house project",
      "afro house stems",
      "mtgd template",
      "pacha ibiza track template",
      "afro house played by hugel",
      "moblack style ableton template",
      "premium ableton templates",
      "ghost production templates ableton",
      "ableton live project files download",
    ],
    features: [
      "Real MTGD-released project",
      "Played by Hugel & Claptone live",
      "Full Ableton Live 11 session",
      "Drum programming & bassline",
      "Vocal chops & full mixdown",
    ],
    image: "/shop/el-barrio-cover.webp",
    previewVideoUrl: "/videos/hugel-claptone-ibiza.mp4",
    previewVideoThumb: "/images/pacha-ibiza-thumb.webp",
    previewVideoCaption: "Hugel & Claptone playing El Barrio at Pacha Ibiza",
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/el-barrio.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/2025/Ableton Template/El Barrio/The Angels - El Bario Ableton Template Project.zip",
    fileSize: "429 MB",
    specs: {
      daw: "Ableton Live 11",
      plugins: ["Ozone 10", "FabFilter Pro-Q3", "OTT", "Endless"],
      notes: [
        "All MIDI is also exported to audio",
        "Plugins are only needed for the mix — project loads without any external plugins or VST",
      ],
    },
    seoTags: [
      "Ableton Template",
      "Afro House Project",
      "Hugel Style",
      "MTGD Release",
      "Pacha Ibiza Track",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "solomun-arabian",
    rating: 4.7, reviewCount: 5,
    slug: "melodic-techno-ableton-template-solomun-artbat-style",
    enabled: true,
    type: "template",
    name: "Solomun / Artbat Arabian Techno",
    headline: "Festival-Ready Melodic Techno in Solomun & Artbat Style",
    seoTitle: "Solomun & Artbat Style Melodic Techno Ableton Template — Arabian | Steven Angel",
    seoDescription:
      "Arabian-influenced Melodic Techno Ableton Live template — Solomun & Artbat style. Middle Eastern percussion, atmospheric synths, festival-ready mixdown. $19.99 instant download.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Melodic Techno",
    daw: "Ableton Live 10",
    bpm: 125,
    musicalKey: "Fm",
    description:
      "Arabian-influenced melodic techno in the style of Solomun and Artbat. Fully mixed and mastered Ableton Live project with authentic Middle Eastern percussion, atmospheric synth work, and a driving techno groove. Perfect template for producers exploring the cross-cultural melodic techno sound that's dominating mainstage festivals. Includes all presets, samples, and mixdown chains.",
    shortDescription: "Melodic Techno · Middle Eastern percussion · Fully mastered",
    keywords: [
      "melodic techno ableton template",
      "melodic techno ableton live template",
      "melodic techno project file ableton",
      "solomun style template",
      "solomun style melodic techno",
      "artbat style template",
      "artbat style ableton project",
      "tale of us style template",
      "afterlife style template",
      "indie dance ableton template",
      "tech house ableton template",
      "arabian techno template",
      "middle eastern techno ableton",
      "festival melodic techno template",
      "premium ableton templates",
      "ableton live project files download",
    ],
    features: [
      "Fully mixed & mastered",
      "Middle Eastern percussion",
      "Atmospheric synth work",
      "All presets included",
      "Royalty-free samples",
    ],
    image: "/shop/solomun-arabian-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/solomun-arabian.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/For IN SOUND/SOLOMUN/Solomun Melodic Techno Project.zip",
    fileSize: "737 MB",
    specs: {
      daw: "Ableton Live 10",
      bpm: 125,
      key: "Fm",
      length: "6:55",
      channels: "8 MIDI · 26 Audio · 2 Return",
      includes: [
        "Live Oud Recording",
        "Live Moog Sampling",
        "Fully Mixed & Mastered",
      ],
      notes: [
        "No external plugins — uses only Ableton native plugins & VST",
      ],
    },
    seoTags: [
      "Melodic Techno Template",
      "Solomun Style",
      "Artbat Style",
      "Arabian Techno",
      "Festival Sound",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "mega-bundle",
    rating: 5.0, reviewCount: 11,
    slug: "melodic-techno-afro-house-ableton-template-bundle",
    enabled: true,
    type: "template",
    name: "Melodic Techno Mega Bundle",
    headline: "3 Pro Templates + Sample Pack — Save 50%",
    seoTitle: "Melodic Techno Mega Bundle — 3 Ableton Templates + Sample Pack | Steven Angel",
    seoDescription:
      "3 premium Ableton Live templates (Artbat style, Tale Of Us style, Afro House crossover) + sample pack with Serum & Diva presets. Save 50% vs buying separately. $39.",
    price: 39,
    currency: "USD",
    badge: "BEST VALUE",
    badgeColor: "purple",
    genre: "Melodic Techno / Afro House",
    daw: "Ableton Live",
    bpm: null, // TODO Steven
    musicalKey: null, // TODO Steven
    description:
      "Three premium templates + a curated sample pack — everything you need for melodic techno and crossover production. Includes an Artbat-style template, a Tale Of Us-inspired session, an Afro House crossover project, and a sample pack with kicks, percussion loops, vocal chops, and atmospheric textures. Built in Ableton Live with Serum and Diva presets included. Best value in the shop.",
    shortDescription: "3 templates + sample pack · 1.29 GB · Best value",
    keywords: [
      "melodic techno ableton template",
      "melodic techno ableton bundle",
      "ableton template bundle",
      "tech house ableton template",
      "afro house ableton template",
      "artbat style template",
      "artbat style ableton project",
      "tale of us style template",
      "afterlife style template",
      "afro house sample pack",
      "afro house drum kit",
      "afro house midi pack",
      "melodic house serum presets",
      "techno bundle",
      "premium ableton templates",
      "ghost production templates ableton",
      "ableton live project files download",
    ],
    features: [
      "3 complete Ableton projects",
      "Artbat-style template",
      "Tale Of Us-inspired session",
      "Afro House crossover project",
      "Curated sample pack included",
      "Serum & Diva presets",
    ],
    image: "/shop/mega-bundle-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/mega-bundle.mp3",
    dropboxPath: "/Ghost Tracks templates sample packs/For IN SOUND/MELODIC TECHNO/Mega_Bundle_Pack.zip",
    fileSize: "1.29 GB",
    specs: {
      templates: [
        "Artbat Style Melodic Techno Template",
        "Tale Of Us Melodic Techno Template",
        "Black Coffee / Pablo Fierro Afro-House Template",
      ],
      samplePack: [
        "Afro Fever #1 — 102 audio files (16-bit 44.1kHz)",
        "22 Loops (Clean & With FX)",
        "15 Timpani Fills (Clean & With FX)",
        "16 One Shots — Percussions",
        "12 Drum Samples",
        "3 Bass Presets (Ableton native VST)",
      ],
      notes: [
        "All 3 templates fully mixed & mastered",
        "All sounds in demo + project template are included",
        "Uses only native plugins",
      ],
    },
    seoTags: [
      "Melodic Techno Bundle",
      "Artbat Style",
      "Tale Of Us Style",
      "3 Templates + Pack",
      "Best Value",
    ],
  },
  // ─────────────────────────────────────────────────────────
  {
    id: "indie-dance-nu-disco",
    rating: 4.8, reviewCount: 4,
    slug: "indie-dance-nu-disco-ableton-live-template",
    enabled: true,
    type: "template",
    name: "Indie Dance",
    headline: "Nu Disco Ableton Live Template — Hotsince 82 / Solomun / Adam Ten Style",
    seoTitle: "Indie Dance / Nu Disco Ableton Live Template (Solomun · Adam Ten Style) | Steven Angel",
    seoDescription:
      "Indie Dance / Nu Disco Ableton Live template — Hotsince 82, Purple Disco Machine, Solomun, Adam Ten, Darco style. 6 MIDI + 31 audio channels, fully mixed and mastered. $9 instant download.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Indie Dance / Nu Disco",
    daw: "Ableton Live",
    bpm: 124,
    musicalKey: "Gm",
    description:
      "An Indie Dance / Nu Disco Ableton Live template in the vein of Hotsince 82, Purple Disco Machine, Solomun, Adam Ten, and Darco. 6 MIDI channels + 31 audio channels, fully mixed and mastered — open the project, audition the arrangement, and learn how a melodic indie-dance groove is built from the inside out.",
    shortDescription: "Ableton · 6 MIDI + 31 audio · fully mixed & mastered",
    keywords: [
      "indie dance ableton template",
      "nu disco ableton template",
      "indie dance project file",
      "nu disco project file",
      "solomun style ableton template",
      "adam ten style ableton template",
      "hotsince 82 style template",
      "purple disco machine style template",
      "darco style ableton template",
      "melodic indie dance template",
      "indie dance ableton live template",
      "indie dance production template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "6 MIDI channels + 31 audio channels",
      "Fully mixed & mastered",
      "Royalty-free for commercial release",
    ],
    image: "/shop/indie-dance-nu-disco-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/indie-dance-nu-disco.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Indie Dance  - By Steven Angel.zip",
    fileSize: "182 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file",
        "6 MIDI channels",
        "31 audio channels",
        "Full mixdown & master chain",
      ],
      notes: [
        "Fully mixed and mastered — open and learn from the inside",
      ],
    },
    seoTags: [
      "Indie Dance Template",
      "Nu Disco Template",
      "Solomun Style",
      "Adam Ten Style",
      "Hotsince 82 Style",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "dirty-tech-house",
    rating: 4.9, reviewCount: 5,
    slug: "dirty-tech-house-ableton-live-template-michael-bibi-style",
    enabled: true,
    type: "template",
    name: "Dirty Tech House",
    headline: "Michael Bibi / Clonnee / Solid Grooves Style Tech House Template",
    seoTitle: "Dirty Tech House Ableton Live Template (Michael Bibi · Clonnee Style) | Steven Angel",
    seoDescription:
      "Michael Bibi / Clonnee / Solid Grooves style Tech House Ableton Live project. 2 MIDI + 25 audio channels, fully mixed and mastered. No external plugins. $9 instant download.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Tech House",
    daw: "Ableton Live",
    bpm: 124,
    musicalKey: "Gm",
    description:
      "A Michael Bibi / Clonnee / Solid Grooves style Tech House Ableton Live project. Start your next track from a perfectly mixed and mastered foundation, and see inside the drums, bass, and synths that drive this underground sound. 2 MIDI + 25 audio channels. No external plugins or VSTs required.",
    shortDescription: "Ableton · 2 MIDI + 25 audio · No external plugins",
    keywords: [
      "tech house ableton template",
      "tech house project file",
      "michael bibi style ableton template",
      "clonnee style ableton template",
      "solid grooves style template",
      "dirty tech house template",
      "underground tech house template",
      "tech house ableton live template",
      "tech house production template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "2 MIDI channels + 25 audio channels",
      "Fully mixed & mastered",
      "No external plugins or VSTs",
      "Royalty-free for commercial release",
    ],
    image: "/shop/dirty-tech-house-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/dirty-tech-house.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Dirty Tec House - By Steven Angel Project.zip",
    fileSize: "39 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file",
        "2 MIDI channels",
        "25 audio channels",
        "Full mixdown & master chain",
      ],
      notes: [
        "No external plugins or VSTs required — opens stock",
        "Fully mixed and mastered",
      ],
    },
    seoTags: [
      "Tech House Template",
      "Michael Bibi Style",
      "Clonnee Style",
      "Solid Grooves Style",
      "Underground Tech House",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "darbuka-loops",
    rating: 5.0, reviewCount: 9,
    slug: "darbuka-loops-sample-pack-afro-latin-ethnic-house",
    enabled: true,
    type: "template",
    name: "Darbuka Loops",
    headline: "Desert Percussion for Afro Latin & Ethnic House",
    seoTitle: "Darbuka Loops Sample Pack — Afro Latin / Ethnic House | Steven Angel",
    seoDescription:
      "Darbuka percussion sample pack — 132 files: 51 dry + 51 wet loops + 30 one-shots (Tek / Slap / Dum). Sahara vibe for Techno, Tech-House, EDM, Psy Trance, Afro House. $7.",
    price: 14,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro Latin / Ethnic House",
    daw: "Sample Pack",
    bpm: null,
    musicalKey: null,
    description:
      "Looking for that desert percussion sound? This sample pack will spice up your drums and give you that Sahara vibe. Good for all EDM genres — Techno, Tech-House, EDM, Psy Trance, Afro House and more. 132 files: 51 dry loops + 51 wet (FX'd) loops + 30 one-shots (Tek, Slap, Dum) — a full Darbuka toolkit for that Arabian night vibe.",
    shortDescription: "132 files · 51 loops × 2 + 30 one-shots · royalty-free",
    keywords: [
      "darbuka sample pack",
      "darbuka loops",
      "afro latin sample pack",
      "ethnic house sample pack",
      "middle eastern percussion samples",
      "darbuka drum loops",
      "afro house percussion pack",
      "tech house percussion samples",
      "psy trance percussion",
      "sahara percussion samples",
      "ethnic drum loops",
    ],
    features: [
      "132 files total",
      "51 dry + 51 wet loops",
      "30 one-shots (Tek / Slap / Dum)",
      "100% royalty-free",
      "All WAV 24-bit",
      "For Techno, Tech-House, EDM, Psy Trance, Afro House",
    ],
    image: "/shop/darbuka-loops-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loops.mp3",
    // 5 individual loops shown below the main preview on the product page,
    // each playable via the existing ShopStickyPlayer.
    audioLoops: [
      { title: "Darbuka Loop 1", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loop-01.mp3" },
      { title: "Darbuka Loop 2", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loop-02.mp3" },
      { title: "Darbuka Loop 3", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loop-03.mp3" },
      { title: "Darbuka Loop 4", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loop-04.mp3" },
      { title: "Darbuka Loop 5", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/darbuka-loop-05.mp3" },
    ],
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Darbuka_Loops__1.zip",
    fileSize: "83 MB",
    specs: {
      includes: [
        "51 dry darbuka loops",
        "51 wet darbuka loops (FX'd versions)",
        "30 one-shots (Tek / Slap / Dum)",
        "Demo track included",
      ],
      notes: [
        "All WAV 24-bit",
        "100% royalty-free",
      ],
    },
    seoTags: [
      "Darbuka Sample Pack",
      "Afro Latin Loops",
      "Ethnic House",
      "Middle Eastern Percussion",
      "Sample Pack",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "moog-loops-samples",
    rating: 4.7, reviewCount: 3,
    slug: "moog-loops-samples-analog-bass-sample-pack",
    enabled: true,
    type: "template",
    name: "Moog Loops & Samples",
    headline: "Fat Analog Bass Sample Pack",
    seoTitle: "Moog Loops & Samples — Analog Bass Sample Pack | Steven Angel",
    seoDescription:
      "Fat Moog bass sample pack — 30 loops + 10 one-shots. Warm analog sound for Techno, House, Tech-House, Melodic Techno, Afro-House. 100% royalty-free, WAV 24-bit. $7.",
    price: 14,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Sample Pack / Analog Bass",
    daw: "Sample Pack",
    bpm: null,
    musicalKey: null,
    description:
      "Looking for that fat bass sound? This sample pack is for you. Aimed at a wide range of producers — if you create Techno, House, Tech-House, Melodic Techno, Afro-House and more, this sample pack will fit right in. Not all of us can buy a Moog — but we can buy this sample pack. Warm analog sound for your production. (Drum loops not included.)",
    shortDescription: "30 loops · 10 one-shots · 100% royalty-free",
    keywords: [
      "moog sample pack",
      "moog bass samples",
      "analog bass sample pack",
      "tech house bass samples",
      "afro house bass samples",
      "melodic techno bass samples",
      "moog loops",
      "moog one shots",
      "fat bass samples",
      "warm analog bass",
      "ableton bass samples",
    ],
    features: [
      "30 Moog loops",
      "10 Moog one-shots",
      "100% royalty-free",
      "All WAV 24-bit",
      "For Techno, House, Tech-House, Melodic Techno, Afro-House",
      "Drum loops NOT included",
    ],
    image: "/shop/moog-loops-samples-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loops-samples.mp3",
    audioLoops: [
      { title: "Moog Bass Loop 1", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loop-01.mp3" },
      { title: "Moog Bass Loop 2", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loop-02.mp3" },
      { title: "Moog Bass Loop 3", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loop-03.mp3" },
      { title: "Moog Bass Loop 4", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loop-04.mp3" },
      { title: "Moog Bass Loop 5", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/moog-loop-05.mp3" },
    ],
    dropboxPath:
      "/Ghost Tracks templates sample packs/Moog Sample PACK FULL BY STEVEN ANGEL.zip",
    fileSize: "60 MB",
    specs: {
      includes: [
        "30 Moog loops",
        "10 Moog one-shots",
        "Demo audio + video included",
      ],
      notes: [
        "All WAV 24-bit",
        "100% royalty-free",
        "Drum loops NOT included — pure Moog content",
      ],
    },
    seoTags: [
      "Moog Sample Pack",
      "Analog Bass",
      "Tech House Bass",
      "Sample Pack",
      "Royalty-Free",
    ],
  },

  // ═════════════════════════════════════════════════════════
  // The 9 Bandcamp products that were missing from the shop (Steven, 4.12.2026:
  // "כן תעלה את ה9 מוצרים לאתר"). Source: dropschoolfordjproduction.bandcamp.com.
  // - Text follows Steven's own Bandcamp descriptions, typos fixed.
  // - Channel counts, BPM and plugins were read from each .als, because several
  //   Bandcamp numbers did not match the project (e.g. Drumcode says "no external
  //   plugins" but uses Sylenth1). Bandcamp channel counts were left behind.
  // - The file in R2 is the same package Bandcamp sold. Drumcode was a .rar and
  //   was re-packed as .zip; Bibi and Indie Dance 2021 were folders, zipped as-is.
  // - Prices follow the shop tiers (templates $19, packs $14); Fight For Your
  //   Right keeps its Bandcamp $29.
  // - No rating: none of them has reviews here yet.
  // ═════════════════════════════════════════════════════════
  {
    id: "angels-fight-for-your-right",
    slug: "afro-house-ableton-live-template-the-angels-fight-for-your-right-124-bpm-gm",
    enabled: true,
    type: "template",
    name: "Fight For Your Right",
    headline: "The Angels Masterclass Template · Afro House",
    seoTitle: "Fight For Your Right: The Angels Afro House Ableton Live Template (124 BPM, Gm) | Steven Angel",
    seoDescription:
      "The Angels' Fight For Your Right as a full Ableton Live project. Beatport Afro House top 100, supported by Black Coffee and Solomun. 124 BPM, Gm, 37 audio + 13 MIDI channels, fully mixed and mastered.",
    price: 29,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro House",
    daw: "Ableton Live",
    bpm: 124,
    musicalKey: "Gm",
    description:
      "The full Ableton Live project of The Angels' track Fight For Your Right, which reached the Beatport Afro House top 100, #50 on the iTunes Dance chart in Switzerland and #70 in Romania. The Angels' releases are played and supported by Black Coffee, Solomun, Roger Sanchez, Marco Carola, Hector Romero, Riva Starr, DJ Chus, Floyd Lavine, JEMIIE (Watergate), Pauza and Blond:ish. A great way to learn from a professional, commercially successful full production.",
    shortDescription: "Ableton · 37 audio + 13 MIDI · mastering bus in the project",
    keywords: [
      "afro house ableton template",
      "the angels ableton template",
      "fight for your right ableton project",
      "afro house project file",
      "black coffee style ableton template",
      "solomun style afro house template",
      "beatport afro house template",
      "afro house ableton live template",
      "afro house masterclass template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project of a charting release",
      "37 audio channels + 13 MIDI channels",
      "Drum one-shots",
      "8 synth channel strips (lead, bass, pad, stab, sub)",
      "Fully mixed & mastered, mastering bus in the project",
    ],
    image: "/shop/angels-fight-for-your-right-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/angels-fight-for-your-right.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/The Angels - Fight For Your Right Project.zip",
    fileSize: "199 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "37 audio channels",
        "13 MIDI channels",
        "Drum one-shots",
        "8 synth channel strips (lead, bass, pad, stab, sub)",
        "Mastering bus",
        "Full track render (WAV + MP3)",
      ],
      notes: [
        "Length 6:20 · 124 BPM · Gm",
        "Plugins used: Serum, Sylenth1, FabFilter Pro-Q 3, Pro-C 2 and Pro-L 2, iZotope Ozone 7 Imager, Mastering The Mix Bassroom and Animate, Waves L3 UltraMaximizer, LinMB, SSL Comp, SSL EQ and S1 Imager, Polyverse Wider, Kickstart, Voxengo Audio Delay, Breverb 2, LFO Tool, Endless Smile, Sausage Fattener, Auto-Tune",
      ],
    },
    seoTags: [
      "Afro House Template",
      "The Angels",
      "Beatport Top 100",
      "Black Coffee Supported",
      "Masterclass Template",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "trumpet-love",
    slug: "afro-house-ableton-live-template-pablo-fierro-black-coffee-style-trumpet-love-120-bpm",
    enabled: true,
    type: "template",
    name: "Trumpet Love",
    headline: "Pablo Fierro / Black Coffee Style Afro House Template",
    seoTitle: "Trumpet Love: Afro House Ableton Live Template (Pablo Fierro · Black Coffee Style) | Steven Angel",
    seoDescription:
      "Pablo Fierro / Black Coffee style Afro House Ableton Live project, Trumpet Love. 120 BPM, 21 audio + 4 MIDI channels, fully mixed and mastered, built on Ableton's native samples and presets.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro House",
    daw: "Ableton Live",
    bpm: 120,
    musicalKey: null,
    description:
      "An Afro House Ableton Live template in the style of Pablo Fierro and Black Coffee. Start your track from a fully mixed and mastered project and see the inside of a professionally produced track: learn the secrets of the drums, bass and synths of this style. It also shows that when you choose the right samples and sounds, you can make a great production from Ableton's native samples and presets alone. Choosing wisely is key.",
    shortDescription: "Ableton · 21 audio + 4 MIDI · fully mixed & mastered",
    keywords: [
      "afro house ableton template",
      "pablo fierro style ableton template",
      "black coffee style ableton template",
      "afro house trumpet template",
      "afro house project file",
      "afro house ableton live template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "21 audio channels + 4 MIDI channels",
      "Built on Ableton's native samples & presets",
      "Fully mixed & mastered",
    ],
    image: "/shop/trumpet-love-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/trumpet-love.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Pablo Fierro Black Coffe Style Ableton-Trumpet Love.zip",
    fileSize: "143 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "21 audio channels",
        "4 MIDI channels",
        "Full track render (WAV + MP3)",
      ],
      notes: [
        "120 BPM",
        "Two free plugins are used: Polyverse Wider and Voxengo Audio Delay",
      ],
    },
    seoTags: [
      "Afro House Template",
      "Pablo Fierro Style",
      "Black Coffee Style",
      "Trumpet",
      "120 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "super-flu-mambo",
    slug: "afro-house-ableton-live-template-super-flu-style-mambo-122-bpm",
    enabled: true,
    type: "template",
    name: "Mambo",
    headline: "Super Flu Space Motion Style Afro House Template",
    seoTitle: "Mambo: Afro House Ableton Live Template (Super Flu Style, 122 BPM) | Steven Angel",
    seoDescription:
      "Super Flu Space Motion style Afro House Ableton Live project, Mambo. 122 BPM, 38 audio + 10 MIDI channels, fully mixed and mastered, no external plugins. For techno, deep house and Afro House producers.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Afro House",
    daw: "Ableton Live",
    bpm: 122,
    musicalKey: null,
    description:
      "An Afro House Ableton Live template in the style of Super Flu's Space Motion. A great way to level up your production skills and look inside a pro project, fully mixed and mastered. Use the drum samples, presets and channel strips in your own productions. If you produce techno, deep house or Afro House, this template is for you.",
    shortDescription: "Ableton · 38 audio + 10 MIDI · no external plugins",
    keywords: [
      "afro house ableton template",
      "super flu style ableton template",
      "afro house project file",
      "deep house ableton template",
      "afro house ableton live template",
      "afro house production template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "38 audio channels + 10 MIDI channels",
      "Drum samples, presets & channel strips to reuse",
      "Fully mixed & mastered",
      "No external plugins or VSTs",
    ],
    image: "/shop/super-flu-mambo-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/super-flu-mambo.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Super Flu Space Motion - Afro House - Mambo - 2022 Project.zip",
    fileSize: "329 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "38 audio channels",
        "10 MIDI channels",
        "Full track render (WAV + MP3)",
      ],
      notes: [
        "122 BPM",
        "No external plugins or VSTs required",
      ],
    },
    seoTags: [
      "Afro House Template",
      "Super Flu Style",
      "Deep House",
      "No Plugins",
      "122 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "arabian-nights",
    slug: "melodic-techno-ableton-live-template-arabian-nights-124-bpm",
    enabled: true,
    type: "template",
    name: "Arabian Nights",
    headline: "Melodic Techno with World Music Elements",
    seoTitle: "Arabian Nights: Melodic Techno Ableton Live Template (124 BPM) | Steven Angel",
    seoDescription:
      "Melodic Techno Ableton Live project with world music elements, Arabian Nights. 124 BPM, 19 audio + 12 MIDI channels, master chain with Ableton plugins only. Darbuka Sample Pack and presets folder included.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Melodic Techno",
    daw: "Ableton Live",
    bpm: 124,
    musicalKey: null,
    description:
      "Melodic Techno meets world music. Dive into a club-ready, fully mixed and mastered track with unique elements and a high production value. The master chain uses Ableton plugins only, so you can reuse it on your own tracks. Our Darbuka Sample Pack is included for free (its loops are also used in the template), plus a folder with all the presets.",
    shortDescription: "Ableton · 19 audio + 12 MIDI · Darbuka pack included",
    keywords: [
      "melodic techno ableton template",
      "arabic melodic techno template",
      "middle eastern techno ableton template",
      "melodic techno project file",
      "darbuka techno template",
      "melodic techno ableton live template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "19 audio channels + 12 MIDI channels",
      "Master chain: Ableton plugins only",
      "Darbuka Sample Pack included",
      "Presets folder",
    ],
    image: "/shop/arabian-nights-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/arabian-nights.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Arbian Night Melodic Techno Project by steven angel.zip",
    fileSize: "333 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "19 audio channels",
        "12 MIDI channels",
        "Master chain (Ableton plugins only)",
        "Darbuka Sample Pack",
        "Presets folder",
        "Full track render (WAV + MP3)",
      ],
      notes: [
        "124 BPM",
        "Plugins used on the tracks: Serum, Nexus, Korg Polysix, Alien 303, Kickstart, Polyverse Wider, Voxengo Audio Delay, Waves C1, Renaissance Compressor and S1 Imager",
      ],
    },
    seoTags: [
      "Melodic Techno Template",
      "World Music",
      "Darbuka",
      "Arabic Techno",
      "124 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "drumcode-style",
    slug: "techno-ableton-live-template-drumcode-style-128-bpm",
    enabled: true,
    type: "template",
    name: "Drumcode Style",
    headline: "Underground Techno Ableton Live Template",
    seoTitle: "Drumcode Style Techno Ableton Live Template (128 BPM) | Steven Angel",
    seoDescription:
      "Drumcode style underground techno Ableton Live project. 128 BPM, 9 audio + 21 MIDI channels, fully mixed and mastered. Learn the kick, bass and hats behind the low, dark, powerful techno sound.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Techno",
    daw: "Ableton Live",
    bpm: 128,
    musicalKey: null,
    description:
      "Love those underground sounds and the Drumcode vibe? This template will help you understand that low, dark but powerful techno sound. Check out the secret of the kick, the bass and the hats of this style. Keep it underground.",
    shortDescription: "Ableton · 9 audio + 21 MIDI · playthrough video",
    keywords: [
      "techno ableton template",
      "drumcode style ableton template",
      "underground techno template",
      "techno project file",
      "dark techno ableton template",
      "techno ableton live template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "9 audio channels + 21 MIDI channels",
      "Fully mixed & mastered",
      "Screen-recorded playthrough of the project",
    ],
    image: "/shop/drumcode-style-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/drumcode-style.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Drumcode Style Ableton Project by Steven Angel.rar",
    fileSize: "646 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "9 audio channels",
        "21 MIDI channels",
        "Full track render (WAV + MP3)",
        "Screen-recorded playthrough of the project (video)",
      ],
      notes: [
        "128 BPM",
        "Plugin used: Sylenth1",
      ],
    },
    seoTags: [
      "Techno Template",
      "Drumcode Style",
      "Underground Techno",
      "Dark Techno",
      "128 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "michael-bibi-tech-house",
    slug: "tech-house-ableton-live-template-michael-bibi-cloonee-style-126-bpm",
    enabled: true,
    type: "template",
    name: "Michael Bibi Style Tech House",
    headline: "Michael Bibi / Cloonee / Solid Grooves Style Tech House Template",
    seoTitle: "Michael Bibi / Cloonee Style Tech House Ableton Live Template (126 BPM) | Steven Angel",
    seoDescription:
      "Michael Bibi / Cloonee / Solid Grooves style Tech House Ableton Live project. 126 BPM, 21 audio + 3 MIDI channels, fully mixed and mastered, no external plugins.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Tech House",
    daw: "Ableton Live",
    bpm: 126,
    musicalKey: null,
    description:
      "A Michael Bibi / Cloonee / Solid Grooves style Tech House Ableton project. A great way to start your track from a perfectly mixed and mastered project and see the inside of a professionally produced track: learn the secrets of the drums, bass and synths of this style. Fully mixed and mastered and ready to go.",
    shortDescription: "Ableton · 21 audio + 3 MIDI · no external plugins",
    keywords: [
      "tech house ableton template",
      "michael bibi style ableton template",
      "cloonee style ableton template",
      "solid grooves style template",
      "tech house project file",
      "tech house ableton live template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "21 audio channels + 3 MIDI channels",
      "Fully mixed & mastered",
      "No external plugins or VSTs",
    ],
    image: "/shop/michael-bibi-tech-house-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/michael-bibi-tech-house.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Tec House - Clonee MIchel BiBi Style Project",
    fileSize: "777 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "21 audio channels",
        "3 MIDI channels",
      ],
      notes: [
        "126 BPM",
        "No external plugins or VSTs required",
      ],
    },
    seoTags: [
      "Tech House Template",
      "Michael Bibi Style",
      "Cloonee Style",
      "Solid Grooves Style",
      "126 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "indie-dance-melodic-house",
    slug: "indie-dance-melodic-house-ableton-live-template-hot-since-82-solomun-style-124-bpm",
    enabled: true,
    type: "template",
    name: "Indie Dance / Melodic House",
    headline: "Hot Since 82 / Solomun / Jamie Jones Style Template",
    seoTitle: "Indie Dance / Melodic House Ableton Live Template (Hot Since 82 · Solomun Style) | Steven Angel",
    seoDescription:
      "Indie Dance / Melodic House Ableton Live project in the style of Hot Since 82, Solomun and Jamie Jones. 124 BPM, 19 audio + 7 MIDI channels, fully mixed and mastered, no external plugins.",
    price: 19,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Indie Dance / Melodic House",
    daw: "Ableton Live",
    bpm: 124,
    musicalKey: null,
    description:
      "Want that clubby sound of Hot Since 82, Solomun and Jamie Jones? Check out this template, fully mixed and mastered. You can use the drums, bass, melodies and FX channels in your own productions. This Ableton template will be the key to improving your production skills.",
    shortDescription: "Ableton · 19 audio + 7 MIDI · no external plugins",
    keywords: [
      "indie dance ableton template",
      "melodic house ableton template",
      "hot since 82 style ableton template",
      "solomun style ableton template",
      "jamie jones style ableton template",
      "melodic house project file",
      "indie dance ableton live template",
      "premium ableton templates",
    ],
    features: [
      "Full Ableton Live project",
      "19 audio channels + 7 MIDI channels",
      "Fully mixed & mastered",
      "No external plugins or VSTs",
    ],
    image: "/shop/indie-dance-melodic-house-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/indie-dance-melodic-house.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Indie Dance 2021 Project",
    fileSize: "460 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton project file (made in Live 10)",
        "19 audio channels",
        "7 MIDI channels",
        "Full track render (WAV + MP3)",
      ],
      notes: [
        "124 BPM",
        "No external plugins or VSTs required",
      ],
    },
    seoTags: [
      "Indie Dance Template",
      "Melodic House Template",
      "Hot Since 82 Style",
      "Solomun Style",
      "Jamie Jones Style",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "psy-trance-starter-kits",
    slug: "psy-trance-starter-kits-ableton-template-145-bpm",
    enabled: true,
    type: "template",
    name: "Psy Trance Starter Kits",
    headline: "5 Starter Kits + Ableton Template",
    seoTitle: "Psy Trance Starter Kits: 5 Kits + Ableton Template (145 BPM) | Steven Angel",
    seoDescription:
      "5 psytrance starter kits (Offbeat, Running Man, Speed, African Queen, Cairo Psy) plus an Ableton Live template. 145 BPM, 39 loops in 24-bit WAV, fully mixed and mastered.",
    price: 14,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Psy Trance",
    daw: "Ableton Live",
    bpm: 145,
    musicalKey: null,
    description:
      "Want to level up your psytrance production skills? This is the starter kit for you: 5 banging psytrance starter kits, fully mixed and mastered and ready to go. Offbeat, Running Man, Speed, African Queen and Cairo Psy, plus an Ableton template.",
    shortDescription: "5 starter kits · 39 loops · Ableton template",
    keywords: [
      "psy trance sample pack",
      "psytrance starter kit",
      "psy trance ableton template",
      "psytrance loops",
      "offbeat psy bass loops",
      "psy trance production kit",
      "psytrance ableton project",
    ],
    features: [
      "5 starter kits, 39 loops",
      "Ableton Live template",
      "Fully mixed & mastered",
      "All WAV 24-bit",
    ],
    image: "/shop/psy-trance-starter-kits-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/psy-trance-starter-kits.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Psy Trance - 5 Starter Kits + Ableton Template By Steven Angel.zip",
    fileSize: "103 MB",
    specs: {
      daw: "Ableton Live",
      includes: [
        "Ableton template (made in Live 10)",
        "Offbeat kit",
        "Running Man kit",
        "Speed kit",
        "African Queen kit",
        "Cairo Psy kit",
      ],
      notes: [
        "145 BPM",
        "All loops WAV 24-bit",
      ],
    },
    seoTags: [
      "Psy Trance Kits",
      "Psytrance Loops",
      "Ableton Template",
      "Starter Kits",
      "145 BPM",
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "hard-techno-warrior",
    slug: "hard-techno-sample-pack-way-of-the-warrior-wav",
    enabled: true,
    type: "template",
    name: "Way of the Warrior",
    headline: "Hard Techno Sample Pack",
    seoTitle: "Way of the Warrior: Hard Techno Sample Pack (WAV) | Steven Angel",
    seoDescription:
      "Hard techno sample pack, Way of the Warrior: 10 drum loop kits, 30 bass, synth and extra loops, 60 one-shots. 141 WAV files, 24-bit, made for hard techno producers.",
    price: 14,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Hard Techno",
    daw: "Sample Pack",
    bpm: null,
    musicalKey: null,
    description:
      "The way of the techno warrior goes through this sample pack. A tailor-made, one-of-a-kind pack where every sample and loop is usable and made specifically for the hard techno producer and artist. You won't use just a few samples and waste your money: you will use all of them.",
    shortDescription: "141 WAV files · 10 drum kits + 30 loops + 60 one-shots",
    keywords: [
      "hard techno sample pack",
      "hard techno loops",
      "hard techno drum loops",
      "hard techno kicks",
      "techno one shots",
      "industrial techno samples",
      "hard techno wav samples",
    ],
    features: [
      "141 WAV files, 24-bit",
      "10 drum loop kits, split into layers",
      "10 bass loops, 10 synth loops, 10 extra loops",
      "60 one-shots: kick, snare, hi-hat, percussion, bass, synth",
    ],
    image: "/shop/hard-techno-warrior-cover.webp",
    previewVideoUrl: null,
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/hard-techno-warrior.mp3",
    dropboxPath:
      "/Ghost Tracks templates sample packs/Dl BandCamp/Hard_Techno_Sample__-_Way_of_the_Warrior.zip",
    fileSize: "199 MB",
    specs: {
      includes: [
        "10 drum loop kits (full, kick, no-kick, hi-hat and percussion layers)",
        "10 bass loops",
        "10 synth loops",
        "10 extra loops",
        "10 kick, 10 snare, 10 hi-hat, 10 percussion, 10 bass and 10 synth one-shots",
      ],
      notes: [
        "All WAV 24-bit",
        "Loops from 124 to 140 BPM",
      ],
    },
    seoTags: [
      "Hard Techno Samples",
      "Techno Loops",
      "Drum Loops",
      "One-Shots",
      "Sample Pack",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // Batidor: Steven's own percussion sampler plugin. $7 (Steven, 18.10.2026).
  // Facts follow the VST PLUGIN BUILDER handoff ("BATIDOR - website info.md").
  // The file is a .dmg in R2 (products/batidor-0.3.1.dmg), not a Dropbox ZIP.
  // The installer is unsigned, so the notes carry the "Open Anyway" steps.
  // No rating: it has no reviews yet.
  {
    id: "batidor",
    slug: "batidor-percussion-sampler-plugin-au-vst3-mac",
    enabled: true,
    type: "plugin",
    name: "Batidor",
    headline: "Percussion Sampler Plugin for Afro, Latin & House",
    seoTitle: "Batidor: Percussion Sampler Plugin (AU / VST3, Mac) | Steven Angel",
    seoDescription:
      "Batidor is a percussion sampler plugin for Afro, Latin and house grooves: 11 drums and hand drums, Deep / Warm / Bright congas, bongos, djembe and darbuka, and 483 samples by The Angels. AU + VST3 for macOS. $7.",
    price: 7,
    currency: "USD",
    badge: "NEW",
    badgeColor: "cyan",
    genre: "Afro / Latin / House",
    daw: "AU + VST3 Plugin",
    bpm: null,
    musicalKey: null,
    description:
      "A percussion sampler for Afro, Latin and house grooves: eleven drums and hand drums on one stage, with Deep, Warm and Bright characters for congas, bongos, djembe and darbuka. Play the whole groove from one MIDI clip in Ensemble mode, or spread one instrument across the keyboard in Solo mode. Every instrument has its own channel strip and its own output. Ships with 483 samples by The Angels.",
    shortDescription: "Percussion sampler · 11 instruments · 483 samples · AU + VST3 (Mac)",
    keywords: [
      "percussion sampler plugin",
      "afro house percussion plugin",
      "conga vst",
      "bongo plugin",
      "djembe vst",
      "darbuka plugin",
      "latin percussion vst",
      "hand drum sampler",
      "afro house drums vst",
      "au vst3 percussion plugin mac",
    ],
    features: [
      "11 instruments, kick to darbuka",
      "Ensemble and Solo modes",
      "Deep / Warm / Bright hand drums",
      "Built-in mixer, 12 stereo outs",
      "483 samples by The Angels",
      "AU + VST3 for macOS",
    ],
    image: "/shop/batidor-cover.webp",
    previewVideoUrl: null,
    // Demos played on Batidor itself (Steven's "baridor demo" folder, 18.10;
    // the solo demo left out on his word).
    audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/batidor-ensemble-1.mp3",
    audioLoopsLabel: "Listen to 3 more demos played on Batidor",
    audioLoops: [
      { title: "Ensemble 2", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/batidor-ensemble-2.mp3" },
      { title: "Loop 1", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/batidor-loop-1.mp3" },
      { title: "Loop 2", audioUrl: "https://ghost-backend-production-adb6.up.railway.app/shop/media/audio/batidor-loop-2.mp3" },
    ],
    dropboxPath: null,
    fileSize: "72 MB",
    specs: {
      daw: "Any AU / VST3 host on macOS (tested: Ableton Live, Logic Pro)",
      whatYouGet: [
        "11 instruments: kick, snare, clap, hi-hat, toms, congas, bongos, djembe, darbuka, shaker, perc",
        "Ensemble mode: every instrument in its own octave, so one MIDI clip holds the whole groove",
        "Solo mode: one instrument across the keyboard, every sample on its own key",
        "Hand-drum characters Deep / Warm / Bright: a low and a high drum played Dum / Slap / Tek, up to 4 round-robin variations per stroke",
        "A playable stage in four scenes: Studio, Party, Beach, Street",
        "Built-in mixer: 3-band EQ, drive, compressor, reverb send, pan, level and meter per instrument",
        "Multi out: 12 stereo outputs (Main + one per instrument)",
        "Root-note detection, tuning in semitones and cents",
        "Drop any folder of one-shots onto it and it sorts them into instruments",
        "3 kits with 483 samples by The Angels: Full Kit (all 483), One Shots (136), Loop Cuts (347)",
      ],
      notes: [
        "Mac only: macOS 10.15 or later, Apple Silicon and Intel. No Windows version.",
        "In your DAW it is listed under Nuonda > Batidor.",
        "The installer is not signed with an Apple Developer ID, so macOS warns the first time. On macOS 15 or later: click Done, then System Settings > Privacy & Security > Open Anyway. On older macOS: right-click the .pkg and choose Open.",
        "Install steps in English and Hebrew are inside the download.",
      ],
    },
    seoTags: ["Percussion Plugin", "AU / VST3", "Afro House Drums", "Latin Percussion", "Hand Drums"],
  },

  // ─────────────────────────────────────────────────────────
  // HIDDEN TEST PRODUCT — accessible only via direct URL, not in shop grid
  {
    id: "test-1-dollar",
    slug: "test-purchase-1-dollar",
    enabled: true,
    type: "template",
    name: "Test Purchase ($1)",
    headline: "PayPal Flow Test",
    seoTitle: "Test Purchase | Steven Angel",
    seoDescription: "Test purchase for verifying PayPal checkout flow.",
    price: 1,
    currency: "USD",
    badge: null,
    badgeColor: null,
    genre: "Test",
    daw: "N/A",
    bpm: null,
    musicalKey: null,
    description: "This is a $1 test product to verify the PayPal checkout flow works end-to-end. Not a real product.",
    shortDescription: "Test only",
    keywords: [],
    features: [],
    image: "/shop/masterclass-cover.webp",
    previewVideoUrl: null,
    audioUrl: null,
    dropboxPath: null,
    fileSize: null,
    specs: null,
    seoTags: [],
  },
];

// Helper to get only enabled products
export const getActiveProducts = () => PRODUCTS.filter((p) => p.enabled);

// Helper to find a product by ID
export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

// Helper to find a product by URL slug (for /shop/:slug pages)
export const getProductBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

// Build a "spec line" for SEO/display: "Ableton Live 11 · Afro House · 122 BPM · Fm"
// Gracefully omits BPM/key if not yet filled in
export const getProductSpecs = (product) => {
  const parts = [product.daw, product.genre];
  if (product.bpm) parts.push(`${product.bpm} BPM`);
  if (product.musicalKey) parts.push(product.musicalKey);
  return parts.join(" · ");
};

// Sort order for the shop grid (best sellers first)
export const SHOP_DISPLAY_ORDER = [
  "afro-house-masterclass",
  "batidor",
  "balkan-boy",
  "maria-maria",
  "el-barrio",
  "indie-dance-nu-disco",
  "dirty-tech-house",
  "mega-bundle",
  "solomun-arabian",
  "darbuka-loops",
  "moog-loops-samples",
  // Bandcamp products added 4.12.2026
  "angels-fight-for-your-right",
  "trumpet-love",
  "super-flu-mambo",
  "arabian-nights",
  "drumcode-style",
  "michael-bibi-tech-house",
  "indie-dance-melodic-house",
  "psy-trance-starter-kits",
  "hard-techno-warrior",
];

// Get products in display order
export const getOrderedProducts = () => {
  const active = getActiveProducts();
  return SHOP_DISPLAY_ORDER.map((id) => active.find((p) => p.id === id)).filter(Boolean);
};
