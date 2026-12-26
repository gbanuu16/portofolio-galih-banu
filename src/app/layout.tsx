import type { Metadata, Viewport } from "next";
import {
  Cedarville_Cursive,
  Geist,
  Geist_Mono,
  Pixelify_Sans,
  Silkscreen,
} from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CommandPalette } from "@/components/CommandPalette";
import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ShowreelModal } from "@/components/ShowreelModal";
import { CustomCursor } from "@/components/CustomCursor";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { siteConfig } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pixelDisplay = Pixelify_Sans({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: false,
});

const pixelHud = Silkscreen({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "700"],
  adjustFontFallback: false,
});

const cedarville = Cedarville_Cursive({
  variable: "--font-cedarville",
  subsets: ["latin"],
  weight: "400",
});

const SITE_URL = "https://gbanu.is-a.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07070b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteConfig.name,
  },
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: SITE_URL }],
  keywords: [
    siteConfig.name,
    siteConfig.role,
    "Software Engineer",
    "Graphic Designer",
    "Motion Graphics",
    "AI-Native Video Editor",
    "Dark Pixel Portfolio",
    "Next.js Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.bio,
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: SITE_URL,
    jobTitle: siteConfig.role,
    description: siteConfig.bio,
    sameAs: siteConfig.socials.map((s) => s.href),
    knowsAbout: siteConfig.disciplines,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.name} Portfolio`,
    url: SITE_URL,
    inLanguage: "en-US",
    description: siteConfig.bio,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pixelDisplay.variable} ${pixelHud.variable} ${cedarville.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-[var(--color-accent-lime)] selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <AnimatedBackground />
          <CustomCursor />
          <ScrollProgress />
          <Preloader />
          <ShowreelModal />
          <CommandPalette />
          <Navbar />
          <div className="relative z-10 min-h-screen">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
