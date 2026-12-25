import {motion} from 'framer-motion';
import {Award, Mic, ShieldAlert, TrendingUp} from 'lucide-react';
import {useState} from 'react';

interface PreviewProps {
  motionEnabled: boolean;
}

export function NewsSentimentPreview({motionEnabled}: PreviewProps) {
  const [tab, setTab] = useState<'trend' | 'sentiment' | 'topics'>('trend');

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#d9a441]/25 bg-[#090a0e] p-4 md:p-5">
      {/* Subtle header clearly marking illustrative preview */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#e6c473]">
          <TrendingUp className="h-3.5 w-3.5 text-[#ff9b45]" />
          <span>Analytics Dashboard</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span className="text-[#9e978b]">Illustrative preview</span>
        </div>

        <div className="flex gap-1 rounded-md border border-white/10 bg-[#12141b] p-0.5">
          {(
            [
              {id: 'trend', label: 'Trend'},
              {id: 'sentiment', label: 'Sentiment'},
              {id: 'topics', label: 'Topics'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                tab === item.id
                  ? 'bg-[#b81e17] text-[#fff6e5]'
                  : 'text-[#b9b2a7] hover:text-[#f4d078]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Body */}
      <div className="mt-4 min-h-[190px]">
        {tab === 'trend' && (
          <div className="space-y-3">
            <svg viewBox="0 0 420 140" className="h-[145px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff9b45" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#c9231b" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="stockStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#c9231b" />
                  <stop offset="50%" stopColor="#ff9b45" />
                  <stop offset="100%" stopColor="#f4d078" />
                </linearGradient>
              </defs>
              {[25, 60, 95, 130].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="4 6"
                />
              ))}
              <motion.path
                d="M0 108 L42 96 L84 102 L126 76 L168 82 L210 54 L252 62 L294 36 L336 44 L378 24 L420 30 L420 140 L0 140 Z"
                fill="url(#stockFill)"
                initial={motionEnabled ? {opacity: 0} : false}
                animate={{opacity: 1}}
                transition={{duration: 0.6}}
              />
              <motion.path
                d="M0 108 L42 96 L84 102 L126 76 L168 82 L210 54 L252 62 L294 36 L336 44 L378 24 L420 30"
                fill="none"
                stroke="url(#stockStroke)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={motionEnabled ? {pathLength: 0} : false}
                animate={{pathLength: 1}}
                transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              />
              <circle cx="294" cy="36" r="4" fill="#fff2cc" />
              <circle cx="378" cy="24" r="4" fill="#ff9b45" />
            </svg>
            <div className="flex items-center justify-between text-[11px] text-[#aba497]">
              <span>Market trend curve paired with headline polarity</span>
              <span className="font-mono text-[#d9a441]">yfinance · Plotly</span>
            </div>
          </div>
        )}

        {tab === 'sentiment' && (
          <div className="grid items-center gap-5 sm:grid-cols-[120px_1fr]">
            <svg viewBox="0 0 120 120" className="mx-auto h-28 w-28" aria-hidden="true">
              <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#f4d078"
                strokeWidth="12"
                strokeDasharray="130 290"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#ff8c32"
                strokeWidth="12"
                strokeDasharray="78 290"
                strokeDashoffset="-134"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="#c9231b"
                strokeWidth="12"
                strokeDasharray="68 290"
                strokeDashoffset="-216"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="space-y-3 text-xs">
              <div>
                <p className="font-semibold text-[#f4d078]">Positive polarity</p>
                <p className="text-[#aba497]">Sample layout representing bullish news flow.</p>
              </div>
              <div>
                <p className="font-semibold text-[#ff9b45]">Neutral coverage</p>
                <p className="text-[#aba497]">Informational or mixed market reporting.</p>
              </div>
              <div>
                <p className="font-semibold text-[#e65347]">Negative polarity</p>
                <p className="text-[#aba497]">Cautionary headlines &amp; risk signals.</p>
              </div>
            </div>
          </div>
        )}

        {tab === 'topics' && (
          <div className="space-y-3 pt-1">
            {[
              {label: 'Earnings & Guidance', w: '82%', color: 'from-[#d9a441] to-[#f4d078]'},
              {label: 'Macro & Policy', w: '66%', color: 'from-[#ff8c32] to-[#f4d078]'},
              {label: 'Tech & AI Sector', w: '74%', color: 'from-[#c9231b] to-[#ff8c32]'},
            ].map((row) => (
              <div key={row.label} className="space-y-1.5">
                <span className="text-xs font-medium text-[#d8d2c7]">{row.label}</span>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    initial={motionEnabled ? {scaleX: 0} : false}
                    animate={{scaleX: 1}}
                    transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                    style={{width: row.w}}
                    className={`h-full origin-left rounded-full bg-gradient-to-r ${row.color}`}
                  />
                </div>
              </div>
            ))}
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/8 bg-[#12141b] px-3 py-2 text-[11px] text-[#c7c0b4]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#ff9b45]" />
              <span>Includes heuristic-based fake news probability estimation module.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function VirexAiPreview({motionEnabled}: PreviewProps) {
  const waveHeights = [16, 28, 42, 22, 50, 36, 18, 46, 30, 54, 26, 38, 20, 44, 28, 16, 34, 48];

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#d9a441]/25 bg-[#090a0e] p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#e6c473]">
          <Mic className="h-3.5 w-3.5 text-[#ff9b45]" />
          <span>Recruitment Scoring Engine</span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span className="text-[#9e978b]">Illustrative preview</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f4d078]">
          <Award className="h-3.5 w-3.5 text-[#c9231b]" />
          Finalist · 431 teams
        </span>
      </div>

      {/* Actual Scoring Architecture Split (40% Resume / 60% AI Interview) */}
      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[#e6e1d7]">Weighted Evaluation Model</span>
            <span className="font-mono text-[#d9a441] tabular-nums">40% + 60%</span>
          </div>
          <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-white/8">
            <motion.div
              initial={motionEnabled ? {scaleX: 0} : false}
              whileInView={{scaleX: 1}}
              viewport={{once: true}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="h-full w-[40%] origin-left bg-gradient-to-r from-[#b81e17] to-[#e6392e]"
            />
            <motion.div
              initial={motionEnabled ? {scaleX: 0} : false}
              whileInView={{scaleX: 1}}
              viewport={{once: true}}
              transition={{duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              className="h-full w-[60%] origin-left bg-gradient-to-r from-[#ff8c32] to-[#f4d078]"
            />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3 text-[11px]">
            <div className="rounded-lg border border-white/8 bg-[#12141b] p-2.5">
              <p className="font-mono font-semibold text-[#ff938a] tabular-nums">40%</p>
              <p className="mt-0.5 text-[#cfc8bc]">Resume Evaluation Module</p>
            </div>
            <div className="rounded-lg border border-white/8 bg-[#12141b] p-2.5">
              <p className="font-mono font-semibold text-[#f4d078] tabular-nums">60%</p>
              <p className="mt-0.5 text-[#cfc8bc]">AI Voice Interview Performance</p>
            </div>
          </div>
        </div>

        {/* Animated Voice Interview Waveform */}
        <div className="rounded-lg border border-white/8 bg-[#101218] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[#aba497]">
            <span>Voice Interview Waveform</span>
            <span className="font-mono text-[#ff9b45]">LangChain · ElevenLabs</span>
          </div>
          <div className="mt-3 flex h-14 items-center justify-between gap-1 px-1" aria-hidden="true">
            {waveHeights.map((h, i) => (
              <motion.span
                key={i}
                style={{height: `${h}px`}}
                animate={
                  motionEnabled
                    ? {
                        scaleY: [0.45, 1, 0.55, 0.9, 0.45],
                      }
                    : undefined
                }
                transition={
                  motionEnabled
                    ? {
                        duration: 1.5 + (i % 4) * 0.22,
                        repeat: Infinity,
                        delay: i * 0.06,
                        ease: 'easeInOut',
                      }
                    : undefined
                }
                className="w-1.5 origin-center rounded-full bg-gradient-to-t from-[#c9231b] via-[#ff8c32] to-[#f4d078]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
