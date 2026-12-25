import {AnimatePresence, motion} from 'framer-motion';
import {
  BarChart3,
  Binary,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  Github,
  Layers,
  LineChart,
  Network,
  PieChart,
  ScatterChart,
  Search,
  Sigma,
  SlidersHorizontal,
  Table2,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  SKILL_CATEGORIES,
  SKILL_GROUPS,
  type SkillCategory,
  type SkillIconKey,
} from '../data/skills';
import {SectionHeading} from './SectionHeading';
import {TiltPanel} from './TiltPanel';

function SkillIcon({kind, className = 'h-4 w-4'}: {kind: SkillIconKey; className?: string}) {
  switch (kind) {
    case 'code':
      return <Code2 className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'table':
      return <Table2 className={className} />;
    case 'sigma':
      return <Sigma className={className} />;
    case 'brain':
      return <BrainCircuit className={className} />;
    case 'line':
      return <LineChart className={className} />;
    case 'scatter':
      return <ScatterChart className={className} />;
    case 'bar':
      return <BarChart3 className={className} />;
    case 'pie':
      return <PieChart className={className} />;
    case 'search':
      return <Search className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'sliders':
      return <SlidersHorizontal className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'binary':
      return <Binary className={className} />;
  }
}

interface SkillsSectionProps {
  motionEnabled: boolean;
}

export function SkillsSection({motionEnabled}: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleGroups = useMemo(() => {
    if (selectedCategory === 'All') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((group) => group.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="03"
          title="Technical Skills"
          subtitle="Core languages, data science libraries, BI analytics platforms, developer tools, and machine learning concepts."
          motionEnabled={motionEnabled}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#111218] p-1.5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#b81e17] to-[#87140f] text-[#fff6e5] shadow-[inset_0_1px_0_rgba(255,235,190,0.3)]'
                    : 'text-[#c3bdb2] hover:bg-white/[0.05] hover:text-[#f4d078]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                layout
                initial={motionEnabled ? {opacity: 0, scale: 0.97, y: 12} : false}
                animate={{opacity: 1, scale: 1, y: 0}}
                exit={motionEnabled ? {opacity: 0, scale: 0.97} : undefined}
                transition={{
                  duration: 0.34,
                  delay: motionEnabled ? idx * 0.04 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltPanel enabled={motionEnabled} className="h-full p-6 md:p-7">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d9a441]/35 bg-[#1b1414] text-[#f4d078]">
                          <SkillIcon kind={group.icon} className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-[0.03em] text-[#f5f0e6] uppercase">
                          {group.category}
                        </h3>
                      </div>
                    </div>

                    <ul className="mt-5 grid gap-2.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#0b0c10]/80 px-3.5 py-2.5 text-sm font-medium text-[#e5dfd4] transition-colors hover:border-[#d9a441]/40 hover:text-[#fff2cc]"
                        >
                          <SkillIcon kind={skill.icon} className="h-4 w-4 shrink-0 text-[#ff9b45]" />
                          <span>{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltPanel>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
