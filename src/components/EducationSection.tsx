import {motion, useScroll, useTransform} from 'framer-motion';
import {GraduationCap, School} from 'lucide-react';
import {useRef} from 'react';
import {EDUCATION} from '../data/education';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

interface EducationSectionProps {
  motionEnabled: boolean;
}

export function EducationSection({motionEnabled}: EducationSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="02"
          title="Education"
          subtitle="Academic progression from secondary schooling to undergraduate Computer Science and Data Science specialization."
          motionEnabled={motionEnabled}
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl pl-10 md:pl-14">
          {/* Base dormant vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-[2px] bg-white/10 md:left-5"
          />

          {/* Scroll-animated glowing crimson-gold beam line */}
          <motion.div
            aria-hidden="true"
            style={{scaleY: motionEnabled ? lineScaleY : 1}}
            className="absolute top-2 bottom-2 left-3.5 w-[2px] origin-top bg-gradient-to-b from-[#f4d078] via-[#ff8c32] to-[#c9231b] shadow-[0_0_12px_rgba(255,140,50,0.5)] md:left-5"
          />

          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={motionEnabled ? {opacity: 0, x: -16} : false}
                whileInView={{opacity: 1, x: 0}}
                viewport={{once: true, amount: 0.35}}
                transition={{
                  duration: 0.5,
                  delay: motionEnabled ? idx * 0.08 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Glowing armor timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[34px] flex h-6 w-6 items-center justify-center rounded-full border border-[#f4d078] bg-[#0a0b0f] shadow-[0_0_18px_rgba(255,140,50,0.45)] md:-left-[44px] md:h-7 md:w-7"
                >
                  <span className="h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-[#fff0be] via-[#ff8c32] to-[#c9231b]" />
                </span>

                <TiltPanel enabled={motionEnabled} className="p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d9a441]/30 bg-[#181a22] text-[#f4d078]">
                        {edu.level === 'undergrad' ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <School className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-[0.02em] text-[#f5f0e6] uppercase md:text-[1.85rem]">
                          {edu.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#e6c473] md:text-base">
                          {edu.institution}
                        </p>
                        <p className="mt-1 text-xs text-[#bdb6aa]">
                          {edu.metaLine}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-row items-baseline gap-4 sm:flex-col sm:items-end sm:gap-1">
                      <span className="font-mono text-sm font-medium text-[#ff9d47] tabular-nums">
                        {edu.period}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#f7dca0] tabular-nums">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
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
