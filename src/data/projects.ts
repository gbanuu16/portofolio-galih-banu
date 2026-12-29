export type ProjectCategory =
  | "Software Engineering"
  | "Graphic Design"
  | "Motion Graphics"
  | "AI-Native Video";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectVideoItem {
  youtubeId: string;
  title: string;
  tag: string;
  duration?: string;
}

export interface ProjectGalleryItem {
  src: string;
  title: string;
  category: string;
  tag: string;
  swatch?: string;
  caption?: string;
  aspect?: "square" | "wide";
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  duration: string;
  technologies: string[];
  link: string;
  linkLabel?: string;
  liveUrl?: string;
  embedUrl?: string;
  prototypeEmbedUrl?: string;
  videos?: ProjectVideoItem[];
  videoChannelLabel?: string;
  videoWorkflowBadge?: string;
  gallery?: ProjectGalleryItem[];
  gallerySummary?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  visual: {
    from: string;
    via: string;
    to: string;
    label: string;
  };
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    deliverables: string[];
    metrics: ProjectMetric[];
  };
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Software Engineering",
  "Graphic Design",
  "Motion Graphics",
  "AI-Native Video",
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: "sahabat-anak-indonesia",
    title: "Sahabat Anak Indonesia",
    description:
      "Full-stack nonprofit foundation platform (Thesis / Skripsi) featuring public programs, online donation & transfer receipt verification, volunteer registration, and a JWT-protected admin dashboard.",
    category: "Software Engineering",
    year: "2025 — 2026",
    role: "Full-Stack Developer & UI/UX Designer",
    duration: "Thesis Build",
    technologies: [
      "SvelteKit (Svelte 5)",
      "TypeScript",
      "Tailwind CSS",
      "Bun",
      "Elysia",
      "MySQL",
      "Drizzle ORM",
      "JWT & Swagger",
    ],
    link: "https://github.com/gbanuu16/sahabat-anak",
    linkLabel: "Open GitHub Repo",
    liveUrl: "https://gbanuu16.github.io/sahabat-anak/",
    image: "/images/sahabat-anak-preview.png",
    visual: {
      from: "#0a221c",
      via: "#071411",
      to: "#050505",
      label: "FULL-STACK // NONPROFIT PLATFORM",
    },
    caseStudy: {
      overview:
        "Built end-to-end as an S1 Sistem Informasi thesis project for Yayasan Sahabat Anak Indonesia — uniting public awareness pages (programs, news, events, team), transparent online donations with transfer-proof uploads, volunteer onboarding, and a full CRUD admin dashboard.",
      challenge:
        "Nonprofit workflows require trustworthy donation verification, safe receipt uploads without file-spoofing vulnerabilities, clear API documentation, and reliable zero-cost deployment.",
      solution:
        "Architected a SvelteKit (Svelte 5) + TypeScript frontend paired with a Bun/Elysia REST API backed by MySQL & Drizzle ORM, secured with JWT auth, Zod validation, rate limiting, MIME + magic-byte upload verification, Swagger docs, and automated GitHub Actions deployment to GitHub Pages.",
      deliverables: [
        "Public portal (Programs, News, Events, Team, Volunteer form)",
        "Online donation flow with transfer receipt upload & reports",
        "JWT-authenticated Admin CRUD Dashboard",
        "Swagger-documented REST API with Zod, rate limiting & magic-byte validation",
        "CI/CD pipeline via GitHub Actions",
      ],
      metrics: [
        { label: "Stack", value: "Svelte 5 + Bun" },
        { label: "API Docs", value: "Swagger + Zod" },
        { label: "Deploy", value: "GH Actions" },
      ],
    },
  },
  {
    id: 2,
    slug: "ai-video-production-pipeline",
    title: "AI Video Production Pipeline",
    description:
      "100% Full-AI YouTube production on @ai-zaman-now powered by FFrames in Rust and custom Claude Code skills I engineered — automating script-to-1080p60 Vox-style explainer edits end-to-end.",
    category: "AI-Native Video",
    year: "2026",
    role: "AI Video Editor & Pipeline Developer · AI Zaman Now",
    duration: "11 Published Videos",
    technologies: [
      "Rust",
      "FFrames",
      "Custom Claude Skills",
      "Claude Code",
      "mlx-whisper",
      "FFmpeg",
      "Python",
      "three.js",
    ],
    link: "https://www.youtube.com/@ai-zaman-now/videos",
    linkLabel: "Open @ai-zaman-now",
    videoChannelLabel: "@ai-zaman-now",
    videoWorkflowBadge: "100% FULL AI · FFRAMES (RUST) + CUSTOM SKILLS",
    videos: [
      {
        youtubeId: "ypXowWK7yFo",
        title: "Vibe Coding: Buat Aplikasi Tanpa Perlu Ngerti Coding",
        tag: "Full AI · FFrames",
        duration: "5:02",
      },
      {
        youtubeId: "dcd5DQVC4nk",
        title: "Kenapa AI Bisa Ngarang Jawaban",
        tag: "Full AI · Vox Rust",
        duration: "6:38",
      },
      {
        youtubeId: "zNy1vbk9gyo",
        title: "Apa itu MCP (Model Context Protocol) ?",
        tag: "Full AI · FFrames",
        duration: "5:58",
      },
      {
        youtubeId: "5O_MRl5bW-Q",
        title: "Belajar AI Claude Code untuk Pemula",
        tag: "Full AI · Course",
        duration: "2:25:34",
      },
      {
        youtubeId: "VVK_O9ukrlU",
        title: "Apa itu Skills di AI Agent",
        tag: "Full AI · FFrames",
        duration: "5:33",
      },
      {
        youtubeId: "FcgR5gq376Y",
        title: "Cara Nge prompt yang Benar dengan AI",
        tag: "Full AI · Explainer",
        duration: "6:40",
      },
      {
        youtubeId: "8Vm76a6KEQ8",
        title: "Bikin Karyawan AI dengan OpenBot",
        tag: "Full AI · Motion",
        duration: "7:15",
      },
      {
        youtubeId: "u2d7P0wLOyY",
        title: "Berkenalan dengan OpenClaw untuk Pemula",
        tag: "Full AI · Editing",
        duration: "6:14",
      },
      {
        youtubeId: "L3e_wP_hAlE",
        title: "Belajar AI Claude untuk Pemula",
        tag: "Full AI · Course",
        duration: "2:46:39",
      },
      {
        youtubeId: "eopuMbWn9mw",
        title: "ChatGPT vs Gemini vs Claude. Bagusan Mana?",
        tag: "Full AI · Comparison",
        duration: "6:11",
      },
      {
        youtubeId: "099RY8yJkv8",
        title: "Perbedaan AI, Chatbot dan Agentic AI",
        tag: "Full AI · Motion",
        duration: "7:08",
      },
    ],
    visual: {
      from: "#2a0808",
      via: "#120a14",
      to: "#060606",
      label: "YOUTUBE // @AI-ZAMAN-NOW · FULL AI RUST FFRAMES",
    },
    caseStudy: {
      overview:
        "Showcased live across all 11 videos on the AI Zaman Now YouTube channel (@ai-zaman-now), this project is a 100% Full-AI video production pipeline built on FFrames (Rust) and custom Claude Code skills I authored (including my Vox-style talking-head collage explainer skills). From raw talking-head footage and script, the AI pipeline handles transcription, silence/retake cutting, LUT color grading, scene planning, programmatic Rust SVG/Skia motion graphics, real web-source highlighting, SFX timing, audio ducking, layout QA, and final 1080p60 MP4 rendering.",
      challenge:
        "Producing high-retention Vox-style technical explainers manually — trimming retakes, designing per-sentence collages, building UI simulations, syncing sound effects frame-by-frame, and checking speaker occlusion — normally takes days per episode.",
      solution:
        "Engineered reusable custom Claude Code skills backed by FFrames in Rust (`svgr!`, timeline springs, Skia rendering), mlx-whisper transcription, Python helper scripts, FFmpeg encoding, and automated frame/layout inspection so full YouTube episodes on @ai-zaman-now are generated and rendered completely through code and AI.",
      deliverables: [
        "11 published Full-AI YouTube episodes & courses on @ai-zaman-now",
        "Custom Claude Code video editing skills (Vox-style collage & talking-head automation)",
        "FFrames (Rust) programmatic motion graphics, split-screen simulations & torn-paper transitions",
        "Automated mlx-whisper transcription, retake cutting & LUT color grading pipeline",
        "Frame-accurate SFX placement, music ducking (-16 LUFS) & layout QA checks",
      ],
      metrics: [
        { label: "Channel", value: "@ai-zaman-now" },
        { label: "Engine", value: "FFrames · Rust" },
        { label: "Production", value: "100% Full AI" },
      ],
    },
  },
  {
    id: 3,
    slug: "khannedy-capcut-editorial",
    title: "Khannedy Editorial — Pure CapCut",
    description:
      "Long-form YouTube commentary & tech essay editing for @khannedy — every single video crafted 100% manually in CapCut without AI, showcasing pure editorial pacing, typography, B-roll & sound design.",
    category: "Motion Graphics",
    year: "2025 — 2026",
    role: "Video Editor · @khannedy (Eko Kurniawan Khannedy)",
    duration: "5 Published Episodes",
    technologies: [
      "CapCut",
      "100% Manual (No AI)",
      "Narrative Pacing",
      "Kinetic Typography",
      "B-Roll Compositing",
      "Sound Design & Grading",
    ],
    link: "https://www.youtube.com/@khannedy",
    linkLabel: "Open @khannedy",
    videoChannelLabel: "@khannedy",
    videoWorkflowBadge: "100% MANUAL · CAPCUT (WITHOUT AI)",
    videos: [
      {
        youtubeId: "jH4EIQXpA1Q",
        title: "Kenapa Bank Benci Blockchain",
        tag: "CapCut · No AI",
        duration: "9:54",
      },
      {
        youtubeId: "6d2KuiZDFrg",
        title: "Kenapa Sekarang Susah Cari Kerja?",
        tag: "CapCut · No AI",
        duration: "9:26",
      },
      {
        youtubeId: "-FmOfTq_n18",
        title: "Kok bisa akun bank dihack?",
        tag: "CapCut · No AI",
        duration: "8:42",
      },
      {
        youtubeId: "zsGcaD6M9wk",
        title: "AI Bisa Membahayakan Manusia",
        tag: "CapCut · No AI",
        duration: "11:57",
      },
      {
        youtubeId: "0YaGVg-nJdw",
        title: "AI Bikin Penggunanya Bodoh",
        tag: "CapCut · No AI",
        duration: "9:14",
      },
    ],
    visual: {
      from: "#072230",
      via: "#09101a",
      to: "#050505",
      label: "YOUTUBE // @KHANNEDY · CAPCUT NO-AI",
    },
    caseStudy: {
      overview:
        "Complete YouTube editing portfolio for Eko Kurniawan Khannedy's personal channel (@khannedy). Every single episode published on this channel was edited 100% manually in CapCut with zero AI editing automation or AI-generated motion pipelines — demonstrating hands-on editorial judgment, rhythmic cutting, bespoke visual callouts, and retention-focused storytelling.",
      challenge:
        "Keeping 8-to-12-minute talking-head tech & career essays engaging from start to finish without relying on AI automation requires tight manual pacing, intentional visual hierarchy, and crisp audio transitions.",
      solution:
        "Crafted each episode completely by hand inside CapCut — layering clean jump-cut rhythms, manual keyframed animations, contextual B-roll & news/reference cutouts, kinetic text emphasis, subtle SFX accents, and consistent color grading.",
      deliverables: [
        "All 5 published long-form YouTube episodes on @khannedy (8–12 min each)",
        "100% manual CapCut timeline editing with zero AI tools or automation",
        "Hand-keyframed visual callouts, kinetic typography & B-roll compositing",
        "Retention-oriented narrative pacing, sound design & color finishing",
      ],
      metrics: [
        { label: "Channel", value: "@khannedy" },
        { label: "Software", value: "Pure CapCut" },
        { label: "AI Usage", value: "0% · Manual" },
      ],
    },
  },
  {
    id: 4,
    slug: "pzn-algorithm-motion-reels",
    title: "Algorithm & 3D Voxel Motion",
    description:
      "Educational algorithm motion graphics for Programmer Zaman Now YouTube (Binary Search, B+Tree, Heap & Priority Queue) alongside lip-synced 3D cartoon & voxel shorts built in three.js.",
    category: "Motion Graphics",
    year: "2025 — 2026",
    role: "Video Editor & Motion Designer · Programmer Zaman Now",
    duration: "Full-Time Production",
    technologies: [
      "three.js (WebGL)",
      "React (Remotion)",
      "HyperFrames",
      "CapCut",
      "OBS Studio",
      "Motion Graphics",
      "Color Grading",
    ],
    link: "https://www.youtube.com/@gbanu16",
    linkLabel: "Open @gbanu16",
    videoChannelLabel: "@gbanu16",
    videoWorkflowBadge: "3D MOTION & VOXEL SHORTS",
    videos: [
      {
        youtubeId: "zaO3lwdpxZ8",
        title: "Kenapa Susi ledakkan 556 kapal pencuri ikan, bukan dilelang?",
        tag: "3D Animation Short",
      },
      {
        youtubeId: "vAQFW3rVOrI",
        title: 'Tulisan "hilang bukan tanggung jawab pengelola" itu ILEGAL!',
        tag: "3D Cartoon Short",
      },
      {
        youtubeId: "Bc0mC06v67o",
        title: "Tol di atas laut pakai 10 juta bambu, kok nggak lapuk?",
        tag: "Storytelling Short",
      },
      {
        youtubeId: "RjBFEgAgP0g",
        title: "Marvel buktikan X-Men bukan manusia demi hemat pajak jutaan dolar!",
        tag: "Explainer Short",
      },
      {
        youtubeId: "jWxUc1b9Q1U",
        title: "Buang 96 juta bola plastik ke air minum, malah hemat $250 juta!",
        tag: "3D Motion Short",
      },
      {
        youtubeId: "g4E0FkM_DJU",
        title: "Modal Puding 25 Sen Dapat 1,25 Juta Mil Pesawat! Jenius atau Licik?",
        tag: "Animated Short",
      },
    ],
    visual: {
      from: "#1e2206",
      via: "#0d1007",
      to: "#050505",
      label: "MOTION // @GBANU16 & 3D VOXEL",
    },
    caseStudy: {
      overview:
        "Visualized core computer science concepts — Binary Search, B+Tree, Heap, and Priority Queue — through clear step-by-step motion graphics for Programmer Zaman Now, alongside viral 3D cartoon and animated storytelling shorts published on my personal channel (@gbanu16).",
      challenge:
        "Abstract data structures and algorithms are hard for viewers to follow with static slides, while short-form audiences demand fast visual pacing and expressive character animation.",
      solution:
        "Built deterministic, frame-accurate algorithm visualizers and three.js 3D voxel/cartoon scenes with automated lip sync, crisp typography overlays, and dynamic pacing tailored for both 16:9 long-form and 9:16 shorts on @gbanu16.",
      deliverables: [
        "Published 3D cartoon & storytelling shorts on @gbanu16",
        "Step-by-step algorithm visualizers (Binary Search, B+Tree, Heap)",
        "3D cartoon & lip-synced 3D voxel vertical shorts (three.js)",
        "Channel visual identity assets & live streaming overlays (OBS)",
      ],
      metrics: [
        { label: "Channel", value: "@gbanu16" },
        { label: "3D Engine", value: "three.js WebGL" },
        { label: "Formats", value: "16:9 & 9:16" },
      ],
    },
  },
  {
    id: 5,
    slug: "glamstitch-ai-catalog",
    title: "Glamstitch AI Apparel Catalog",
    description:
      "End-to-end AI Flow apparel lookbook & studio catalog system for Glamstitch Konveksi — producing 488 consistent model renders across 61 fabric colorways and 8 Men, Women, and Kids lines.",
    category: "Graphic Design",
    year: "2025 — 2026",
    role: "AI Visual Director & Graphic Designer · Glamstitch Konveksi",
    duration: "488-SKU Catalog",
    technologies: [
      "AI Flow",
      "Art Direction",
      "Apparel Catalog",
      "Color Grading",
      "Adobe Photoshop",
      "Brand Visuals",
    ],
    link: "https://www.behance.net/gbanu16",
    linkLabel: "View More on Behance",
    image: "/images/glamstitch/master-board.jpg",
    imageFit: "contain",
    imageBg: "#f6f6f1",
    gallerySummary: "488 Studio SKUs · 61 Colorways · 8 Model Lines · AI Flow",
    gallery: [
      {
        src: "/images/glamstitch/master-board.jpg",
        title: "Look 01 — Master Board & Storyboard",
        category: "Master Board",
        tag: "AI Flow · Character & Fabric Sheet",
        swatch: "#9ea3a8",
        caption:
          "Multi-angle master reference (Front, 3/4, Side, Back) + collar & fabric close-ups used to lock studio lighting and model identity across all 61 colorways.",
        aspect: "wide",
      },
      {
        src: "/images/glamstitch/men-short-sage-green.jpg",
        title: "Sage Green — Men Short Sleeve",
        category: "Men",
        tag: "Men · Short Sleeve",
        swatch: "#8a9984",
        caption:
          "Consistent studio portrait, cotton drape, and color fidelity generated via AI Flow.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/men-short-burgundy.jpg",
        title: "Burgundy — Men Short Sleeve",
        category: "Men",
        tag: "Men · Short Sleeve",
        swatch: "#6b2330",
        caption:
          "Deep reactive cotton tone matched to Glamstitch's physical fabric swatch book.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/men-long-navy.jpg",
        title: "Navy — Men Long Sleeve",
        category: "Men",
        tag: "Men · Long Sleeve",
        swatch: "#1f2b40",
        caption:
          "Same model identity extended seamlessly into the long-sleeve SKU catalog line.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/women-short-terracotta.jpg",
        title: "Terracotta — Women Short Sleeve",
        category: "Women",
        tag: "Women · Short Sleeve",
        swatch: "#a9523b",
        caption:
          "Clean e-commerce framing with accurate warm terracotta fabric shading.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/women-short-lavender.jpg",
        title: "Lavender — Women Short Sleeve",
        category: "Women",
        tag: "Women · Short Sleeve",
        swatch: "#b29bd1",
        caption:
          "Soft pastel colorway preserving natural studio highlights and collar rib detail.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/women-long-dusty-pink.jpg",
        title: "Dusty Pink — Women Long Sleeve",
        category: "Women",
        tag: "Women · Long Sleeve",
        swatch: "#c79aa3",
        caption:
          "Identical female model identity adapted for Glamstitch's long-sleeve collection.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/kids-boy-short-denim-blue.jpg",
        title: "Denim Blue — Kids Boy Short Sleeve",
        category: "Kids",
        tag: "Kids Boy · Short Sleeve",
        swatch: "#4f6887",
        caption:
          "Dedicated kids boy studio line covering all 61 catalog colors.",
        aspect: "square",
      },
      {
        src: "/images/glamstitch/kids-girl-long-dusty-peach.jpg",
        title: "Dusty Peach — Kids Girl Long Sleeve",
        category: "Kids",
        tag: "Kids Girl · Long Sleeve",
        swatch: "#db9384",
        caption:
          "Dedicated kids girl long-sleeve line maintaining uniform lighting and framing.",
        aspect: "square",
      },
    ],
    visual: {
      from: "#22241d",
      via: "#11120f",
      to: "#050505",
      label: "AI FLOW // GLAMSTITCH 488-SKU CATALOG",
    },
    caseStudy: {
      overview:
        "Produced a complete commercial apparel lookbook and product catalog for Glamstitch Konveksi using AI Flow — replacing costly multi-day studio photoshoots across hundreds of blank-tee variants with a repeatable, color-accurate AI studio workflow spanning Men, Women, Kids Boy, and Kids Girl in both Short Sleeve and Long Sleeve cuts.",
      challenge:
        "Photographing 61 fabric colorways across 4 model demographics and 2 sleeve lengths (488 total SKUs) traditionally demands massive studio budgets, wardrobe logistics, and weeks of retouching while struggling to keep pose and lighting uniform.",
      solution:
        "Designed master character reference boards and multi-angle storyboards first, then drove systematic AI Flow colorway generation paired with Photoshop QC to lock facial identity, neutral studio backdrops, collar stitching, and cotton texture across every single SKU.",
      deliverables: [
        "Master character & multi-angle presentation sheets (Front, 3/4, Side, Back, Close-up)",
        "488 studio-ready catalog images across 8 lines (Men, Women, Kids Boy, Kids Girl × Short & Long Sleeve)",
        "61 color-matched cotton swatches (Sage Green, Burgundy, Terracotta, Navy, Dusty Pink, Denim Blue & more)",
        "Marketplace & wholesale lookbook exports ready for e-commerce and print",
      ],
      metrics: [
        { label: "Total SKUs", value: "488 Renders" },
        { label: "Colorways", value: "61 Colors" },
        { label: "Model Lines", value: "8 Studio Sets" },
      ],
    },
  },
  {
    id: 6,
    slug: "web-portal-admin-cms-uiux",
    title: "Web Portal & Admin CMS UI/UX",
    description:
      "End-to-end DPMD Subang institutional web portal & 9-screen Admin CMS dashboard designed in Figma — featuring landing page, profile, news, public aspirations, JDIH, agenda, and full content management flows.",
    category: "Graphic Design",
    year: "2024",
    role: "UI/UX Designer",
    duration: "2024 Figma Build",
    technologies: [
      "Figma",
      "UI/UX Design",
      "Design System",
      "Admin Dashboard",
      "Information Architecture",
    ],
    link: "https://www.figma.com/design/hpHajh9Gs2D4mfcuqEz6ci/Untitled?node-id=0-1&p=f&t=U4iTOs18GmgCeglW-0",
    linkLabel: "Open in Figma",
    liveUrl:
      "https://www.figma.com/proto/hpHajh9Gs2D4mfcuqEz6ci/Untitled?node-id=1-1760&starting-point-node-id=1%3A1760&scaling=scale-down-width&content-scaling=fixed",
    image: "/images/web-portal-dpmd-preview.jpg",
    prototypeEmbedUrl:
      "https://embed.figma.com/proto/hpHajh9Gs2D4mfcuqEz6ci/Untitled?embed-host=share&node-id=1-1760&starting-point-node-id=1%3A1760&scaling=scale-down-width&content-scaling=fixed&hide-ui=1",
    embedUrl:
      "https://embed.figma.com/design/hpHajh9Gs2D4mfcuqEz6ci/Untitled?embed-host=share&node-id=0-1&page-selector=1&theme=dark",
    visual: {
      from: "#2b2404",
      via: "#151407",
      to: "#050505",
      label: "FIGMA // PORTAL & ADMIN CMS UI/UX",
    },
    caseStudy: {
      overview:
        "Crafted a complete 20+ screen institutional web portal and Admin CMS design system in Figma (2024), pairing a bold yellow-and-green public portal (Homepage, Visi & Misi, Struktur Organisasi, Tentang Kami, Berita, Dokumen/Pengumuman, Hubungi Kami) with a structured authentication and multi-module admin dashboard.",
      challenge:
        "Institutional portals often suffer from cluttered navigation and inconsistent visual styling between public information pages and internal admin dashboards.",
      solution:
        "Unified both public-facing pages and 9 internal CMS management views under a cohesive Figma design system with clear typographic hierarchy, scannable data tables, and streamlined editorial workflows.",
      deliverables: [
        "Public portal screens (Home, Visi & Misi, Struktur Organisasi, Berita, Kontak)",
        "Document/announcement archive & detail templates",
        "Admin Login & 9-screen CMS CRUD dashboard UI",
        "Reusable Figma color, typography & component kit",
      ],
      metrics: [
        { label: "Screens Designed", value: "20+" },
        { label: "Tool", value: "Figma" },
        { label: "Year", value: "2024" },
      ],
    },
  },
  {
    id: 7,
    slug: "poster-thanker-boys",
    title: "Poster THANKER BOYS",
    description:
      "Community visual identity, matchday Nobar posters, social campaign graphics, and custom streetwear T-shirt merch crafted for THANKER BOYS — published on Behance.",
    category: "Graphic Design",
    year: "2024",
    role: "Graphic Designer & Apparel Illustrator",
    duration: "Behance Collection",
    technologies: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Poster Design",
      "Apparel Mockup",
      "Typography",
      "Print Graphics",
    ],
    link: "https://www.behance.net/gbanu16",
    linkLabel: "View on Behance",
    image: "/images/thanker-boys/showcase-board.jpg",
    imageFit: "contain",
    imageBg: "#ffffff",
    gallerySummary: "10+ Posters & Merch · Community Visuals · Behance",
    gallery: [
      {
        src: "/images/thanker-boys/showcase-board.jpg",
        title: "Poster THANKER BOYS — Full Behance Board",
        category: "Showcase",
        tag: "Behance Collection · Complete Series",
        swatch: "#1a3c8b",
        caption:
          "Complete visual archive spanning matchday Nobar posters, away-day tour graphics, social charity campaigns, gothic logotypes, and T-shirt merch.",
        aspect: "wide",
      },
      {
        src: "/images/thanker-boys/on-tour-wonderwall.jpg",
        title: "THANKER BOYS ON TOUR — Wonderwall",
        category: "Event Posters",
        tag: "Away-Day Poster · Duotone Blue",
        swatch: "#122b7a",
        caption:
          "High-contrast duotone away-day poster pairing stadium halftone textures, hand-lettered van typography, and bold headline lockups.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/blue-forever-gothic.jpg",
        title: "Blue Forever — THANKER BOYS",
        category: "Campaign",
        tag: "Editorial Poster · Blackletter",
        swatch: "#26334d",
        caption:
          "Distressed photocopier-textured identity poster featuring custom blackletter typography layered over stadium terrace photography.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/share-food-not-bomb.jpg",
        title: "Share Food Not Bomb — Charity Poster",
        category: "Campaign",
        tag: "Ramadhan Social Campaign · 07 Apr 2024",
        swatch: "#1d4596",
        caption:
          "Two-slide community charity campaign poster blending bold distressed display type with halftone blue crowd textures and dove motifs.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/share-food-info.jpg",
        title: "Share Food Not Bomb — Donation Info Card",
        category: "Campaign",
        tag: "Campaign Slide 02 · Info Layout",
        swatch: "#162d5e",
        caption:
          "Companion editorial callout card maintaining cohesive visual rhythm and clear scannable event & donation details.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/say-no-to-racism.jpg",
        title: "Say No To Racism — We Are All Human",
        category: "Campaign",
        tag: "Anti-Racism Poster · Monochrome",
        swatch: "#2b2b2b",
        caption:
          "Raw wheatpaste-inspired monochrome campaign poster combining bold protest typography, ink-textured fist illustration, and community crest.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/nobar-persis-solo.jpg",
        title: "Nobar Ceria — Persib 1933 vs Persis Solo",
        category: "Event Posters",
        tag: "Matchday Poster · 29 Dec 2024",
        swatch: "#2d3540",
        caption:
          "Four-panel monochrome player grid poster framed with editorial border captions and clean venue typography.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/nobar-dewa-united.jpg",
        title: "Blue Monday Nobar Ceria — Persib vs Dewa United",
        category: "Event Posters",
        tag: "Matchday Poster · 19 Aug 2024",
        swatch: "#1f4788",
        caption:
          "Deep cobalt duotone matchday flyer with layered action cutout collage and high-legibility schedule hierarchy.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/nobar-barito-putra.jpg",
        title: "Nobar Ceria — Persib 1933 vs Barito Putra",
        category: "Event Posters",
        tag: "Matchday Poster · 18 Dec 2024",
        swatch: "#8c2d25",
        caption:
          "Gritty punk-zine style matchday poster combining hand-inked display type, paper grain, and warm crimson duotone accent.",
        aspect: "square",
      },
      {
        src: "/images/thanker-boys/born-blue-tshirt.jpg",
        title: "Born Blue Forever — Official T-Shirt Mockup",
        category: "Apparel",
        tag: "Merchandise · Front & Back Print",
        swatch: "#141414",
        caption:
          "Custom screen-print apparel design (Front & Back) showcasing bold grunge front artwork and clean crest-centered back typography.",
        aspect: "wide",
      },
    ],
    visual: {
      from: "#0c1d42",
      via: "#0a1020",
      to: "#050505",
      label: "BEHANCE // POSTER THANKER BOYS",
    },
    caseStudy: {
      overview:
        "A cohesive graphic design and merchandise series created for the THANKER BOYS supporter community — spanning matchday Nobar posters, away-day tour flyers, Ramadhan social charity campaigns, anti-racism visuals, and custom T-shirt print graphics published on Behance.",
      challenge:
        "Keeping every weekly matchday flyer, social initiative, and apparel drop visually fresh while preserving a recognizable, raw terrace-culture identity across Instagram feeds, stories, and screen-printed cotton tees.",
      solution:
        "Established a signature visual toolkit combining cobalt blue & monochrome halftone treatments, gritty xerox/paper textures, bold condensed & blackletter typography, and clean print-ready front/back garment layouts.",
      deliverables: [
        "Matchday Nobar Ceria poster series (Persis Solo, Dewa United, Barito Putra)",
        "Away-day tour & community identity posters (On Tour, Blue Forever)",
        "Social & anti-racism campaign graphics (Share Food Not Bomb, Say No To Racism)",
        "Custom Born Blue Forever T-shirt front/back print artwork & mockups",
      ],
      metrics: [
        { label: "Deliverables", value: "10+ Artworks" },
        { label: "Style", value: "Editorial Grunge" },
        { label: "Platform", value: "Behance · Print" },
      ],
    },
  },
  {
    id: 8,
    slug: "smartbuyglasses-summer-campaign",
    title: "SmartBuyGlasses Summer Campaign",
    description:
      "Freelance digital marketing campaign for SmartBuyGlasses — delivering two conversion-focused web hero banners (Ocean & Tropical Beach variants) and paired promotional email layouts in Adobe Photoshop.",
    category: "Graphic Design",
    year: "2024",
    role: "Freelance Graphic Designer · SmartBuyGlasses",
    duration: "Freelance Project",
    technologies: [
      "Adobe Photoshop",
      "E-Commerce Banner",
      "Email Campaign Design",
      "Photo Compositing",
      "Visual Hierarchy",
      "Freelance",
    ],
    link: "https://www.behance.net/gbanu16",
    linkLabel: "View on Behance",
    image: "/images/smartbuyglasses/showcase-board.jpg",
    imageFit: "contain",
    imageBg: "#ffffff",
    gallerySummary: "Freelance · 2 Web Banners + 2 Email Layouts · Photoshop",
    gallery: [
      {
        src: "/images/smartbuyglasses/showcase-board.jpg",
        title: "Summer's Best Deal — Complete Campaign Board",
        category: "Showcase",
        tag: "Freelance · Web Banners & Email Suite",
        swatch: "#2980b9",
        caption:
          "Full A/B visual direction board pairing two desktop hero banner concepts with matching mobile-ready promotional email newsletters for SmartBuyGlasses.",
        aspect: "wide",
      },
      {
        src: "/images/smartbuyglasses/banner-ocean.jpg",
        title: "Web Hero Banner — Ocean Surf Variant",
        category: "Web Banners",
        tag: "Desktop Hero · Up to 75% Off",
        swatch: "#1c6ea4",
        caption:
          "Clean ocean-blue seasonal hero banner highlighting the 75% off headline, high-contrast orange CTA button, and studio-lit eyewear portrait.",
        aspect: "wide",
      },
      {
        src: "/images/smartbuyglasses/banner-beach.jpg",
        title: "Web Hero Banner — Tropical Beach Variant",
        category: "Web Banners",
        tag: "Desktop Hero · Sunflare Edition",
        swatch: "#d98c2b",
        caption:
          "Alternative summer campaign direction compositing overhead coastal shoreline, warm sunlight flare, and crisp white promotional typography.",
        aspect: "wide",
      },
      {
        src: "/images/smartbuyglasses/email-slate.jpg",
        title: "Email Campaign — Neutral Slate Edition",
        category: "Email Design",
        tag: "Newsletter Layout · Best Seller Grid",
        swatch: "#c7ccd1",
        caption:
          "Structured promotional email featuring layered outline typography, Explore & Grab The Deal CTAs, SmartBuy Collection product cards, and trust perks.",
        aspect: "wide",
      },
      {
        src: "/images/smartbuyglasses/email-orange.jpg",
        title: "Email Campaign — Summer Orange Edition",
        category: "Email Design",
        tag: "Newsletter Layout · Brand Accent",
        swatch: "#ee9b2f",
        caption:
          "High-energy brand-orange hero card variant designed to boost click-through rates for SmartBuyGlasses' summer eyewear sale.",
        aspect: "wide",
      },
    ],
    visual: {
      from: "#0c3454",
      via: "#081c2e",
      to: "#050505",
      label: "FREELANCE // SMARTBUYGLASSES CAMPAIGN",
    },
    caseStudy: {
      overview:
        "Delivered a freelance promotional design suite for SmartBuyGlasses' 'Summer's Best Deal — Up to 75% Off Premium Eyeglasses' campaign, crafting two visual directions across desktop hero web banners and matching email marketing newsletters.",
      challenge:
        "E-commerce seasonal campaigns need instant promotional clarity, strong CTA visibility, and seamless product-model compositing across both wide homepage hero slots and vertical email newsletters.",
      solution:
        "Designed two distinct A/B summer directions in Adobe Photoshop — Ocean Surf and Tropical Beach — paired with two brand-aligned email templates featuring Best Seller frame cards, clear pricing, and shipping/return trust signals.",
      deliverables: [
        "2 desktop hero web banner variants (Ocean Surf & Tropical Beach)",
        "2 matching promotional email newsletter layouts (Slate & Brand Orange)",
        "Clean eyewear model retouching, coastal photo compositing & lighting match",
        "Conversion-focused CTA hierarchy & Best Seller product showcase modules",
      ],
      metrics: [
        { label: "Engagement", value: "Freelance" },
        { label: "Deliverables", value: "4 Campaign Assets" },
        { label: "Tool", value: "Adobe Photoshop" },
      ],
    },
  },
  {
    id: 9,
    slug: "sneakers-area-ecommerce",
    title: "Sneakers Area & Brand Visuals",
    description:
      "Led end-to-end e-commerce UI/UX & project delivery for Sneakers Area in Figma, plus Glamstitch Konveksi AI Flow apparel catalog, custom apparel graphics & promotional visuals.",
    category: "Graphic Design",
    year: "2024 — 2026",
    role: "Project Manager, UI/UX & Graphic Designer",
    duration: "Multi-Brand Works",
    technologies: [
      "Figma",
      "UI/UX Design",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Brand Identity",
      "AI Flow",
      "Canva",
    ],
    link: "https://www.behance.net/gbanu16",
    visual: {
      from: "#091b2a",
      via: "#07101a",
      to: "#050505",
      label: "DESIGN // UI/UX & BRAND CAMPAIGNS",
    },
    caseStudy: {
      overview:
        "Led the Sneakers Area footwear e-commerce web project from initiation to launch (requirements gathering, Figma UI/UX, developer coordination), alongside producing the Glamstitch Konveksi apparel catalog using AI Flow, custom T-shirt designs, marketing posters, and digital campaign assets for Glamstitch and PT. Dighouse Nusantara.",
      challenge:
        "Balancing user-centered e-commerce product discovery with bold, conversion-ready visual communication across web interfaces, social feeds, and physical apparel prints.",
      solution:
        "Designed structured Figma prototypes and clean visual hierarchies for Sneakers Area while delivering print-ready custom apparel graphics, banners, and social campaign kits with consistent brand direction.",
      deliverables: [
        "Sneakers Area e-commerce Figma wireframes, UI kit & prototype",
        "Cross-functional requirements & developer handoff management",
        "Glamstitch apparel product catalog (models, fabrics & colorways) using AI Flow",
        "Custom T-shirt print graphics & marketing posters (Glamstitch)",
        "Social media campaign visuals & digital banners (Dighouse)",
      ],
      metrics: [
        { label: "Role", value: "PM + UI/UX" },
        { label: "Design Tool", value: "Figma + Adobe" },
        { label: "Output", value: "Web & Apparel" },
      ],
    },
  },
  {
    id: 10,
    slug: "web-streaming-platform",
    title: "Web Streaming Platform",
    description:
      "End-to-end web streaming application designed from scratch in Figma and engineered with PHP, CodeIgniter 4 (MVC architecture), HTML5, and CSS3.",
    category: "Software Engineering",
    year: "2023 — 2024",
    role: "UI/UX Designer & Full-Stack Developer",
    duration: "Academic Build",
    technologies: ["PHP", "CodeIgniter 4", "MVC", "Figma", "HTML5", "CSS3"],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#14102b",
      via: "#0b0a18",
      to: "#050505",
      label: "WEB APP // CODEIGNITER 4 MVC",
    },
    caseStudy: {
      overview:
        "Designed a cinema-focused dark streaming interface in Figma and implemented the complete web application using PHP and CodeIgniter 4 following clean MVC separation.",
      challenge:
        "Translating a rich media browsing layout into maintainable server-rendered MVC views with responsive playback and catalog browsing.",
      solution:
        "Prototyped the complete user flow in Figma first, then built modular CodeIgniter 4 controllers, models, and responsive HTML/CSS templates for seamless content discovery.",
      deliverables: [
        "Complete Figma UI/UX design & user flow",
        "CodeIgniter 4 MVC backend & routing architecture",
        "Responsive HTML5 & CSS3 streaming catalog interface",
      ],
      metrics: [
        { label: "Architecture", value: "CI4 MVC" },
        { label: "Ownership", value: "Design + Code" },
        { label: "Year", value: "2023 — 2024" },
      ],
    },
  },
  {
    id: 11,
    slug: "web-unsub-redesign",
    title: "Web UNSUB Redesign",
    description:
      "University website redesign for Universitas Subang introducing a new Personality Test feature to help prospective students choose the right academic major.",
    category: "Graphic Design",
    year: "Nov — Dec 2024",
    role: "UI/UX Designer",
    duration: "2 Months",
    technologies: [
      "Figma",
      "UI/UX Design",
      "Design Thinking",
      "Interactive Prototyping",
    ],
    link: "https://www.behance.net/gbanu16",
    visual: {
      from: "#241307",
      via: "#120b06",
      to: "#050505",
      label: "UI/UX // UNIVERSITY REDESIGN",
    },
    caseStudy: {
      overview:
        "Reimagined the Universitas Subang web experience with cleaner information architecture, modern visual hierarchy, and an interactive Personality Test flow tailored to help prospective students match their strengths with university majors.",
      challenge:
        "Prospective students frequently struggle to compare study programs and determine which major fits their interests on traditional university sites.",
      solution:
        "Applied Design Thinking to simplify navigation and crafted a guided interactive Personality Test prototype in Figma that recommends relevant faculties and majors.",
      deliverables: [
        "Redesigned homepage & faculty information architecture",
        "Interactive Personality Test UI flow for major discovery",
        "Clickable Figma prototype & component guidelines",
      ],
      metrics: [
        { label: "Key Feature", value: "Major Match Quiz" },
        { label: "Method", value: "Design Thinking" },
        { label: "Timeline", value: "Nov — Dec 2024" },
      ],
    },
  },
  {
    id: 12,
    slug: "web-smk-bina-taruna",
    title: "Web SMK Bina Taruna",
    description:
      "Independent UI/UX design for a school information system managing student records, class schedules, and academic grading in Figma.",
    category: "Graphic Design",
    year: "2023",
    role: "UI/UX Designer",
    duration: "Design Project",
    technologies: [
      "Figma",
      "Wireframing",
      "UI/UX Design",
      "Information Architecture",
    ],
    link: "https://www.behance.net/gbanu16",
    visual: {
      from: "#121a24",
      via: "#090f16",
      to: "#050505",
      label: "UI/UX // SCHOOL INFORMATION SYSTEM",
    },
    caseStudy: {
      overview:
        "Independently designed the UI/UX of a comprehensive school information system for SMK Bina Taruna covering student profiles, class rosters, and grade reporting.",
      challenge:
        "Academic dashboards often overwhelm teachers and administrators with dense tables and inconsistent navigation.",
      solution:
        "Structured clear role-focused layouts in Figma with scannable student/class tables, intuitive grade entry screens, and clean visual hierarchy.",
      deliverables: [
        "Student, class, and grade management UI screens",
        "Low-fidelity wireframes to high-fidelity Figma mockups",
        "Consistent academic dashboard component set",
      ],
      metrics: [
        { label: "Modules", value: "Students · Class · Grades" },
        { label: "Role", value: "Solo UI/UX" },
        { label: "Year", value: "2023" },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
