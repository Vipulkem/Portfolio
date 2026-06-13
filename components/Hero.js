"use client";

import { useEffect, useState } from "react";
import { Download, Mail, FolderGit2 } from "lucide-react";
import { profile } from "@/lib/data";

const LOG_LINES = [
  "$ whoami",
  "> Vipul Kem — Data Analyst",
  "$ load skills.csv",
  "> Python, SQL, Power BI, ML, NLP ... OK",
  "$ load resume.pdf",
  "> Education: BCA, Subharti University ... OK",
  "> Internship: Data Science @ Uplyx ... OK",
  "$ status",
  "> ready_for_hire = True",
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= LOG_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 450);
    return () => clearTimeout(t);
  }, [visibleLines]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden grid-bg"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/60 to-bg light:via-bg-light/60 light:to-bg-light pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div className="animate-fade-up">
          <p className="section-label mb-4">// data analyst portfolio</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-5">
            Hi, I&apos;m {profile.name.split(" ")[0]}.
            <br />
            I find the <span className="text-gradient">signal</span> in your data.
          </h1>
          <p className="text-muted text-base sm:text-lg max-w-xl mb-4 font-mono">
            {profile.roles.join(" · ")}
          </p>
          <p className="text-muted max-w-xl mb-8 leading-relaxed">{profile.intro}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-signal text-bg font-semibold hover:opacity-90 transition-opacity"
            >
              <Download size={18} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border hover:border-signal/60 transition-colors"
            >
              <Mail size={18} /> Contact Me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border hover:border-signal/60 transition-colors"
            >
              <FolderGit2 size={18} /> View Projects
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-2xl bg-signal/10 blur-2xl" aria-hidden="true" />
            <div className="relative glass rounded-2xl p-4 sm:p-5">
              {/* Terminal signature element */}
              <div className="rounded-lg bg-black/40 light:bg-black/5 border border-border p-4 font-mono text-xs sm:text-sm leading-relaxed min-h-[260px]">
                <div className="flex gap-1.5 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-warn/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-signal/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400/70" />
                </div>
                {LOG_LINES.slice(0, visibleLines).map((line, i) => (
                  <div
                    key={i}
                    className={line.startsWith(">") ? "text-signal" : "text-muted"}
                  >
                    {line}
                  </div>
                ))}
                {visibleLines < LOG_LINES.length && (
                  <span className="inline-block w-2 h-3 bg-signal animate-blink align-middle ml-1" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
