"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-line bg-paper2/60 px-4 py-3.5 text-[16px] text-ink placeholder:text-[#A39D8E] outline-none transition-colors focus:border-ink";

function SendIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M14.5 1.5L7 9M14.5 1.5l-4.5 13-3-5.5-5.5-3 13-4.5z" />
    </svg>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");

    try {
      const directKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      let res: Response;
      if (directKey) {
        res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: directKey,
            subject: `New message from ${data.name || "visitor"} — zeshin.in`,
            from_name: data.name ? String(data.name) : "Zeshin Studio",
            ...data,
          }),
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok || !result.success) {
          throw new Error(result.message || "Something went wrong.");
        }
      } else {
        res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok || result.error) {
          throw new Error(result.error || result.message || "Something went wrong.");
        }
      }

      setStatus("sent");
      form.reset();
      setToast(true);
      setTimeout(() => setToast(false), 4500);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate={false} className="flex w-full flex-col border border-line bg-card p-6 md:p-10">
        <p className="mono-label">Or use the form — same people either way</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="mono-label">Your name</span>
            <input name="name" required maxLength={120} autoComplete="name" placeholder="Who's writing?" className={`${field} mt-3`} />
          </label>
          <label className="block">
            <span className="mono-label">Email</span>
            <input name="email" type="email" required maxLength={160} autoComplete="email" placeholder="you@somewhere.in" className={`${field} mt-3`} />
          </label>
        </div>

        <label className="mt-6 flex flex-1 flex-col">
          <span className="mono-label">What&apos;s on your mind</span>
          <textarea name="message" required minLength={10} maxLength={4000} rows={6} placeholder="Tell us a little about it. Plain words are fine here." className={`${field} mt-3 min-h-[200px] flex-1 resize-y`} />
        </label>

        {/* honeypots — real people never see or fill these */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" style={{ display: "none" }} />

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] items-center gap-2.5 bg-ink px-7 py-3 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-orange disabled:opacity-80">
            <SendIcon />
            {status === "sending" ? "Sending…" : "Send it"}
          </button>

          <AnimatePresence>
            {status === "sent" && (
              <motion.p role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-script text-[24px] italic text-orange-deep">
                Message received. We&apos;ll write back ourselves.
              </motion.p>
            )}
          </AnimatePresence>
          {status === "error" && <p role="alert" className="text-[15px] text-[#B3320B]">{error}</p>}
        </div>
      </form>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-[80] max-w-[320px] border border-ink bg-graphite px-5 py-4 text-paper shadow-[6px_6px_0_#FF5A1F]"
          >
            <p className="font-display text-[18px]">Message received.</p>
            <p className="mt-1 text-[14px] text-[#9AA3AF]">Thanks — a real person will reply within a couple of working days.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
