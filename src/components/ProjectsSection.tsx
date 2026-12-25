import {motion} from 'framer-motion';
import {
  AlertCircle,
  Award,
  ExternalLink,
  FolderGit2,
  Github,
  RefreshCw,
  Search,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {PROFILE} from '../data/profile';
import {FEATURED_PROJECTS} from '../data/projects';
import {
  fetchAllPublicRepos,
  formatRepoTitle,
  type GithubRepo,
  safeExternalUrl,
} from '../lib/github';
import {NewsSentimentPreview, VirexAiPreview} from './FeaturedProjectPreviews';
import {ProjectCard, type UnifiedProject} from './ProjectCard';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

type RepoTypeFilter = 'all' | 'sources' | 'forks' | 'archived';

interface ProjectsSectionProps {
  motionEnabled: boolean;
}

export function ProjectsSection({motionEnabled}: ProjectsSectionProps) {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [pagesFetched, setPagesFetched] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [typeFilter, setTypeFilter] = useState<RepoTypeFilter>('all');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'stars' | 'name'>('updated');

  const loadAllRepos = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllPublicRepos(PROFILE.githubUsername, signal);
      setRepos(result.repos);
      setPagesFetched(result.pagesFetched);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach GitHub right now. Please retry or visit my GitHub profile directly.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadAllRepos(controller.signal);
    return () => controller.abort();
  }, [loadAllRepos]);

  const unifiedProjects = useMemo<UnifiedProject[]>(() => {
    return repos.map((r) => {
      const tagSet = new Set<string>();
      if (r.language) tagSet.add(r.language);
      if (Array.isArray(r.topics)) {
        r.topics.forEach((t) => tagSet.add(t));
      }
      return {
        id: `gh-${r.id}`,
        title: formatRepoTitle(r.name),
        rawName: r.name,
        description: r.description?.trim() || 'No description provided on GitHub.',
        tags: Array.from(tagSet),
        language: r.language || null,
        repoUrl: r.html_url,
        liveUrl: safeExternalUrl(r.homepage),
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        updatedAt: r.updated_at || r.pushed_at || '',
        isFork: Boolean(r.fork),
        isArchived: Boolean(r.archived),
      };
    });
  }, [repos]);

  const counts = useMemo(() => {
    return {
      all: unifiedProjects.length,
      sources: unifiedProjects.filter((p) => !p.isFork && !p.isArchived).length,
      forks: unifiedProjects.filter((p) => p.isFork).length,
      archived: unifiedProjects.filter((p) => p.isArchived).length,
    };
  }, [unifiedProjects]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const p of unifiedProjects) {
      if (p.language) set.add(p.language);
    }
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [unifiedProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = unifiedProjects.filter((p) => {
      if (typeFilter === 'sources' && (p.isFork || p.isArchived)) return false;
      if (typeFilter === 'forks' && !p.isFork) return false;
      if (typeFilter === 'archived' && !p.isArchived) return false;

      if (selectedLanguage !== 'All' && p.language !== selectedLanguage) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.rawName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return list.sort((a, b) => {
      if (sortBy === 'stars') {
        if (b.stars !== a.stars) return b.stars - a.stars;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [unifiedProjects, typeFilter, selectedLanguage, searchQuery, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedLanguage('All');
    setTypeFilter('all');
  };

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            title="Projects"
            subtitle="Two flagship AI and analytics systems followed by every public repository fetched across all pages from GitHub."
            motionEnabled={motionEnabled}
          />

          <div className="mb-12 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubReposPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-sm inline-flex min-h-[42px] items-center gap-2 border border-[#d9a441]/50 bg-gradient-to-r from-[#b81e17] to-[#84120d] px-4 py-2 text-xs font-semibold text-[#fff5e2] transition-all hover:border-[#f4d078]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => loadAllRepos()}
              disabled={loading}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#14161d] px-4 py-2 text-xs font-semibold text-[#e6dfd3] transition-colors hover:border-[#d9a441]/55 hover:text-[#f4d078] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Featured Project Showcases (Always visible even if GitHub API is unavailable) */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#d9a441]" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold tracking-[0.04em] text-[#f4d078] uppercase">
              Featured Projects
            </h3>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {FEATURED_PROJECTS.map((fp) => {
              const verifiedRepo = safeExternalUrl(fp.repoUrl);
              const verifiedLive = safeExternalUrl(fp.liveUrl);

              return (
                <motion.article
                  key={fp.id}
                  initial={motionEnabled ? {opacity: 0, y: 20} : false}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.2}}
                  transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
                  className="h-full"
                >
                  <TiltPanel enabled={motionEnabled} className="h-full p-6 md:p-7">
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div className="space-y-5">
                        <div>
                          <p className="font-mono text-xs text-[#d9a441] tabular-nums">
                            Featured · {fp.index}
                          </p>
                          <h4 className="mt-1 font-display text-3xl font-bold tracking-[0.02em] text-[#f5f0e6] uppercase">
                            {fp.title}
                          </h4>
                        </div>

                        {fp.id === 'news-sentiment' ? (
                          <NewsSentimentPreview motionEnabled={motionEnabled} />
                        ) : (
                          <VirexAiPreview motionEnabled={motionEnabled} />
                        )}

                        <div className="space-y-2.5 text-sm leading-relaxed text-[#cfc8bc]">
                          {fp.descriptions.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>

                        {fp.achievement && (
                          <div className="flex items-start gap-2.5 rounded-xl border border-[#d9a441]/35 bg-[#d9a441]/10 px-4 py-3 text-xs font-medium text-[#f7dca0]">
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#f4d078]" />
                            <span>{fp.achievement}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4 border-t border-white/10 pt-4">
                        <p className="text-xs font-medium text-[#e6be67]">
                          {fp.techStack.join(' · ')}
                        </p>

                        {(verifiedRepo || verifiedLive) && (
                          <div className="flex flex-wrap gap-2.5">
                            {verifiedRepo && (
                              <a
                                href={verifiedRepo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="chamfer-sm inline-flex min-h-[38px] items-center gap-1.5 border border-[#d9a441]/45 bg-[#191b23] px-3.5 py-1.5 text-xs font-semibold text-[#f5ecd9] hover:border-[#f4d078]"
                              >
                                <Github className="h-3.5 w-3.5 text-[#f4d078]" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {verifiedLive && (
                              <a
                                href={verifiedLive}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="chamfer-sm inline-flex min-h-[38px] items-center gap-1.5 border border-[#c9231b]/65 bg-gradient-to-r from-[#b81e17] to-[#84120d] px-3.5 py-1.5 text-xs font-semibold text-[#fff5e2] hover:border-[#f4d078]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </TiltPanel>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* All Public GitHub Repositories Subheading */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#c9231b]" aria-hidden="true" />
          <h3 className="font-display text-2xl font-bold tracking-[0.04em] text-[#f2ece2] uppercase">
            All GitHub Repositories
          </h3>
        </div>

        {/* Filter, Search, Sort & Live Summary Bar */}
        <div className="armor-panel mb-8 rounded-2xl p-4 md:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#a8a196]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories, descriptions, or tags..."
                aria-label="Search repositories"
                className="min-h-[42px] w-full rounded-lg border border-white/12 bg-[#0b0c10] pr-4 pl-10 text-sm text-[#f2ece2] placeholder:text-[#7f796f] focus:border-[#d9a441] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter repository type"
                className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-[#0b0c10] p-1"
              >
                {(
                  [
                    {id: 'all', label: `All (${counts.all})`},
                    {id: 'sources', label: `Sources (${counts.sources})`},
                    {id: 'forks', label: `Forks (${counts.forks})`},
                    {id: 'archived', label: `Archived (${counts.archived})`},
                  ] as const
                ).map((tab) => {
                  const active = typeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setTypeFilter(tab.id)}
                      className={`min-h-[34px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap tabular-nums transition-colors ${
                        active
                          ? 'bg-[#b81e17] text-[#fff6e5]'
                          : 'text-[#bfb9ad] hover:text-[#f4d078]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="project-sort" className="text-xs text-[#9e978c]">
                  Sort
                </label>
                <select
                  id="project-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars' | 'name')}
                  className="min-h-[40px] rounded-lg border border-white/12 bg-[#0b0c10] px-3 text-xs font-medium text-[#f0eae0] focus:border-[#d9a441] focus:outline-none"
                >
                  <option value="updated">Recently updated</option>
                  <option value="stars">Most starred</option>
                  <option value="name">Name (A–Z)</option>
                </select>
              </div>
            </div>
          </div>

          {languages.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
              {languages.map((lang) => {
                const active = selectedLanguage === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#d9a441]/22 text-[#f7d889] ring-1 ring-[#d9a441]/55'
                        : 'bg-white/[0.04] text-[#c3bdb2] hover:bg-white/[0.08] hover:text-[#f5efe4]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          )}

          {!loading && !error && (
            <p className="mt-3 text-xs text-[#a8a196] tabular-nums">
              Showing {filteredProjects.length} of {unifiedProjects.length}{' '}
              {unifiedProjects.length === 1 ? 'repository' : 'repositories'}
              {pagesFetched > 1 ? ` · Loaded across ${pagesFetched} GitHub pages` : ''}
            </p>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-[#e6392e]/40 bg-[#2a0f0e]/60 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff867c]" />
              <div>
                <p className="text-sm font-semibold text-[#ffd8d4]">
                  GitHub repositories unavailable
                </p>
                <p className="mt-1 text-xs text-[#e0bab6]">{error}</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => loadAllRepos()}
                className="min-h-[38px] cursor-pointer rounded-lg border border-[#ff867c]/40 px-4 py-2 text-xs font-semibold text-[#ffe3e0] transition-colors hover:bg-[#e6392e]/25"
              >
                Retry
              </button>
              <a
                href={PROFILE.githubReposPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-[#f5efe4] hover:border-[#d9a441]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Open GitHub</span>
              </a>
            </div>
          </div>
        )}

        {/* Loading Skeleton State */}
        {loading && unifiedProjects.length === 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((skeleton) => (
              <div
                key={skeleton}
                className="armor-panel h-[250px] animate-pulse rounded-2xl p-6"
              >
                <div className="h-4 w-28 rounded bg-white/10" />
                <div className="mt-4 h-7 w-2/3 rounded bg-white/10" />
                <div className="mt-4 h-3 w-full rounded bg-white/8" />
                <div className="mt-2 h-3 w-4/5 rounded bg-white/8" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="armor-panel flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <FolderGit2 className="h-10 w-10 text-[#d9a441]" />
            <h3 className="mt-4 font-display text-2xl font-bold tracking-[0.03em] text-[#f5f0e6] uppercase">
              {unifiedProjects.length === 0
                ? 'No public repositories found'
                : 'No matching repositories'}
            </h3>
            <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-[#bdb6aa]">
              {unifiedProjects.length === 0
                ? 'No public repositories were returned for kARTIK-K30 right now. You can visit my GitHub profile directly.'
                : 'Try clearing your search, switching repository type, or resetting language filters.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {unifiedProjects.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[40px] cursor-pointer rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#f0eae0] hover:border-[#d9a441]"
                >
                  Clear filters
                </button>
              )}
              <a
                href={PROFILE.githubReposPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#d9a441]/50 bg-[#b81e17] px-4 py-2 text-xs font-semibold text-[#fff5e2] hover:bg-[#cf241c]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Open GitHub</span>
              </a>
            </div>
          </div>
        )}

        {/* Display ALL matching public repositories */}
        {filteredProjects.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                motionEnabled={motionEnabled}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
