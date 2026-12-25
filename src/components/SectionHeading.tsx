import {motion} from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  motionEnabled: boolean;
}

export function SectionHeading({
  index,
  title,
  subtitle,
  motionEnabled,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={motionEnabled ? {opacity: 0, y: 18} : false}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.35}}
      transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
      className="mb-12"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm font-medium text-[#d9a441] tabular-nums">
          {index}.
        </span>
        <h2 className="font-display text-4xl font-bold tracking-[0.03em] text-metallic-titanium uppercase sm:text-5xl text-balance">
          {title}
        </h2>
      </div>
      <div className="relative mt-4 h-[1px] w-full max-w-[440px] overflow-hidden bg-white/10">
        <div className="h-full w-24 bg-gradient-to-r from-[#c9231b] via-[#ff8c32] to-[#f4d078]" />
      </div>
      {subtitle && (
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#c9c3b8]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
