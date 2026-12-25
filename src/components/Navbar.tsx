import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ALL_SECTIONS, NAV_LINKS, PROFILE} from '../data/profile';
import {KKEmblem} from './KKEmblem';
import {MotionControls} from './MotionControls';

interface NavbarProps {
  activeSection: string;
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function Navbar({activeSection, motionEnabled, onToggleMotion}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#d9a441]/22 bg-[#070709]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#070709]/88 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 md:px-8">
          {/* Zone 1: Custom KK logo + wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2"
          >
            <KKEmblem className="h-9 w-9 shrink-0" />
            <span className="font-display text-xl font-bold tracking-[0.06em] text-[#f4efe4] uppercase xl:text-2xl">
              {PROFILE.name}
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors xl:text-sm ${
                    isActive
                      ? 'text-[#f4d078]'
                      : 'text-[#c9c3b8] hover:text-[#f8f3ea]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#c9231b] via-[#ff8c32] to-[#f4d078]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Motion toggle + Contact button / mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden lg:block">
              <MotionControls
                motionEnabled={motionEnabled}
                onToggleMotion={onToggleMotion}
                compact
              />
            </div>

            <a
              href="#contact"
              className="chamfer-sm hidden border border-[#d9a441]/55 bg-gradient-to-r from-[#b81e17] to-[#8a120d] px-4 py-2 text-[13px] font-semibold text-[#fff5e2] whitespace-nowrap shrink-0 transition-all hover:border-[#f4d078] hover:from-[#d4271e] hover:to-[#a51711] lg:inline-flex xl:text-sm"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#14161d]/80 text-[#f2efe9] transition-colors hover:border-[#d9a441]/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#070709]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-[#d9a441]/18 px-6">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 whitespace-nowrap"
              >
                <KKEmblem className="h-9 w-9" />
                <span className="font-display text-2xl font-bold tracking-[0.06em] text-[#f4efe4] uppercase">
                  {PROFILE.name}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 text-[#f2efe9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 px-6 pt-6 pb-12" aria-label="Mobile navigation">
              {ALL_SECTIONS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] items-center justify-between border-b border-white/8 font-display text-2xl font-bold tracking-[0.05em] uppercase transition-colors ${
                      isActive ? 'text-[#f4d078]' : 'text-[#eae4da]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-xs font-mono text-[#e6392e]">Active</span>}
                  </a>
                );
              })}

              <div className="mt-8">
                <MotionControls
                  motionEnabled={motionEnabled}
                  onToggleMotion={onToggleMotion}
                />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
