import { profile, socials } from "@/lib/data";
import * as Icons from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex gap-3">
          {socials.slice(0, 5).map((s) => {
            const Icon = Icons[s.icon] || Icons.Link;
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="hover:text-signal transition-colors"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
