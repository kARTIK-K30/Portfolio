import {MotionConfig} from 'framer-motion';
import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AvengersDivider} from './components/AvengersDivider';
import {CertificationsSection} from './components/CertificationsSection';
import {ContactSection} from './components/ContactSection';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ParticleCanvas} from './components/ParticleCanvas';
import {ProjectsSection} from './components/ProjectsSection';
import {ScrollProgressBar} from './components/ScrollProgressBar';
import {SkillsSection} from './components/SkillsSection';
import {SystemBootOverlay} from './components/SystemBootOverlay';
import {ALL_SECTIONS} from './data/profile';

const MOTION_STORAGE_KEY = 'kk_portfolio_motion_pref_v1';

export default function App() {
  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
      if (saved === 'off') return false;
      if (saved === 'on') return true;
    } catch {
      // Ignore storage error
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [overdrive, setOverdrive] = useState(false);
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', !motionEnabled);
  }, [motionEnabled]);

  useEffect(() => {
    document.documentElement.classList.toggle('overdrive-active', overdrive);
  }, [overdrive]);

  useEffect(() => {
    const sections = ALL_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleToggleMotion = () => {
    setMotionEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <div className="relative min-h-screen bg-[#070709] text-[#f2efe9]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[#f4d078] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070709]"
        >
          Skip to main content
        </a>

        <ScrollProgressBar activeSection={activeSection} overdrive={overdrive} />
        <ParticleCanvas enabled={motionEnabled} overdrive={overdrive} />

        <SystemBootOverlay
          visible={showIntro}
          onFinish={() => setShowIntro(false)}
        />

        <Navbar
          activeSection={activeSection}
          motionEnabled={motionEnabled}
          onToggleMotion={handleToggleMotion}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection
            overdrive={overdrive}
            onToggleOverdrive={() => setOverdrive((prev) => !prev)}
            motionEnabled={motionEnabled}
            onToggleMotion={handleToggleMotion}
            onReplayIntro={handleReplayIntro}
          />
          <AvengersDivider overdrive={overdrive} />
          <AboutSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <EducationSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <SkillsSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <ProjectsSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <ExperienceSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <CertificationsSection motionEnabled={motionEnabled} />
          <AvengersDivider overdrive={overdrive} />
          <ContactSection motionEnabled={motionEnabled} />
        </main>

        <Footer motionEnabled={motionEnabled} onToggleMotion={handleToggleMotion} />
      </div>
    </MotionConfig>
  );
}
