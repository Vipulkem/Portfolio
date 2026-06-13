import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">05 / education</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">Education</h2>

      <div className="space-y-6">
        {education.map((e) => (
          <div key={e.degree} className="glass rounded-xl p-5 sm:p-6 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-signal/10 text-signal shrink-0">
              <GraduationCap size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-semibold text-lg">{e.degree}</h3>
              <p className="text-signal text-sm font-mono mb-2">{e.school}</p>
              <div className="flex flex-wrap gap-4 text-xs text-muted font-mono">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {e.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {e.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-muted text-sm mt-6">
        Relevant coursework: Data Structures &amp; Algorithms, Database Management Systems,
        Statistics, Operating Systems, Python Programming, Web Technologies.
      </p>
    </section>
  );
}
