import {AnimatePresence, motion} from 'framer-motion';
import {useEffect} from 'react';
import {KKEmblem} from './KKEmblem';

interface SystemBootOverlayProps {
  visible: boolean;
  onFinish: () => void;
}

export function SystemBootOverlay({visible, onFinish}: SystemBootOverlayProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onFinish, 1450);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Opening animation"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.45, ease: [0.16, 1, 0.3, 1]}}}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709]"
        >
          <div className="relative flex h-44 w-44 items-center justify-center">
            <motion.svg
              viewBox="0 0 180 180"
              className="absolute inset-0 h-full w-full"
              initial={{rotate: -45, opacity: 0}}
              animate={{rotate: 90, opacity: 1}}
              transition={{duration: 1.2, ease: [0.16, 1, 0.3, 1]}}
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="90"
                r="80"
                fill="none"
                stroke="#d9a441"
                strokeWidth="1.5"
                strokeDasharray="64 26 18 20"
                strokeOpacity="0.65"
              />
              <circle
                cx="90"
                cy="90"
                r="66"
                fill="none"
                stroke="#c9231b"
                strokeWidth="2"
                strokeDasharray="110 42"
                strokeOpacity="0.8"
              />
            </motion.svg>
            <motion.div
              initial={{scale: 0.72, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            >
              <KKEmblem className="h-16 w-16 drop-shadow-[0_0_24px_rgba(255,140,50,0.45)]" />
            </motion.div>
          </div>

          <motion.div
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.25, duration: 0.45}}
            className="mt-6 text-center"
          >
            <p className="font-display text-2xl font-bold tracking-[0.18em] text-metallic-gold uppercase">
              Kartik Kumar
            </p>
            <div className="mx-auto mt-3 h-[2px] w-44 overflow-hidden bg-white/10">
              <motion.div
                initial={{scaleX: 0}}
                animate={{scaleX: 1}}
                transition={{duration: 1.15, ease: [0.16, 1, 0.3, 1]}}
                className="h-full origin-left bg-gradient-to-r from-[#c9231b] via-[#ff8c32] to-[#f4d078]"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={onFinish}
            className="mt-10 text-xs font-medium text-[#c5bfb5] underline underline-offset-4 transition-colors hover:text-[#f4d078] focus-visible:outline-2"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
