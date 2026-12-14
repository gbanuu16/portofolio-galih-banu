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
  videos?: ProjectVideoItem[];
  image?: string;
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
      "AI-assisted YouTube editing portfolio on @ai-zaman-now powered by custom Claude Code skills, Remotion, HyperFrames, three.js, Python, FFmpeg, Whisper, ElevenLabs & Veo 3.",
    category: "AI-Native Video",
    year: "2026",
    role: "AI Video Editor & Pipeline Developer · AI Zaman Now",
    duration: "Ongoing Production",
    technologies: [
      "Claude Code",
      "React (Remotion)",
      "HyperFrames",
      "three.js",
      "Python",
      "FFmpeg",
      "Whisper",
      "ElevenLabs API",
      "Veo 3",
    ],
    link: "https://www.youtube.com/@ai-zaman-now/videos",
    linkLabel: "Watch @ai-zaman-now on YouTube",
    videos: [
      {
        youtubeId: "u2d7P0wLOyY",
        title: "Berkenalan dengan OpenClaw untuk Pemula",
        tag: "AI Editing",
      },
      {
        youtubeId: "L3e_wP_hAlE",
        title: "Belajar AI Claude untuk Pemula",
        tag: "AI Explainer",
      },
      {
        youtubeId: "eopuMbWn9mw",
        title: "ChatGPT vs Gemini vs Claude. Bagusan Mana?",
        tag: "Comparison",
      },
      {
        youtubeId: "099RY8yJkv8",
        title: "Perbedaan AI, Chatbot dan Agentic AI",
        tag: "Motion Visual",
      },
    ],
    visual: {
      from: "#2a0808",
      via: "#120a14",
      to: "#060606",
      label: "YOUTUBE // @AI-ZAMAN-NOW PIPELINE",
    },
    caseStudy: {
      overview:
        "Showcased live on the AI Zaman Now YouTube channel (@ai-zaman-now), this project combines custom Claude Code skills and automation scripts to turn raw talking-head footage and scripts into polished 1080p videos — covering Whisper transcription, silence trimming, color grading, programmatic HTML/CSS & React motion graphics, three.js scenes, ElevenLabs voiceovers, Veo 3 footage, QA, and final render.",
      challenge:
        "Repetitive manual editing — cutting pauses, syncing word-level subtitles, building consistent technical explainer visuals, and grading clips — consumes hours per episode.",
      solution:
        "Combined web rendering engines (Remotion, HyperFrames, three.js) with Python, FFmpeg, Whisper, ElevenLabs API, and custom Claude Code workflows so full-length YouTube episodes on @ai-zaman-now run through one reproducible AI-native pipeline.",
      deliverables: [
        "Published AI-edited YouTube episodes on @ai-zaman-now",
        "Custom Claude Code skills & MCP tool integrations",
        "Automated Whisper transcription & word-synced caption engine",
        "Programmatic HTML/CSS, Remotion & three.js motion renderer",
        "FFmpeg silence-cut, color grading & 1080p render pipeline",
      ],
      metrics: [
        { label: "Channel", value: "@ai-zaman-now" },
        { label: "Workflow", value: "Script → 1080p" },
        { label: "AI Stack", value: "Claude + Veo 3" },
      ],
    },
  },
  {
    id: 3,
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
    link: "https://www.behance.net/gbanu16",
    visual: {
      from: "#1e2206",
      via: "#0d1007",
      to: "#050505",
      label: "MOTION // ALGORITHMS & 3D VOXEL",
    },
    caseStudy: {
      overview:
        "Visualized core computer science concepts — Binary Search, B+Tree, Heap, and Priority Queue — through clear step-by-step motion graphics for Programmer Zaman Now's YouTube channel, paired with viral short-form 3D cartoon and lip-synced 3D voxel stories for YouTube Shorts, Instagram Reels, and TikTok.",
      challenge:
        "Abstract data structures and algorithms are hard for viewers to follow with static slides, while short-form audiences demand fast visual pacing and expressive character animation.",
      solution:
        "Built deterministic, frame-accurate algorithm visualizers and three.js 3D voxel/cartoon scenes with automated lip sync, crisp typography overlays, and dynamic pacing tailored for both 16:9 long-form and 9:16 shorts.",
      deliverables: [
        "Step-by-step algorithm visualizers (Binary Search, B+Tree, Heap)",
        "3D cartoon & lip-synced 3D voxel vertical shorts (three.js)",
        "Channel visual identity assets & live streaming overlays (OBS)",
        "Multi-platform exports for YouTube, Shorts, Reels & TikTok",
      ],
      metrics: [
        { label: "Formats", value: "16:9 & 9:16" },
        { label: "3D Engine", value: "three.js WebGL" },
        { label: "Channels", value: "YT · IG · TikTok" },
      ],
    },
  },
  {
    id: 4,
    slug: "web-portal-admin-cms-uiux",
    title: "Web Portal & Admin CMS UI/UX",
    description:
      "End-to-end institutional web portal & 9-screen Admin CMS dashboard designed in Figma — featuring public profile, organizational structure, news, announcements, and full content management flows.",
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
    id: 5,
    slug: "sneakers-area-ecommerce",
    title: "Sneakers Area & Brand Visuals",
    description:
      "Led end-to-end e-commerce UI/UX & project delivery for Sneakers Area in Figma, plus custom apparel graphics & promotional visuals for Glamstitch Konveksi and PT. Dighouse Nusantara.",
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
        "Led the Sneakers Area footwear e-commerce web project from initiation to launch (requirements gathering, Figma UI/UX, developer coordination), alongside ongoing custom T-shirt design, marketing posters, and digital campaign assets for Glamstitch Konveksi and PT. Dighouse Nusantara.",
      challenge:
        "Balancing user-centered e-commerce product discovery with bold, conversion-ready visual communication across web interfaces, social feeds, and physical apparel prints.",
      solution:
        "Designed structured Figma prototypes and clean visual hierarchies for Sneakers Area while delivering print-ready custom apparel graphics, banners, and social campaign kits with consistent brand direction.",
      deliverables: [
        "Sneakers Area e-commerce Figma wireframes, UI kit & prototype",
        "Cross-functional requirements & developer handoff management",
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
    id: 6,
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
    id: 7,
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
    id: 8,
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
