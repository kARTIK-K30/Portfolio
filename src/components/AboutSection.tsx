import {motion} from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import {useState} from 'react';
import {EDUCATION} from '../data/education';
import {EXPERIENCE} from '../data/experience';
import {ARMOR_EMBLEM_SRC, PROFILE, PROFILE_PHOTO_SRC} from '../data/profile';
import {FEATURED_PROJECTS} from '../data/projects';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

interface AboutSectionProps {
  motionEnabled: boolean;
}

export function AboutSection({motionEnabled}: AboutSectionProps) {
  const [imgSrc, setImgSrc] = useState<string>(PROFILE_PHOTO_SRC);
  const [fallbackBroken, setFallbackBroken] = useState(false);

  const latestEdu = EDUCATION[0];
  const latestExp = EXPERIENCE[0];

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="01"
          title="About Me"
          subtitle="Futuristic profile dashboard summarizing my education, internship experience, technical strengths, and hackathon highlights."
          motionEnabled={motionEnabled}
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Armored Portrait Card */}
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 20} : false}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <TiltPanel enabled={motionEnabled} className="h-full p-6 md:p-7">
              <div className="flex h-full flex-col justify-between">
                <div className="relative overflow-hidden rounded-xl border border-[#d9a441]/30 bg-[#050507] shadow-[inset_0_0_40px_rgba(201,35,27,0.12)]">
                  <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-4 w-4 border-t-2 border-l-2 border-[#f4d078]/85" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-4 w-4 border-t-2 border-r-2 border-[#f4d078]/85" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-4 w-4 border-b-2 border-l-2 border-[#c9231b]/90" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-4 w-4 border-b-2 border-r-2 border-[#c9231b]/90" />

                  <div className="aspect-[4/5] w-full overflow-hidden">
                    {!fallbackBroken ? (
                      <img
                        src={imgSrc}
                        alt="Portrait of Kartik Kumar"
                        referrerPolicy="no-referrer"
                        onError={() => {
                          if (imgSrc !== ARMOR_EMBLEM_SRC) {
                            setImgSrc(ARMOR_EMBLEM_SRC);
                          } else {
                            setFallbackBroken(true);
                          }
                        }}
                        className="h-full w-full object-cover object-top contrast-[1.06]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1f1212] via-[#101218] to-[#1a150b]">
                        <span className="font-display text-6xl font-bold text-metallic-gold">
                          KK
                        </span>
                      </div>
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/65 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <h3 className="font-display text-3xl font-bold tracking-[0.03em] text-[#f4efe4] uppercase">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#f0c76e]">
                    {PROFILE.fullTitle}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-sm text-[#c7c0b4]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#c9231b]" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </TiltPanel>
          </motion.div>

          {/* Right: Professional Intro & Profile Dashboard Snapshot */}
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 20} : false}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="armor-panel rounded-2xl p-7 md:p-8">
              <p className="text-xs font-medium tracking-[0.12em] text-[#d9a441] uppercase">
                Professional Introduction
              </p>
              <div className="mt-4 space-y-4 text-sm leading-[1.78] text-[#e6e1d7] md:text-[15.5px]">
                {PROFILE.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <a
                href="#education"
                className="armor-panel armor-panel-interactive rounded-2xl p-5"
              >
                <div className="flex items-center gap-2.5 text-[#f4d078]">
                  <GraduationCap className="h-4 w-4" />
                  <span className="text-xs font-medium tracking-[0.08em] uppercase">
                    Education
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#f4efe4]">
                  {latestEdu.title} · {latestEdu.period}
                </p>
                <p className="mt-1 text-xs text-[#bfb8ac]">
                  {latestEdu.institution} · CGPA {latestEdu.scoreValue}
                </p>
              </a>

              <a
                href="#experience"
                className="armor-panel armor-panel-interactive rounded-2xl p-5"
              >
                <div className="flex items-center gap-2.5 text-[#ff9b45]">
                  <Briefcase className="h-4 w-4" />
                  <span className="text-xs font-medium tracking-[0.08em] uppercase">
                    Internship
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#f4efe4]">
                  {latestExp.role}
                </p>
                <p className="mt-1 text-xs text-[#bfb8ac]">
                  {latestExp.organization} · {latestExp.duration}
                </p>
              </a>

              <a
                href="#skills"
                className="armor-panel armor-panel-interactive rounded-2xl p-5"
              >
                <div className="flex items-center gap-2.5 text-[#f4d078]">
                  <Code2 className="h-4 w-4" />
                  <span className="text-xs font-medium tracking-[0.08em] uppercase">
                    Technical Stack
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#f4efe4]">
                  Python · SQL · C++ · Power BI · Tableau
                </p>
                <p className="mt-1 text-xs text-[#bfb8ac]">
                  Pandas, NumPy, Scikit-learn, EDA &amp; Predictive Modeling
                </p>
              </a>

              <a
                href="#certifications"
                className="armor-panel armor-panel-interactive rounded-2xl p-5"
              >
                <div className="flex items-center gap-2.5 text-[#ff9b45]">
                  <Award className="h-4 w-4" />
                  <span className="text-xs font-medium tracking-[0.08em] uppercase">
                    Hackathon Highlight
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#f4efe4]">
                  Manthan 1.0 · Finalist
                </p>
                <p className="mt-1 text-xs text-[#bfb8ac]">
                  Among 431 teams at MANIT Bhopal
                </p>
              </a>
            </div>

            <a
              href="#projects"
              className="armor-panel armor-panel-interactive flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <FolderGit2 className="mt-0.5 h-5 w-5 shrink-0 text-[#c9231b]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] text-[#d9a441] uppercase">
                    Featured Projects
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#f4efe4]">
                    {FEATURED_PROJECTS.map((p) => p.title.split(':')[0]).join(' · ')}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-semibold text-[#f4d078]">
                View showcase →
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
