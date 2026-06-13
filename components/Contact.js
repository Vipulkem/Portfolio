"use client";

import { useState } from "react";
import * as Icons from "lucide-react";
import { profile, socials } from "@/lib/data";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    try {
      // Wire this up to your preferred backend: Formspree, Resend, EmailJS, etc.
      // Example (Formspree): replace YOUR_FORM_ID below.
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">08 / contact</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">Let&apos;s Talk</h2>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-muted leading-relaxed mb-6">
            Have a role, project, or dataset you&apos;d like a second pair of eyes on? I&apos;m
            open to entry-level Data Analyst / Data Science opportunities and collaborations.
          </p>

          <div className="space-y-3 mb-8 font-mono text-sm">
            <div className="flex items-center gap-3">
              <Icons.Mail size={18} className="text-signal" />
              <a href={`mailto:${profile.email}`} className="hover:text-signal">
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Icons.Phone size={18} className="text-signal" />
              <a href={`tel:${profile.phone}`} className="hover:text-signal">
                {profile.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Icons.MapPin size={18} className="text-signal" />
              <span>{profile.location}</span>
            </div>
          </div>

          <p className="section-label mb-3">Find me online</p>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => {
              const Icon = Icons[s.icon] || Icons.Link;
              return (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="p-2.5 rounded-lg border border-border hover:border-signal hover:text-signal transition-colors"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-xl p-5 sm:p-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-xs font-mono text-muted mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg bg-transparent border border-border px-3 py-2.5 text-sm focus:border-signal outline-none transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-mono text-muted mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg bg-transparent border border-border px-3 py-2.5 text-sm focus:border-signal outline-none transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-xs font-mono text-muted mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full rounded-lg bg-transparent border border-border px-3 py-2.5 text-sm focus:border-signal outline-none transition-colors resize-none"
              placeholder="Tell me about your role or project..."
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-signal text-bg font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-signal text-sm text-center">Message sent — thanks!</p>
          )}
          {status === "error" && (
            <p className="text-warn text-sm text-center">
              Couldn&apos;t send — connect a form backend (see code comments) or email me
              directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
