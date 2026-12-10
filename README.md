# Portofolio — Galih Banu

**Creative Technologist** — Software Engineering · Graphic Design · Motion Graphics · AI-Native Video Editing.

Dibangun secara bertahap dengan **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, dan **cmdk** dengan commit terstruktur per tahap.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` (tekan `⌘K` / `Ctrl+K` untuk Command Palette).

## Cara Mengganti Data Dummy ke Data Asli Kamu

1. **Profil, Bio, Email & Sosial Media** → edit `src/data/site.ts`
2. **Daftar Project & Thumbnail** → taruh screenshot/thumbnail di `public/images/`, lalu tambahkan field `image: "/images/nama-file.png"` pada item di `src/data/projects.ts`
3. **Timeline Pengalaman & CV** → edit `src/app/about/page.tsx` dan `src/app/resume/page.tsx`
4. **Deploy ke Vercel** → import repo `gbanuu16/portofolio-galih-banu` di [vercel.com/new](https://vercel.com/new)

## Roadmap Bertahap

- [x] **Tahap 1 — Foundation & Design System**: Setup Next.js App Router, Tailwind CSS v4, tipografi (`Geist`, `Geist Mono`, `Big Shoulders`), token dark-editorial, data profil (`src/data/site.ts`), dan landing shell awal.
- [x] **Tahap 2 — Halaman Projects (Editorial Grid)**: Model data project (`src/data/projects.ts`), komponen `ProjectCard` bergaya featured & 2-kolom, serta halaman `/projects` dengan filter kategori (Software, Design, Motion, AI Video).
- [x] **Tahap 3 — Navigasi, Slide-out Drawer & Footer**: Header sticky minimalis, menu drawer interaktif, dan footer lengkap.
- [x] **Tahap 4 — Animasi & Interaksi**: Framer Motion scroll reveal, hover states, tombol magnetik, dan Lenis smooth scrolling.
- [x] **Tahap 5 — Command Palette (`⌘K`)**: Navigasi cepat berbasis `cmdk` + Radix Dialog.
- [x] **Tahap 6 — Halaman Tambahan**: Home showcase + `/about`, `/links`, `/tools`, `/resume`, serta `/legal/privacy` & `/legal/terms`.
- [x] **Tahap 7 — SEO, PWA Manifest & Security Headers**: Metadata OpenGraph, Schema.org JSON-LD, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, dan security headers.
- [x] **Tahap 8 — Project Detail Case Study (`/projects/[slug]`) & Marquee**: Halaman detail studi kasus per project (metrics, challenge, solution, deliverables, prev/next nav) + editorial marquee strip di Home.
- [x] **Tahap 9 — Multilingual Greeting Preloader**: Layar loading intro ucapan salam berbagai bahasa (`Halo`, `Hello`, `Bonjour`, `こんにちは`, `안녕하세요`, `مرحبا`, dll.) dengan animasi tirai melengkung (curved SVG curtain wipe).
- [x] **Tahap 10 — Editorial Home Overhaul**: Hero layar penuh dengan tipografi besar neon-lime `GALIH BANU`, stamp berputar `AVAILABLE * FOR * WORK *`, section About kontras putih dengan kartu potret 3D tilt + catatan tulisan tangan `try hovering`, Selected Works 2×2, Experience bernomor + dual-marquee tech stack, serta Client Reviews dual-row marquee.
- [x] **Tahap 11 — Showreel Video/Motion Showcase Modal & Scroll Progress Bar**: Modal pemutar showreel interaktif dengan chapter switch (siap tempel MP4 di `public/videos/showreel.mp4`), tombol *Play Showreel* di Hero & `⌘K`, plus top scroll progress bar.
- [x] **Tahap 12 — Halaman Guestbook Interaktif (`/guestbook`)**: Buku tamu publik dengan form & penyimpanan lokal (`localStorage`), terhubung ke Navbar, Footer, Command Palette (`⌘K`), dan Sitemap.
- [x] **Tahap 13 — Upgrade UX About, Tools, Resume & Links**: Filter interaktif di `/tools`, tombol Copy Email + quick project brief builder di `/links`, tombol Print/Save PDF di `/resume`, dan kartu 3D tilt di `/about`.
- [x] **Tahap 14 — Brand Favicon, Dynamic OpenGraph Image & Custom 404**: Asset branding otomatis (`icon.tsx`, `opengraph-image.tsx`, `not-found.tsx`) siap produksi & deploy Vercel.
- [x] **Tahap 15 — Golden Ratio Typography ($\varphi = 1.618$) & Kinetic Hero Motion**: Token letter-spacing & line-height berbasis Golden Ratio (`0.034em` display, `0.021em` heading, `0.236em` eyebrow, `1.618` body leading) + animasi hover per-huruf, scroll parallax split (`GALIH` ↔ `BANU`), dan ambient mouse aura.
- [x] **Tahap 16 — Custom Interactive Cursor, Spotlight Surfaces & Route Page Transitions**: Kursor magnetik interaktif (`VIEW`/`PLAY` badge), kartu spotlight mengikuti mouse (`SpotlightCard`), dan transisi halus antar halaman (`template.tsx`).
