"use client";

import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";
import { skillGroups } from "@/lib/data";

function SkillBar({ name, level, animate }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span>{name}</span>
        <span className="font-mono text-muted">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-border overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-signal to-sky-400 transition-[width] duration-1000 ease-out"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto" ref={ref}>
      <p className="section-label mb-3">02 / skills</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">Skills &amp; Tools</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group) => {
          const Icon = Icons[group.icon] || Icons.Code2;
          return (
            <div
              key={group.title}
              className="glass rounded-xl p-5 hover:border-signal/40 border border-transparent transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon size={20} className="text-signal" />
                <h3 className="font-display font-semibold">{group.title}</h3>
              </div>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <SkillBar key={item.name} {...item} animate={visible} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
