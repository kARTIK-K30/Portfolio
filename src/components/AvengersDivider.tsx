interface AvengersDividerProps {
  overdrive?: boolean;
}

export function AvengersDivider({overdrive = false}: AvengersDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex max-w-[1280px] items-center gap-4 px-6 py-2 md:px-10"
    >
      <div className="relative h-[1px] flex-1 overflow-hidden bg-gradient-to-r from-transparent via-[#d9a441]/30 to-[#d9a441]/60">
        <div
          className={`animate-hud-line h-full w-1/3 bg-gradient-to-r from-transparent via-[#f4d078] to-transparent ${
            overdrive ? 'opacity-100' : 'opacity-50'
          }`}
        />
      </div>

      {/* Custom chamfered geometric Stark-Avengers crest */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        className={`h-8 w-8 shrink-0 transition-transform duration-500 ${
          overdrive ? 'scale-110 drop-shadow-[0_0_12px_rgba(255,140,50,0.85)]' : ''
        }`}
      >
        <polygon
          points="22,2 40,12 40,32 22,42 4,32 4,12"
          fill="#101116"
          stroke={overdrive ? '#ffbd62' : '#d9a441'}
          strokeWidth="1.5"
        />
        <circle
          cx="22"
          cy="22"
          r="11.5"
          stroke={overdrive ? '#ff6c38' : '#c9231b'}
          strokeWidth="1.8"
          strokeOpacity="0.9"
        />
        {/* Crisp stylized geometric A-chevron echoing the team crest */}
        <path
          d="M16 30L22 12L28 30M18.2 24.5H26.5"
          stroke="#f6dfa0"
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      <div className="relative h-[1px] flex-1 overflow-hidden bg-gradient-to-l from-transparent via-[#d9a441]/30 to-[#d9a441]/60">
        <div
          className={`animate-hud-line h-full w-1/3 bg-gradient-to-r from-transparent via-[#ff8c32] to-transparent ${
            overdrive ? 'opacity-100' : 'opacity-45'
          }`}
        />
      </div>
    </div>
  );
}
