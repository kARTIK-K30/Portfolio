import {motion, useScroll, useSpring} from 'framer-motion';
import {ALL_SECTIONS} from '../data/profile';

interface ScrollProgressBarProps {
  activeSection?: string;
  overdrive?: boolean;
}

export function ScrollProgressBar({
  activeSection = 'home',
  overdrive = false,
}: ScrollProgressBarProps) {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{scaleX}}
        className={`fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#c9231b] via-[#ff8c32] to-[#f4d078] ${
          overdrive ? 'shadow-[0_0_16px_rgba(255,140,50,0.9)]' : ''
        }`}
      />

      {/* Sleek vertical tactical sector indicator on extra-wide desktop screens */}
      <nav
        aria-label="Section quick jump"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:flex"
      >
        {ALL_SECTIONS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              title={sec.label}
              className="group flex h-5 w-5 items-center justify-center"
            >
              <span
                className={`block transition-all duration-200 ${
                  active
                    ? 'h-3 w-3 rotate-45 border border-[#fff0be] bg-[#ff8c32] shadow-[0_0_10px_rgba(255,140,50,0.85)]'
                    : 'h-2 w-2 rotate-45 border border-[#d9a441]/45 bg-[#12141a] group-hover:border-[#f4d078] group-hover:bg-[#d9a441]/40'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
