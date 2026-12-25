import {motion} from 'framer-motion';
import {
  Archive,
  Calendar,
  ExternalLink,
  GitFork,
  Github,
  Star,
} from 'lucide-react';
import {formatRepoDate} from '../lib/github';
import {TiltPanel} from './TiltPanel';

export interface UnifiedProject {
  id: string;
  title: string;
  rawName: string;
  description: string;
  tags: string[];
  language: string | null;
  repoUrl: string;
  liveUrl?: string;
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
  isArchived: boolean;
}

interface ProjectCardProps {
  project: UnifiedProject;
  index: number;
  motionEnabled: boolean;
}

export function ProjectCard({
  project,
  index,
  motionEnabled,
}: ProjectCardProps) {
  const projectNumber = String(index + 1).padStart(2, '0');

  const metaParts: string[] = ['GitHub'];
  if (project.isFork) {
    metaParts.push('Fork');
  }
  if (project.isArchived) {
    metaParts.push('Archived');
  }

  return (
    <motion.article
      initial={motionEnabled ? {opacity: 0, y: 18} : false}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{
        duration: 0.42,
        delay: motionEnabled ? Math.min(index * 0.035, 0.28) : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <TiltPanel enabled={motionEnabled} className="h-full p-6">
        <div className="flex h-full flex-col justify-between gap-5">
          <div>
            {/* Project Number & Clear Type Labels */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#b5ae9f]">
                <span className="font-mono font-medium text-[#d9a441] tabular-nums">
                  {projectNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>{metaParts.join(' · ')}</span>
                {project.isArchived && (
                  <Archive className="h-3.5 w-3.5 text-[#ff9d47]" aria-label="Archived repository" />
                )}
              </div>

              <Github className="h-4 w-4 shrink-0 text-[#d9a441]/80" aria-hidden="true" />
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-[0.02em] text-[#f5f0e6] uppercase break-words">
              {project.title}
            </h3>

            {project.rawName.toLowerCase() !== project.title.toLowerCase() && (
              <p className="mt-0.5 font-mono text-[11px] text-[#8f887d] break-all">
                {project.rawName}
              </p>
            )}

            <p className="mt-2.5 text-sm leading-relaxed text-[#c6bfb3]">
              {project.description}
            </p>

            {project.tags.length > 0 && (
              <p className="mt-4 text-xs font-medium text-[#e6be67]">
                {project.tags.join(' · ')}
              </p>
            )}
          </div>

          <div className="space-y-4 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#aba498]">
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Star className="h-3.5 w-3.5 text-[#f4d078]" />
                {project.stars}
              </span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <GitFork className="h-3.5 w-3.5 text-[#d9a441]" />
                {project.forks}
              </span>
              {project.updatedAt && (
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-[#9c9589]" />
                  {formatRepoDate(project.updatedAt)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chamfer-sm inline-flex min-h-[38px] items-center gap-1.5 border border-[#d9a441]/40 bg-[#191b23] px-3.5 py-1.5 text-xs font-semibold text-[#f5ecd9] whitespace-nowrap transition-colors hover:border-[#f4d078] hover:bg-[#232632]"
              >
                <Github className="h-3.5 w-3.5 text-[#f4d078]" />
                <span>View Repository</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chamfer-sm inline-flex min-h-[38px] items-center gap-1.5 border border-[#c9231b]/65 bg-gradient-to-r from-[#b81e17]/90 to-[#84120d]/90 px-3.5 py-1.5 text-xs font-semibold text-[#fff5e2] whitespace-nowrap transition-colors hover:border-[#f4d078]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltPanel>
    </motion.article>
  );
}
