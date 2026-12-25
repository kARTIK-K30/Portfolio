import {Github, Linkedin, Mail} from 'lucide-react';
import {ALL_SECTIONS, PROFILE} from '../data/profile';
import {KKEmblem} from './KKEmblem';

interface FooterProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function Footer({motionEnabled, onToggleMotion}: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-[#050507] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <a href="#home" className="inline-flex items-center gap-3 whitespace-nowrap">
            <KKEmblem className="h-8 w-8" />
            <span className="font-display text-xl font-bold tracking-[0.06em] text-[#f2ece2] uppercase">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#bfb8ac]">
            {ALL_SECTIONS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="transition-colors hover:text-[#f4d078]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Kartik Kumar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#d9d2c7] transition-colors hover:border-[#d9a441] hover:text-[#f4d078]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#d9d2c7] transition-colors hover:border-[#d9a441] hover:text-[#f4d078]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#d9d2c7] transition-colors hover:border-[#d9a441] hover:text-[#f4d078]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#9c9589] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <button
            type="button"
            onClick={onToggleMotion}
            className="w-fit cursor-pointer text-xs font-medium text-[#b8b1a5] transition-colors hover:text-[#f4d078]"
          >
            Motion: {motionEnabled ? 'Enabled' : 'Reduced'}
          </button>
        </div>
      </div>
    </footer>
  );
}
