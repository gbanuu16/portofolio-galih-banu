"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  Home,
  Link2,
  MessageSquare,
  Play,
  Search,
  User,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { PixelWindowBar } from "@/components/pixel/PixelSprites";
import { useLenis } from "./SmoothScroll";

const pageItems = [
  { label: "Home", path: "/", icon: Home, keywords: ["landing", "start", "hero"] },
  {
    label: "Projects",
    path: "/projects",
    icon: Briefcase,
    keywords: ["work", "portfolio", "case studies", "video", "motion"],
  },
  {
    label: "About",
    path: "/about",
    icon: User,
    keywords: ["bio", "story", "galih banu", "creative technologist"],
  },
  {
    label: "Tools & Stack",
    path: "/tools",
    icon: Wrench,
    keywords: ["uses", "software", "gear", "ai", "editing"],
  },
  {
    label: "Guestbook",
    path: "/guestbook",
    icon: MessageSquare,
    keywords: ["notes", "wall", "sign", "community", "comments"],
  },
  {
    label: "Resume",
    path: "/resume",
    icon: FileText,
    keywords: ["cv", "experience", "skills"],
  },
  {
    label: "Contact & Links",
    path: "/links",
    icon: Link2,
    keywords: ["email", "social", "hire", "freelance"],
  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const lenisRef = useLenis();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      return () => {
        lenis?.start();
        document.body.style.overflow = "";
      };
    }
    lenis?.start();
    document.body.style.overflow = "";
  }, [open, lenisRef]);

  const navigate = (href: string, external = false) => {
    setOpen(false);
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(href);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px]" />
        <Dialog.Content className="pixel-panel fixed top-[10%] left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 overflow-hidden border-[var(--color-accent-lime)]/60 shadow-[8px_8px_0_#000000] outline-none sm:top-[18%] sm:w-[calc(100%-2rem)]">
          <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search pages, projects, and social links quickly.
          </Dialog.Description>

          <PixelWindowBar title="CMD_PALETTE.EXE" tag="⌘K" accent="lime" />

          <Command className="flex flex-col text-white">
            <div className="flex items-center gap-3 border-b-2 border-white/12 bg-[#07070b] px-4">
              <Search className="h-4 w-4 shrink-0 text-[var(--color-accent-lime)]" />
              <Command.Input
                placeholder="Type a command or destination..."
                className="h-12 w-full bg-transparent font-mono text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <kbd className="font-pixel border border-white/25 bg-[#141726] px-2 py-0.5 text-[10px] text-white/70">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2 sm:max-h-[360px]">
              <Command.Empty className="font-pixel py-8 text-center text-xs text-white/45 uppercase">
                NO RESULTS FOUND.
              </Command.Empty>

              <Command.Group
                heading="Pages"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-[var(--color-accent-cyan)] [&_[cmdk-group-heading]]:uppercase"
              >
                {pageItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.path}
                      value={item.label}
                      keywords={item.keywords}
                      onSelect={() => navigate(item.path)}
                      className="flex cursor-pointer items-center gap-3 border border-transparent px-3 py-2 font-mono text-sm text-white/75 transition-colors data-[selected=true]:border-[var(--color-accent-lime)]/60 data-[selected=true]:bg-[var(--color-accent-lime)]/12 data-[selected=true]:text-[var(--color-accent-lime)]"
                    >
                      <Icon className="h-4 w-4 opacity-70" />
                      <span>{item.label}</span>
                    </Command.Item>
                  );
                })}
                <Command.Item
                  value="Watch Showreel 2026"
                  keywords={["video", "motion", "reel", "play", "demo"]}
                  onSelect={() => {
                    setOpen(false);
                    document.dispatchEvent(new CustomEvent("open-showreel"));
                  }}
                  className="flex cursor-pointer items-center gap-3 border border-transparent px-3 py-2 font-mono text-sm text-[var(--color-accent-lime)] transition-colors data-[selected=true]:border-[var(--color-accent-lime)] data-[selected=true]:bg-[var(--color-accent-lime)] data-[selected=true]:text-black"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Watch Showreel (2026)</span>
                </Command.Item>
                <Command.Item
                  value="Open ATS CV 2026"
                  keywords={["cv", "resume", "pdf", "download", "curriculum vitae"]}
                  onSelect={() => navigate(siteConfig.cvUrl, true)}
                  className="flex cursor-pointer items-center justify-between border border-transparent px-3 py-2 font-mono text-sm text-white/80 transition-colors data-[selected=true]:border-[var(--color-accent-lime)]/60 data-[selected=true]:bg-[var(--color-accent-lime)]/12 data-[selected=true]:text-[var(--color-accent-lime)]"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-[var(--color-accent-lime)]" />
                    <span>Open ATS CV (2026)</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Command.Item>
              </Command.Group>

              <Command.Separator className="my-2 h-[2px] bg-white/10" />

              <Command.Group
                heading="Selected Projects"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-[var(--color-accent-cyan)] [&_[cmdk-group-heading]]:uppercase"
              >
                {projects.map((project) => (
                  <Command.Item
                    key={project.id}
                    value={`${project.title} ${project.category}`}
                    keywords={[project.category, ...project.technologies]}
                    onSelect={() => navigate(`/projects/${project.slug}`)}
                    className="flex cursor-pointer items-center justify-between border border-transparent px-3 py-2 font-mono text-sm text-white/75 transition-colors data-[selected=true]:border-[var(--color-accent-lime)]/60 data-[selected=true]:bg-[var(--color-accent-lime)]/12 data-[selected=true]:text-[var(--color-accent-lime)]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="truncate">{project.title}</span>
                      <span className="shrink-0 font-mono text-[10px] text-white/40 uppercase">
                        [{project.category}]
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-2 h-[2px] bg-white/10" />

              <Command.Group
                heading="Connect"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-[var(--color-accent-cyan)] [&_[cmdk-group-heading]]:uppercase"
              >
                {siteConfig.socials.map((social) => (
                  <Command.Item
                    key={social.label}
                    value={social.label}
                    keywords={[social.handle, "social", "connect"]}
                    onSelect={() => navigate(social.href, true)}
                    className="flex cursor-pointer items-center justify-between border border-transparent px-3 py-2 font-mono text-sm text-white/75 transition-colors data-[selected=true]:border-[var(--color-accent-lime)]/60 data-[selected=true]:bg-[var(--color-accent-lime)]/12 data-[selected=true]:text-[var(--color-accent-lime)]"
                  >
                    <span>{social.label}</span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-white/45">
                      {social.handle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
