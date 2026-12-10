export type ProjectCategory =
  | "Software Engineering"
  | "Graphic Design"
  | "Motion Graphics"
  | "AI-Native Video";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  year: string;
  technologies: string[];
  link: string;
  image?: string;
  visual: {
    from: string;
    via: string;
    to: string;
    label: string;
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
  },
  {
    id: 2,
    slug: "kinetik-studio",
    title: "Kinetik Studio",
    description:
      "Parametric kinetic typography and motion graphics system built for brand launches, reels, and code-driven 60fps animation templates.",
    category: "Motion Graphics",
    year: "2026",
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
  },
  {
    id: 3,
    slug: "vektor-brand-system",
    title: "Vektor Identity",
    description:
      "High-contrast editorial brand identity, poster grid, and visual language crafted for an independent creative technology studio.",
    category: "Graphic Design",
    year: "2025",
    technologies: ["Figma", "Illustrator", "Photoshop", "Typography", "Design System"],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#091b2a",
      via: "#07101a",
      to: "#050505",
      label: "IDENTITY // EDITORIAL SYSTEM",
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
  },
  {
    id: 5,
    slug: "synthreel-launch",
    title: "SynthReel Film",
    description:
      "Hybrid live-action and generative AI product launch film blending neural video synthesis, custom LUT color grades, and motion titles.",
    category: "AI-Native Video",
    year: "2025",
    technologies: ["Google Veo", "DaVinci Resolve", "After Effects", "Sound Design"],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#241307",
      via: "#120b06",
      to: "#050505",
      label: "FILM // GENERATIVE CINEMA",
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
    technologies: ["React 19", "TypeScript", "Tailwind v4", "Radix UI", "Storybook"],
    link: "https://github.com/gbanuu16",
    visual: {
      from: "#0a221c",
      via: "#071411",
      to: "#050505",
      label: "INTERFACE // DESIGN ENGINEERING",
    },
  },
];
