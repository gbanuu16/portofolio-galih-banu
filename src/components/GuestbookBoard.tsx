"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MessageSquarePlus, Send, Trash2 } from "lucide-react";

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
        className="h-fit space-y-5 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-center gap-2.5">
          <MessageSquarePlus className="h-4 w-4 text-[var(--color-accent-lime)]" />
          <h2 className="font-mono text-xs tracking-[0.28em] text-white/75 uppercase">
            Sign the Guestbook
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="gb-name"
              className="mb-1.5 block font-mono text-[11px] tracking-wider text-white/45 uppercase"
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
              className="w-full rounded-xl border border-white/12 bg-black/60 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="gb-tag"
              className="mb-1.5 block font-mono text-[11px] tracking-wider text-white/45 uppercase"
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
              className="w-full rounded-xl border border-white/12 bg-black/60 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="gb-message"
              className="mb-1.5 block font-mono text-[11px] tracking-wider text-white/45 uppercase"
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
              className="w-full resize-none rounded-xl border border-white/12 bg-black/60 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--color-accent-lime)] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-accent-lime)] px-6 py-3 text-sm font-semibold text-black transition-transform duration-200 hover:scale-[1.01]"
        >
          <Send className="h-4 w-4" />
          <span>{submitted ? "Signed! Thanks!" : "Post Note"}</span>
        </button>

        <p className="font-mono text-[10px] leading-relaxed text-white/40">
          Browser local mode: your notes are stored privately in this
          device&apos;s localStorage and can be deleted anytime.
        </p>
      </form>

      {/* Notes wall */}
      <div className="space-y-4 lg:col-span-7">
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-white/40 uppercase">
          <span>Notes Wall</span>
          <span>
            {entries.length} {entries.length === 1 ? "Entry" : "Entries"}
          </span>
        </div>

        {entries.map((entry, idx) => {
          const isOwnNote = entry.id.startsWith("user-");
          return (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/20"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-base font-medium text-white">
                    {entry.name}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-accent-lime)] uppercase">
                    {entry.tag}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-white/35">
                    {entry.date}
                  </span>
                  {isOwnNote && (
                    <button
                      type="button"
                      onClick={() => handleDelete(entry.id)}
                      aria-label="Delete your note"
                      title="Delete note"
                      className="cursor-pointer text-white/35 transition-colors hover:text-[var(--color-accent)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed font-light text-white/75">
                {entry.message}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
