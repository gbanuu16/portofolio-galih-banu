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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-[10%] left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-white/12 bg-[#0a0a0a] shadow-2xl outline-none sm:top-[20%] sm:w-[calc(100%-2rem)]">
          <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search pages, projects, and social links quickly.
          </Dialog.Description>

          <Command className="flex flex-col text-white">
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 shrink-0 text-white/40" />
              <Command.Input
                placeholder="Where do you want to go?"
                className="h-13 w-full bg-transparent text-base text-white placeholder:text-white/40 focus:outline-none sm:text-sm"
              />
              <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-white/45">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2 sm:max-h-[360px]">
              <Command.Empty className="py-8 text-center text-sm text-white/40">
                No results found.
              </Command.Empty>

              <Command.Group
                heading="Pages"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:uppercase"
              >
                {pageItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.path}
                      value={item.label}
                      keywords={item.keywords}
                      onSelect={() => navigate(item.path)}
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors data-[selected=true]:bg-white/10 data-[selected=true]:text-white"
                    >
                      <Icon className="h-4 w-4 text-white/50" />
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
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[var(--color-accent-lime)] transition-colors data-[selected=true]:bg-white/10"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Watch Showreel (2026)</span>
                </Command.Item>
                <Command.Item
                  value="Open ATS CV 2026"
                  keywords={["cv", "resume", "pdf", "download", "curriculum vitae"]}
                  onSelect={() => navigate(siteConfig.cvUrl, true)}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/80 transition-colors data-[selected=true]:bg-white/10 data-[selected=true]:text-white"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-[var(--color-accent-lime)]" />
                    <span>Open ATS CV (2026)</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40" />
                </Command.Item>
              </Command.Group>

              <Command.Separator className="my-2 h-px bg-white/10" />

              <Command.Group
                heading="Selected Projects"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:uppercase"
              >
                {projects.map((project) => (
                  <Command.Item
                    key={project.id}
                    value={`${project.title} ${project.category}`}
                    keywords={[project.category, ...project.technologies]}
                    onSelect={() => navigate(`/projects/${project.slug}`)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors data-[selected=true]:bg-white/10 data-[selected=true]:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <span>{project.title}</span>
                      <span className="font-mono text-[10px] text-white/40 uppercase">
                        {project.category}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/40" />
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-2 h-px bg-white/10" />

              <Command.Group
                heading="Connect"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:uppercase"
              >
                {siteConfig.socials.map((social) => (
                  <Command.Item
                    key={social.label}
                    value={social.label}
                    keywords={[social.handle, "social", "connect"]}
                    onSelect={() => navigate(social.href, true)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/75 transition-colors data-[selected=true]:bg-white/10 data-[selected=true]:text-white"
                  >
                    <span>{social.label}</span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-white/40">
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
