import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">07 / testimonials</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">What People Say</h2>
      <p className="text-muted text-sm mb-10">
        Placeholder testimonials — replace with real feedback from mentors, collaborators, or
        clients.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="glass rounded-xl p-5">
            <Quote size={20} className="text-signal mb-3" />
            <p className="text-muted text-sm leading-relaxed mb-4">{t.quote}</p>
            <p className="font-medium text-sm">{t.name}</p>
            <p className="text-xs font-mono text-muted">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
