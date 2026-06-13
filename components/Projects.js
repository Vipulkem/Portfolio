"use client";

import { useMemo, useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  const allTech = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const [filter, setFilter] = useState("All");

  const filtered = projects.filter(
    (p) => filter === "All" || p.tech.includes(filter)
  );

  return (
    <section id="projects" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">03 / projects</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">Projects</h2>

      <div className="flex flex-wrap gap-2 mb-10">
        {allTech.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
              filter === t
                ? "bg-signal text-bg border-signal"
                : "border-border text-muted hover:border-signal/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <article
            key={p.title}
            className="glass rounded-xl p-5 flex flex-col hover:-translate-y-1 hover:border-signal/40 border border-transparent transition-all duration-300"
          >
            <h3 className="font-display font-semibold text-lg mb-1">{p.title}</h3>
            <p className="text-signal text-xs font-mono mb-3">{p.subtitle}</p>
            <p className="text-muted text-sm leading-relaxed mb-4">{p.description}</p>

            <ul className="text-sm space-y-1.5 mb-4">
              {p.insights.map((ins) => (
                <li key={ins} className="flex gap-2 leading-relaxed">
                  <span className="text-signal mt-1">▸</span>
                  <span>{ins}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono px-2 py-1 rounded-md bg-border/60 text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex gap-3 pt-2 border-t border-border">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm pt-3 text-muted hover:text-signal transition-colors"
                >
                  <Github size={16} /> Code
                </a>
              )}
              {p.demo ? (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm pt-3 text-muted hover:text-signal transition-colors"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm pt-3 text-muted/50">
                  <ExternalLink size={16} /> Demo coming soon
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
