import { CheckCircle2 } from "lucide-react";
import { profile, strengths } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">01 / about</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">About Me</h2>

      <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10">
        <div className="space-y-5">
          <p className="text-muted leading-relaxed">{profile.intro}</p>
          <div className="glass rounded-xl p-5">
            <p className="section-label mb-2">Career Objective</p>
            <p className="leading-relaxed">{profile.objective}</p>
          </div>
        </div>

        <div className="glass rounded-xl p-5">
          <p className="section-label mb-4">Key Strengths</p>
          <ul className="space-y-3">
            {strengths.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm leading-relaxed">
                <CheckCircle2 size={18} className="text-signal shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
