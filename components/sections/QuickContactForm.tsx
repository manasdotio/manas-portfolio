"use client";

import { useState } from "react";
import { playClickSound } from "../ui/sound";

export default function QuickContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();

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
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "020d8940-66fd-4bcd-bc6e-eb6c105f2dc7",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: "Portfolio Contact Form",
          subject: `New message from ${formData.name} (manassingh.dev)`,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to send message.");

      setStatus("success");
      setFeedbackMessage("Thank you — your message is on its way.");
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setFeedbackMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email directly at manasdotio@gmail.com."
      );
    }
  };

  const inputClassName =
    "w-full border-b border-[var(--border-default)] bg-transparent px-0 py-2 text-sm text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--terracotta)]";

  return (
    <div className="w-full border border-[var(--border-default)] bg-[var(--paper-light)] p-5 sm:p-7">
      <div className="mb-6 border-b border-[var(--border-subtle)] pb-4">
        <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--ink)]">
          Or send a message here
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label htmlFor="contact-name" className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">Your name</span>
            <input
              id="contact-name"
              type="text"
              required
              placeholder="e.g. Sarah Connor"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClassName}
            />
          </label>

          <label htmlFor="contact-email" className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">Email address</span>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="sarah@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClassName}
            />
          </label>
        </div>

        <label htmlFor="contact-message" className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">Message</span>
          <textarea
            id="contact-message"
            required
            rows={3}
            placeholder="Tell me what you’re building, learning, or trying to make simpler..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`${inputClassName} resize-none`}
          />
        </label>

        <div className="flex items-center justify-between gap-4 pt-1">
          {feedbackMessage ? (
            <p role="status" className={`text-xs ${status === "success" ? "text-[var(--sage)]" : "text-[var(--terracotta-dark)]"}`}>
              {feedbackMessage}
            </p>
          ) : (
            <span className="text-[11px] text-[var(--muted)]">I&apos;ll reply by email</span>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 bg-[var(--terracotta)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#18120e] transition-colors duration-200 hover:bg-[var(--terracotta-dark)] disabled:cursor-wait disabled:opacity-50"
          >
            {status === "submitting" ? (
              <>
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-[var(--paper)] border-t-transparent" />
                <span>Sending</span>
              </>
            ) : status === "success" ? (
              <span>Sent ✓</span>
            ) : (
              <>
                <span>Send it over</span>
                <span>→</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
