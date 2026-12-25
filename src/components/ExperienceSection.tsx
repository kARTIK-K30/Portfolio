import {motion} from 'framer-motion';
import {Briefcase, CheckCircle2} from 'lucide-react';
import {EXPERIENCE} from '../data/experience';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

interface ExperienceSectionProps {
  motionEnabled: boolean;
}

export function ExperienceSection({motionEnabled}: ExperienceSectionProps) {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="05"
          title="Internship Experience"
          subtitle="Applied analytics experience turning raw datasets into structured insights and interactive business intelligence dashboards."
          motionEnabled={motionEnabled}
        />

        <div className="relative mx-auto max-w-4xl pl-10 md:pl-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-gradient-to-b from-[#f4d078] via-[#ff8c32] to-[#c9231b]/60 shadow-[0_0_12px_rgba(255,140,50,0.4)] md:left-5"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={motionEnabled ? {opacity: 0, x: -16} : false}
                whileInView={{opacity: 1, x: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{
                  duration: 0.5,
                  delay: motionEnabled ? idx * 0.08 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[34px] flex h-6 w-6 items-center justify-center rounded-full border border-[#f4d078] bg-[#0a0b0f] shadow-[0_0_18px_rgba(255,140,50,0.5)] md:-left-[44px] md:h-7 md:w-7"
                >
                  <span className="h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-[#fff0be] via-[#ff8c32] to-[#c9231b]" />
                </span>

                <TiltPanel enabled={motionEnabled} className="p-7 md:p-9">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d9a441]/35 bg-[#1a1c24] text-[#f4d078]">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-3xl font-bold tracking-[0.02em] text-[#f5f0e6] uppercase">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-[#e6c473]">
                          {exp.organization}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-sm font-medium text-[#ff9d47] tabular-nums">
                      Duration: {exp.duration}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#dad4c9] md:text-[15px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9a441]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs font-medium tracking-wide text-[#e6be67]">
                      {exp.technologies.join(' · ')}
                    </p>
                  </div>
                </TiltPanel>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
