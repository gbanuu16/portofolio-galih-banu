export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  disciplines: string[];
  socials: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: "Galih Banu",
  shortName: "Galih",
  role: "Creative Technologist",
  headline: "Software Engineer · Motion Designer · AI-Native Video Creator",
  bio: "Building interactive web software, bold visual systems, kinetic motion graphics, and AI-native video pipelines — bridging engineering precision with visual storytelling.",
  location: "Indonesia",
  availability: "Open for freelance & creative collaborations",
  email: "galihbanu.dev@example.com",
  disciplines: [
    "Software Engineering",
    "Graphic Design",
    "Motion Graphics",
    "AI-Native Video Editing",
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/gbanuu16",
      handle: "@gbanuu16",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/galihbanu",
      handle: "in/galihbanu",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/galihbanu",
      handle: "@galihbanu",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@galihbanu",
      handle: "@galihbanu",
    },
  ],
};
