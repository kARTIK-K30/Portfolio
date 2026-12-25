import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Flame,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {HERO_BACKDROP_SRC, PROFILE} from '../data/profile';
import {ArcReactor} from './ArcReactor';
import {MagneticButton} from './MagneticButton';

interface HeroSectionProps {
  overdrive: boolean;
  onToggleOverdrive: () => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onReplayIntro: () => void;
}

export function HeroSection({
  overdrive,
  onToggleOverdrive,
  motionEnabled,
  onToggleMotion,
  onReplayIntro,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [bgError, setBgError] = useState(false);
  const [heroPulse, setHeroPulse] = useState(0);
  const [resumeAvailable, setResumeAvailable] = useState(false);

  // Show Download Resume button only when the actual PDF file exists in /public
  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumePdfPath, {method: 'HEAD'})
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setResumeAvailable(true);
        }
      })
      .catch(() => {
        // Keep button hidden when unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!motionEnabled) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.subtitleCycle.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [motionEnabled]);

  const triggerOverdrive = () => {
    setHeroPulse((n) => n + 1);
    onToggleOverdrive();
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 lg:pt-28"
    >
      {/* Generated workshop backdrop with dark contrast scrim + hex armor grid */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {!bgError && (
          <img
            src={HERO_BACKDROP_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className={`h-full w-full object-cover object-center transition-all duration-700 ${
              overdrive ? 'opacity-42 scale-[1.04]' : 'opacity-28'
            }`}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070709]/96 via-[#070709]/76 to-[#070709]/56"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/80"
        />
        <div aria-hidden="true" className="hud-grid-bg absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="hex-armor-bg absolute inset-0 opacity-75" />

        {/* Dynamic vertical holographic HUD scanning line */}
        <div
          aria-hidden="true"
          className={`animate-hud-scan absolute right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#f4d078]/50 to-transparent ${
            overdrive ? 'via-[#ff9d2e]/75' : ''
          }`}
        />

        {/* Repulsor energy shockwave pulse */}
        {heroPulse > 0 && motionEnabled && (
          <span
            key={heroPulse}
            aria-hidden="true"
            className="animate-repulsor-wave pointer-events-none absolute top-1/2 right-[24%] h-72 w-72 -translate-y-1/2 rounded-full border border-[#ffb958]/70 bg-radial from-[#ff9838]/12 to-transparent"
          />
        )}
      </div>

      {/* Main split hero container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Typography & Actions */}
        <div className="lg:col-span-6">
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 12} : false}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#d1c9bc]"
          >
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="text-[#d9a441]">
              ·
            </span>
            <span className="text-[#f0c76e]">{PROFILE.availability}</span>
          </motion.div>

          {/* Animated HUD hairline rule */}
          <div className="mt-5 mb-6 flex items-center gap-3">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
              <path d="M12 2L21 20H16.5L12 10.5L7.5 20H3L12 2Z" fill="#d9a441" />
              <rect x="8.5" y="14.5" width="7" height="2" fill="#c9231b" />
            </svg>
            <div className="relative h-[1px] w-full max-w-[340px] overflow-hidden bg-[#d9a441]/30">
              <div className="animate-hud-line h-full w-1/3 bg-gradient-to-r from-transparent via-[#f4d078] to-transparent" />
            </div>
          </div>

          <motion.h1
            initial={motionEnabled ? {opacity: 0, y: 18} : false}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="font-display text-[clamp(3.6rem,7.2vw,6.4rem)] leading-[0.92] font-bold tracking-[0.02em] uppercase text-balance"
          >
            <span className="text-metallic-titanium block">Kartik</span>
            <span className="text-metallic-gold block">Kumar</span>
          </motion.h1>

          <p className="mt-4 font-display text-2xl font-bold tracking-[0.06em] text-[#f2e8d4] uppercase sm:text-3xl">
            {PROFILE.headlineTitle}
          </p>

          {/* Animated cycling subtitle */}
          <div className="mt-2 flex min-h-[2.2rem] items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={PROFILE.subtitleCycle[roleIndex]}
                initial={motionEnabled ? {opacity: 0, y: 12} : false}
                animate={{opacity: 1, y: 0}}
                exit={motionEnabled ? {opacity: 0, y: -12} : undefined}
                transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                className="font-mono text-sm font-medium tracking-[0.08em] text-[#ff9b45] uppercase sm:text-base"
              >
                {PROFILE.subtitleCycle[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={motionEnabled ? {opacity: 0, y: 14} : false}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#d4cfc5]"
          >
            {PROFILE.aboutParagraphs[0]}
          </motion.p>

          {/* Primary action buttons */}
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 16} : false}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton enabled={motionEnabled}>
              <a
                href="#projects"
                className="chamfer-sm inline-flex min-h-[46px] items-center gap-2.5 border border-[#f4d078]/60 bg-gradient-to-r from-[#c9231b] via-[#b01c15] to-[#7e110c] px-6 py-3 text-sm font-semibold text-[#fff7e8] whitespace-nowrap transition-all hover:border-[#fff0be] hover:shadow-[0_0_28px_rgba(201,35,27,0.48)]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            {resumeAvailable && (
              <MagneticButton enabled={motionEnabled} strength={0.18}>
                <a
                  href={PROFILE.resumePdfPath}
                  download="Kartik_Kumar_Resume.pdf"
                  className="chamfer-sm inline-flex min-h-[46px] items-center gap-2 border border-[#f4d078]/55 bg-[#1b150c]/90 px-5 py-3 text-sm font-semibold text-[#ffe8ad] whitespace-nowrap transition-colors hover:border-[#fff0be] hover:bg-[#2a2010]"
                >
                  <Download className="h-4 w-4 text-[#f4d078]" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            )}

            <MagneticButton enabled={motionEnabled} strength={0.18}>
              <a
                href="#contact"
                className="chamfer-sm inline-flex min-h-[46px] items-center gap-2 border border-[#d9a441]/38 bg-[#14161d]/85 px-5 py-3 text-sm font-semibold text-[#f2e8d4] whitespace-nowrap transition-colors hover:border-[#f4d078] hover:bg-[#1e202a]"
              >
                Contact Me
              </a>
            </MagneticButton>

            <MagneticButton enabled={motionEnabled} strength={0.16}>
              <button
                type="button"
                onClick={triggerOverdrive}
                aria-pressed={overdrive}
                className={`chamfer-sm inline-flex min-h-[46px] cursor-pointer items-center gap-2 border px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all ${
                  overdrive
                    ? 'border-[#ffb14a] bg-gradient-to-r from-[#ff8c32]/34 to-[#c9231b]/40 text-[#fff1c9] shadow-[0_0_28px_rgba(255,140,50,0.4)]'
                    : 'border-white/15 bg-white/[0.03] text-[#d9d2c7] hover:border-[#d9a441]/55 hover:text-[#f4d078]'
                }`}
              >
                <Flame className={`h-4 w-4 ${overdrive ? 'text-[#ffbd62]' : 'text-[#d9a441]'}`} />
                <span>{overdrive ? 'Overdrive On' : 'Overdrive'}</span>
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: Centerpiece Animated Arc Reactor */}
        <motion.div
          initial={motionEnabled ? {opacity: 0, scale: 0.92} : false}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <ArcReactor
            overdrive={overdrive}
            motionEnabled={motionEnabled}
            onToggleOverdrive={triggerOverdrive}
          />
        </motion.div>
      </div>

      {/* Bottom strip: Scroll cue + Motion toggle + Replay intro */}
      <div className="relative z-10 mx-auto mt-14 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-white/8 px-6 pt-5 md:px-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#c7c0b4] uppercase transition-colors hover:text-[#f4d078]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#d9a441]" />
          <span>Scroll to explore</span>
        </a>

        <div className="flex items-center gap-5 text-xs font-medium text-[#b9b2a7]">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#f4d078]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay intro</span>
          </button>
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={!motionEnabled}
            className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#f4d078]"
          >
            {motionEnabled ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#f4d078]" />
            )}
            <span>{motionEnabled ? 'Reduce motion' : 'Enable motion'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
