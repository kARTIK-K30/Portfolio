import {AnimatePresence, motion} from 'framer-motion';
import {Award, Eye, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {CERTIFICATIONS} from '../data/certifications';
import {CertificationBadge} from './CertificationBadge';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

interface CertificationsSectionProps {
  motionEnabled: boolean;
}

export function CertificationsSection({motionEnabled}: CertificationsSectionProps) {
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<{
    title: string;
    src: string;
    isPdf: boolean;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const years = useMemo(() => {
    const set = new Set(CERTIFICATIONS.map((c) => c.year));
    return ['All', ...Array.from(set).sort((a, b) => b.localeCompare(a))];
  }, []);

  const categories = useMemo(() => {
    const set = new Set(CERTIFICATIONS.map((c) => c.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return CERTIFICATIONS.filter((item) => {
      const yearOk = selectedYear === 'All' || item.year === selectedYear;
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      return yearOk && catOk;
    });
  }, [selectedYear, selectedCategory]);

  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="06"
          title="Certifications & Achievements"
          subtitle="Verified résumé highlights including job simulations, internship, bootcamp, networking badge, and hackathon recognitions."
          motionEnabled={motionEnabled}
        />

        {/* Year and Category Filters */}
        <div className="armor-panel mb-10 flex flex-col gap-4 rounded-2xl p-4 md:flex-row md:items-center md:justify-between md:p-5">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#b81e17] text-[#fff6e5]'
                      : 'bg-white/[0.04] text-[#c3bdb2] hover:bg-white/[0.08] hover:text-[#f4d078]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Filter by year">
            {years.map((yr) => {
              const active = selectedYear === yr;
              return (
                <button
                  key={yr}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedYear(yr)}
                  className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1 font-mono text-xs font-medium whitespace-nowrap tabular-nums transition-colors ${
                    active
                      ? 'bg-[#d9a441]/25 text-[#f7d889] ring-1 ring-[#d9a441]/60'
                      : 'bg-white/[0.04] text-[#c3bdb2] hover:text-[#f4d078]'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => {
            const previewSrc = item.fileUrl;
            const isPdf = Boolean(item.fileUrl?.toLowerCase().endsWith('.pdf'));

            return (
              <motion.article
                key={item.id}
                initial={motionEnabled ? {opacity: 0, y: 18} : false}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.42,
                  delay: motionEnabled ? Math.min(idx * 0.04, 0.28) : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltPanel enabled={motionEnabled} className="h-full p-5 md:p-6">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <CertificationBadge
                          variant={item.badgeVariant}
                          className="h-16 w-16 shrink-0 drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)]"
                        />
                        <span className="font-mono text-xs font-medium text-[#d9a441] tabular-nums">
                          {item.index} · {item.year}
                        </span>
                      </div>

                      <p className="mt-4 text-[11px] font-medium tracking-wide text-[#ff9b45]">
                        {item.category}
                      </p>

                      <h3 className="mt-1.5 font-display text-xl leading-snug font-bold tracking-[0.02em] text-[#f5f0e6] uppercase">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs text-[#c7c0b4]">
                        {item.issuerLabel} — {item.issuer}
                      </p>

                      {item.recognition && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#d9a441]/30 bg-[#d9a441]/10 px-3 py-2 text-xs font-medium text-[#f7dca0]">
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f4d078]" />
                          <span>{item.recognition}</span>
                        </div>
                      )}
                    </div>

                    {previewSrc && (
                      <div className="border-t border-white/10 pt-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewItem({
                              title: item.title,
                              src: previewSrc,
                              isPdf,
                            })
                          }
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-[#d9a441]/50 bg-[#d9a441]/14 px-3 py-1.5 text-[11px] font-semibold text-[#f7dca0] transition-colors hover:bg-[#d9a441]/25"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Certificate</span>
                        </button>
                      </div>
                    )}
                  </div>
                </TiltPanel>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Preview (used when item.fileUrl is configured in src/data/certifications.ts) */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${previewItem.title} certificate preview`}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close certificate preview"
              className="fixed top-6 right-6 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-[#121318] text-white hover:border-[#d9a441]"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="armor-panel max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl p-4"
            >
              <p className="mb-3 px-2 font-display text-xl font-bold tracking-[0.03em] text-[#f5f0e6] uppercase">
                {previewItem.title}
              </p>
              {previewItem.isPdf ? (
                <iframe
                  title={`${previewItem.title} PDF`}
                  src={previewItem.src}
                  className="h-[68vh] w-full rounded-lg border border-white/10 bg-white"
                />
              ) : (
                <img
                  src={previewItem.src}
                  alt={`${previewItem.title} certificate`}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[72vh] max-w-full rounded-lg object-contain"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
