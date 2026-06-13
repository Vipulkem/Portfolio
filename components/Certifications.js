import { Award, ExternalLink, Trophy } from "lucide-react";
import { certifications, achievements } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <p className="section-label mb-3">06 / certifications</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">
        Certifications &amp; Achievements
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {certifications.map((c) => (
          <div
            key={c.name}
            className="glass rounded-xl p-4 flex items-start gap-3 hover:border-signal/40 border border-transparent transition-colors"
          >
            <Award size={20} className="text-signal shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm leading-snug">{c.name}</p>
              <p className="text-muted text-xs font-mono mt-0.5">{c.issuer}</p>
              {c.url && (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-signal mt-1 hover:underline"
                >
                  Verify <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {achievements.map((a) => (
          <a
            key={a.title}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-4 flex items-center gap-3 hover:border-signal/40 border border-transparent transition-colors"
          >
            <Trophy size={20} className="text-warn shrink-0" />
            <div>
              <p className="font-medium text-sm">{a.title}</p>
              <p className="text-muted text-xs font-mono">{a.platform}</p>
            </div>
            <ExternalLink size={14} className="ml-auto text-muted" />
          </a>
        ))}
      </div>
    </section>
  );
}
