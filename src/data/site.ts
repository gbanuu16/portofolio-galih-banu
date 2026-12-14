export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  shortName: string;
  role: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  portrait: string;
  cvUrl: string;
  disciplines: string[];
  navLinks: NavLink[];
  socials: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: "Galih Banu",
  fullName: "Galih Banu Tresna",
  shortName: "Galih",
  role: "Creative Technologist",
  headline: "Web Developer · Video Editor & Motion Designer · Graphic Designer",
  bio: "Information Systems graduate (S1 Sistem Informasi) bridging full-stack web engineering (SvelteKit, TypeScript, Bun/Elysia, MySQL), Figma UI/UX, graphic design, and AI-assisted video & 3D motion production pipelines.",
  location: "Subang, Indonesia",
  availability: "Open for full-time roles, freelance & creative collaborations",
  email: "galihbanu16@gmail.com",
  phone: "0812-9524-8848",
  portrait: "/images/portrait.jpg",
  cvUrl: "/cv/CV_Galih_Banu_2026.html",
  disciplines: [
    "Software Engineering",
    "Graphic Design",
    "Motion Graphics",
    "AI-Native Video Editing",
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Tools", href: "/tools" },
    { label: "Guestbook", href: "/guestbook" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/links" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/gbanuu16",
      handle: "@gbanuu16",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/galih-banu-ab207a318",
      handle: "in/galih-banu",
    },
    {
      label: "Behance",
      href: "https://www.behance.net/gbanu16",
      handle: "behance.net/gbanu16",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@ai-zaman-now/videos",
      handle: "@ai-zaman-now",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/gbanu16",
      handle: "@gbanu16",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/6281295248848",
      handle: "0812-9524-8848",
    },
  ],
};
