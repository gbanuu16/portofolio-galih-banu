export type ProjectCategory =
  | "Software Engineering"
  | "Graphic Design"
  | "Motion Graphics"
  | "AI-Native Video";

export interface ProjectMetric {
  label: string;
  value: string;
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
  liveUrl?: string;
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
    slug: "cutflow-ai",
    title: "CutFlow AI",
    description:
      "AI-native video editing pipeline that automates rough cuts, beat-synced pacing, and dynamic word-level captions for short-form creators.",
    category: "AI-Native Video",
    year: "2026",
    role: "Creator, Software Engineer & Video Pipeline Architect",
    duration: "6 Weeks",
    technologies: [
      "Next.js",
      "TypeScript",
      "Remotion",
      "FFmpeg",
      "Gemini API",
      "Whisper",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#2a0808",
      via: "#120a14",
      to: "#060606",
      label: "TIMELINE // AI-NATIVE PIPELINE",
    },
    caseStudy: {
      overview:
        "CutFlow AI turns raw long-form footage and voiceovers into tightly paced, retention-optimized vertical shorts using automated transcript alignment, beat detection, and programmatic Remotion overlays.",
      challenge:
        "Manual short-form editing spends 70% of production time on repetitive silence trimming, caption timing, and consistent motion graphics styling.",
      solution:
        "Built a hybrid TypeScript + FFmpeg + Remotion workflow where AI identifies narrative beats and generates editable timeline JSON, keeping final creative pacing under human editorial control.",
      deliverables: [
        "Automated silence & beat-cut engine",
        "Word-synced kinetic caption renderer",
        "Browser preview & JSON timeline editor",
        "Batch 60fps vertical MP4 export",
      ],
      metrics: [
        { label: "Editing Speedup", value: "4.5x" },
        { label: "Caption Accuracy", value: "98%" },
        { label: "Render Target", value: "1080p60" },
      ],
    },
  },
  {
    id: 2,
    slug: "kinetik-studio",
    title: "Kinetik Studio",
    description:
      "Parametric kinetic typography and motion graphics system built for brand launches, reels, and code-driven 60fps animation templates.",
    category: "Motion Graphics",
    year: "2026",
    role: "Motion Designer & Creative Developer",
    duration: "4 Weeks",
    technologies: [
      "After Effects",
      "React",
      "GSAP",
      "Canvas 2D",
      "Framer Motion",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#1e2206",
      via: "#0d1007",
      to: "#050505",
      label: "KEYFRAME // 60FPS MOTION",
    },
    caseStudy: {
      overview:
        "Kinetik Studio bridges traditional After Effects motion principles with real-time browser animation curves so brands can ship consistent motion across both video reels and live web pages.",
      challenge:
        "Motion specs designed in video tools rarely translate accurately into frontend code, leading to mismatched easing and timing across touchpoints.",
      solution:
        "Created a shared token library of spring presets, cubic-bezier curves, and modular kinetic type rigs exported cleanly to both After Effects and React.",
      deliverables: [
        "12 modular kinetic typography rigs",
        "Shared motion easing token spec",
        "Interactive web playground",
        "Social launch teaser reel",
      ],
      metrics: [
        { label: "Motion Rigs", value: "12+" },
        { label: "Frame Consistency", value: "60fps" },
        { label: "Brand Reuse", value: "100%" },
      ],
    },
  },
  {
    id: 3,
    slug: "vektor-brand-system",
    title: "Vektor Identity",
    description:
      "High-contrast editorial brand identity, poster grid, and visual language crafted for an independent creative technology studio.",
    category: "Graphic Design",
    year: "2025",
    role: "Lead Graphic Designer & Art Director",
    duration: "5 Weeks",
    technologies: [
      "Figma",
      "Illustrator",
      "Photoshop",
      "Typography",
      "Design System",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#091b2a",
      via: "#07101a",
      to: "#050505",
      label: "IDENTITY // EDITORIAL SYSTEM",
    },
    caseStudy: {
      overview:
        "Vektor Identity is a bold Swiss-inspired monochrome identity system built around condensed display typography, razor-sharp grids, and high-impact editorial posters.",
      challenge:
        "The studio needed a recognizable visual system that looked equally strong on physical print posters, social carousels, and dark-mode digital products.",
      solution:
        "Established a strict typographic scale, modular 12-column poster grid, geometric mark system, and comprehensive Figma brand kit.",
      deliverables: [
        "Primary wordmark & geometric monogram",
        "Typography & dark-mode color guidelines",
        "Editorial poster & social media templates",
        "Figma component & asset library",
      ],
      metrics: [
        { label: "Templates Built", value: "36" },
        { label: "Grid Modules", value: "12-Col" },
        { label: "Brand Guide", value: "48 Pages" },
      ],
    },
  },
  {
    id: 4,
    slug: "pulseengine-web",
    title: "PulseEngine",
    description:
      "Full-stack creative operations dashboard uniting asset reviews, render queues, and real-time collaborative feedback in the browser.",
    category: "Software Engineering",
    year: "2026",
    role: "Full-Stack Software Engineer",
    duration: "8 Weeks",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#14102b",
      via: "#0b0a18",
      to: "#050505",
      label: "SYSTEM // FULL-STACK ENGINE",
    },
    caseStudy: {
      overview:
        "PulseEngine replaces scattered chat threads and spreadsheets with a single real-time workspace for creative teams tracking design revisions, video renders, and deployment milestones.",
      challenge:
        "Multidisciplinary creative teams lose hours chasing versioned media files and scattered review timestamps across different tools.",
      solution:
        "Engineered a responsive Next.js + PostgreSQL + Redis platform with frame-accurate review notes, live queue status updates, and keyboard-first navigation.",
      deliverables: [
        "Full-stack Next.js App Router application",
        "Redis-backed job queue monitor",
        "Frame-timestamped asset review UI",
        "Role-based workspace permissions",
      ],
      metrics: [
        { label: "Review Turnaround", value: "-60%" },
        { label: "UI Latency", value: "<50ms" },
        { label: "Uptime Target", value: "99.9%" },
      ],
    },
  },
  {
    id: 5,
    slug: "synthreel-launch",
    title: "SynthReel Film",
    description:
      "Hybrid live-action and generative AI product launch film blending neural video synthesis, custom LUT color grades, and motion titles.",
    category: "AI-Native Video",
    year: "2025",
    role: "AI Video Director, Editor & Motion Artist",
    duration: "3 Weeks",
    technologies: [
      "Google Veo",
      "DaVinci Resolve",
      "After Effects",
      "Sound Design",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#241307",
      via: "#120b06",
      to: "#050505",
      label: "FILM // GENERATIVE CINEMA",
    },
    caseStudy: {
      overview:
        "SynthReel Film demonstrates how generative AI b-roll can be art-directed, color-matched, and rhythmically edited alongside clean motion graphics to achieve studio-grade launch commercials.",
      challenge:
        "Raw AI-generated video clips often suffer from inconsistent color palettes, pacing drift, and visual artifacts that break viewer immersion.",
      solution:
        "Combined disciplined storyboard prompting, DaVinci Resolve custom film-grain & LUT matching, and crisp kinetic title cards to unify every shot into a seamless 60-second film.",
      deliverables: [
        "60s flagship launch film (16:9 & 9:16)",
        "Custom cinema LUT & grain pipeline",
        "Sound design & riser stems",
        "Storyboard & prompt bible",
      ],
      metrics: [
        { label: "Runtime", value: "60s" },
        { label: "Aspect Ratios", value: "16:9 / 9:16" },
        { label: "Production Time", value: "3 Weeks" },
      ],
    },
  },
  {
    id: 6,
    slug: "orbit-ui-kit",
    title: "Orbit UI Kit",
    description:
      "Minimalist dark-editorial React component kit and accessible interaction primitives designed for modern developer & designer portfolios.",
    category: "Software Engineering",
    year: "2025",
    role: "Design Engineer",
    duration: "4 Weeks",
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Radix UI",
      "Storybook",
    ],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#0a221c",
      via: "#071411",
      to: "#050505",
      label: "INTERFACE // DESIGN ENGINEERING",
    },
    caseStudy: {
      overview:
        "Orbit UI Kit packages editorial dark-mode typography, magnetic interactive triggers, command palettes, and accessible Radix primitives into a lightweight TypeScript component library.",
      challenge:
        "Off-the-shelf UI kits often look generic or sacrifice keyboard accessibility for visual flair.",
      solution:
        "Built composable, strictly typed React 19 primitives styled with Tailwind v4 cascade layers and zero unnecessary runtime overhead.",
      deliverables: [
        "24 dark-editorial React components",
        "Keyboard-accessible Dialog & Command primitives",
        "Tailwind v4 token architecture",
        "Interactive documentation & examples",
      ],
      metrics: [
        { label: "Components", value: "24" },
        { label: "Type Coverage", value: "100%" },
        { label: "A11y Score", value: "AA+" },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
