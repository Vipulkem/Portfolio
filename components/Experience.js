import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">04 / experience</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">Experience</h2>

      <div className="space-y-6">
        {experience.map((e) => (
          <div key={e.role} className="glass rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-signal/10 text-signal">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{e.role}</h3>
                  <p className="text-signal text-sm font-mono">{e.org}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 text-xs text-muted font-mono">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {e.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {e.location}
                </span>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-2 leading-relaxed">
                  <span className="text-signal mt-1">▸</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
