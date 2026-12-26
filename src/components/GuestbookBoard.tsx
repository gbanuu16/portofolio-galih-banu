"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MessageSquarePlus, Send, Trash2 } from "lucide-react";
import { PixelWindowBar } from "@/components/pixel/PixelSprites";

interface GuestbookEntry {
  id: string;
  name: string;
  tag: string;
  message: string;
  date: string;
}

const STORAGE_KEY = "galih_banu_guestbook_v1";

const SEED_ENTRIES: GuestbookEntry[] = [
  {
    id: "host-welcome",
    name: "Galih Banu Tresna",
    tag: "Host · Creator",
    message:
      "Halo! Terima kasih sudah mampir ke portofolio saya. Silakan tinggalkan catatan singkat di sini, atau hubungi langsung lewat halaman Contact (Email / LinkedIn) kalau ingin berkolaborasi.",
    date: "2026",
  },
];

export function GuestbookBoard() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(SEED_ENTRIES);
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestbookEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setEntries([...parsed, ...SEED_ENTRIES]);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) return;

    const newEntry: GuestbookEntry = {
      id: `user-${Date.now()}`,
      name: cleanName,
      tag: tag.trim() || "Visitor",
      message: cleanMsg,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
    };

    setEntries((prev) => {
      const next = [newEntry, ...prev];
      try {
        const userOnly = next.filter((item) => item.id.startsWith("user-"));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });

    setName("");
    setTag("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        const userOnly = next.filter((item) => item.id.startsWith("user-"));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Sign form */}
      <form
        onSubmit={handleSubmit}
        className="pixel-panel h-fit overflow-hidden lg:sticky lg:top-28 lg:col-span-5"
      >
        <PixelWindowBar title="SIGN_BOOK.EXE" tag="LOCAL" accent="lime" />

        <div className="space-y-5 p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <MessageSquarePlus className="h-4 w-4 text-[var(--color-accent-lime)]" />
            <h2 className="font-pixel text-[11px] tracking-[0.2em] text-white/85 uppercase">
              Sign the Guestbook
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="gb-name"
                className="font-pixel mb-1.5 block text-[10px] tracking-wider text-white/55 uppercase"
              >
                Your Name *
              </label>
              <input
                id="gb-name"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full border-2 border-white/15 bg-[#07070b] px-4 py-2.5 font-mono text-sm text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gb-tag"
                className="font-pixel mb-1.5 block text-[10px] tracking-wider text-white/55 uppercase"
              >
                Role / Vibe (Optional)
              </label>
              <input
                id="gb-tag"
                type="text"
                maxLength={32}
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="e.g. Designer, Developer, Creator"
                className="w-full border-2 border-white/15 bg-[#07070b] px-4 py-2.5 font-mono text-sm text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="gb-message"
                className="font-pixel mb-1.5 block text-[10px] tracking-wider text-white/55 uppercase"
              >
                Message *
              </label>
              <textarea
                id="gb-message"
                required
                rows={4}
                maxLength={280}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say hello, drop feedback, or leave a note..."
                className="w-full resize-none border-2 border-white/15 bg-[#07070b] px-4 py-2.5 font-mono text-sm text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="pixel-btn-lime w-full cursor-pointer gap-2 px-6 py-3 font-pixel text-xs font-bold uppercase"
          >
            <Send className="h-4 w-4" />
            <span>{submitted ? "Signed! Thanks!" : "Post Note"}</span>
          </button>

          <p className="font-mono text-[10px] leading-relaxed text-white/45">
            Browser local mode: your notes are stored privately in this
            device&apos;s localStorage and can be deleted anytime.
          </p>
        </div>
      </form>

      {/* Notes wall */}
      <div className="space-y-4 lg:col-span-7">
        <div className="mb-2 flex items-center justify-between font-pixel text-[11px] text-white/50 uppercase">
          <span>NOTES WALL //</span>
          <span className="text-[var(--color-accent-cyan)]">
            {entries.length} {entries.length === 1 ? "ENTRY" : "ENTRIES"}
          </span>
        </div>

        {entries.map((entry, idx) => {
          const isOwnNote = entry.id.startsWith("user-");
          return (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="pixel-panel p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-[family-name:var(--font-big-shoulders)] text-lg font-bold text-white uppercase">
                    {entry.name}
                  </span>
                  <span className="font-pixel border border-[var(--color-accent-lime)]/50 bg-[#07070b] px-2.5 py-0.5 text-[9px] text-[var(--color-accent-lime)] uppercase">
                    {entry.tag}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-white/40">
                    {entry.date}
                  </span>
                  {isOwnNote && (
                    <button
                      type="button"
                      onClick={() => handleDelete(entry.id)}
                      aria-label="Delete your note"
                      title="Delete note"
                      className="cursor-pointer text-white/40 transition-colors hover:text-[var(--color-accent)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/75">
                {entry.message}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
