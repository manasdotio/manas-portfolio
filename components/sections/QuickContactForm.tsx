"use client";

import { useState } from "react";
import { playClickSound } from "../ui/sound";
import { PORTFOLIO_DATA } from "../../data/portfolio";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "020d8940-66fd-4bcd-bc6e-eb6c105f2dc7";

export default function QuickContactForm() {
  const { email: contactEmail, name: ownerName } = PORTFOLIO_DATA.personal;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

    if (botcheck || status === "submitting") {
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setFeedbackMessage("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("error");
      setFeedbackMessage("Please provide a valid email address.");
      return;
    }

    setStatus("submitting");
    setFeedbackMessage("");

    try {
      // Web3Forms must be called directly from the browser —
      // their API is behind Cloudflare which blocks server-side Node.js fetches.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck,
          from_name: "Portfolio Contact Form",
          subject: `New message from ${formData.name} (manassingh.dev)`,
        }),
      });

      const data: { success?: boolean; message?: string } = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus("success");
      setFeedbackMessage("Thank you. Your message has been sent.");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setFeedbackMessage("Couldn’t confirm delivery. Your draft is still here.");
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contactEmail
  )}&su=${encodeURIComponent(
    formData.name
      ? `Project inquiry from ${formData.name}`
      : `Portfolio Inquiry — ${ownerName}`
  )}&body=${encodeURIComponent(formData.message)}`;

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
    formData.name ? "Message from " + formData.name : "Portfolio inquiry"
  )}&body=${encodeURIComponent(formData.message)}`;

  return (
    <div className="w-full rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-1)] p-5 sm:p-7">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5 pb-3.5 border-b border-[var(--border-subtle)]">
        <h3 className="text-lg font-medium">
          Send a note
        </h3>
        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playClickSound()}
          className="inline-flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          title="Compose in Gmail Web"
        >
          <span>Open in Gmail</span>
          <span>↗</span>
        </a>
      </div>

      <noscript>To send a note, use the email link or open Gmail.</noscript>
      <form
        onSubmit={handleSubmit}
        onChange={() => {
          if (status === "success" || status === "error") {
            setStatus("idle");
            setFeedbackMessage("");
          }
        }}
        className="flex flex-col gap-4"
      >
        {/* Hidden honeypot against automated spam */}
        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm text-[var(--color-text-secondary)] mb-1.5">
              Name
            </label>
            <input
              id="contact-name"
              autoComplete="name"
              type="text"
              readOnly={status === "submitting"}
              required
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-dim)] outline-none transition-colors focus:border-accent"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm text-[var(--color-text-secondary)] mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              autoComplete="email"
              type="email"
              readOnly={status === "submitting"}
              required
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-dim)] outline-none transition-colors focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm text-[var(--color-text-secondary)] mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            readOnly={status === "submitting"}
            required
            rows={4}
            placeholder="Tell me about your team, role, or project..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full resize-y rounded-lg border border-[var(--border-default)] bg-[var(--surface-2)] px-3.5 py-2.5 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-dim)] outline-none transition-colors focus:border-accent"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div aria-live="polite">
            {feedbackMessage ? (
              <p
                className={`text-sm ${
                  status === "success" ? "text-[var(--color-status-live)]" : "text-[var(--color-error)]"
                }`}
              >
                {feedbackMessage}
                {status === "error" && (
                  <a href={mailto} className="ml-1 text-accent underline underline-offset-4">
                    Open draft in email
                  </a>
                )}
              </p>
            ) : (
              <span className="text-sm text-[var(--color-text-muted)]">
                I usually reply within a day
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4.5 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] disabled:opacity-50 cursor-pointer shrink-0"
          >
            {status === "submitting" ? (
              <>
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                <span>Sending...</span>
              </>
            ) : status === "success" ? (
              <span>Sent</span>
            ) : (
              <>
                <span>Send message</span>
                <span className="font-mono">→</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
