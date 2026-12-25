import type {CertificationBadgeVariant} from '../data/certifications';

interface CertificationBadgeProps {
  variant: CertificationBadgeVariant;
  className?: string;
}

export function CertificationBadge({
  variant,
  className = 'h-16 w-16',
}: CertificationBadgeProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cb-bg-${variant}`} x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262934" />
          <stop offset="100%" stopColor="#0a0b0f" />
        </linearGradient>
        <linearGradient id={`cb-gold-${variant}`} x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0b8" />
          <stop offset="48%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#7f5412" />
        </linearGradient>
        <linearGradient id={`cb-red-${variant}`} x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f05a3e" />
          <stop offset="55%" stopColor="#b81d16" />
          <stop offset="100%" stopColor="#650b07" />
        </linearGradient>
      </defs>

      {variant === 'tata-forage' && (
        <>
          <polygon
            points="44,5 78,24 78,64 44,83 10,64 10,24"
            fill={`url(#cb-bg-${variant})`}
            stroke={`url(#cb-gold-${variant})`}
            strokeWidth="2.4"
          />
          <polygon
            points="44,15 69,29 69,59 44,73 19,59 19,29"
            stroke={`url(#cb-red-${variant})`}
            strokeWidth="1.8"
          />
          <path d="M30 34H58M44 34V60" stroke="#f7dfa0" strokeWidth="3.5" strokeLinecap="square" />
        </>
      )}

      {variant === 'deloitte-forage' && (
        <>
          <circle cx="44" cy="44" r="38" fill={`url(#cb-bg-${variant})`} stroke={`url(#cb-gold-${variant})`} strokeWidth="2.4" />
          <circle cx="44" cy="44" r="29" stroke={`url(#cb-red-${variant})`} strokeWidth="1.8" strokeDasharray="14 7" />
          <path d="M32 30H44C52 30 57 35 57 44C57 53 52 58 44 58H32V30Z" stroke="#f7dfa0" strokeWidth="3" />
          <circle cx="63" cy="57" r="3" fill="#ff9b45" />
        </>
      )}

      {variant === 'skill-nexis' && (
        <>
          <path
            d="M44 6L76 18V46C76 63 62 76 44 82C26 76 12 63 12 46V18L44 6Z"
            fill={`url(#cb-bg-${variant})`}
            stroke={`url(#cb-gold-${variant})`}
            strokeWidth="2.4"
          />
          <rect x="28" y="48" width="7" height="14" fill={`url(#cb-red-${variant})`} />
          <rect x="40.5" y="38" width="7" height="24" fill="#ff9b45" />
          <rect x="53" y="28" width="7" height="34" fill={`url(#cb-gold-${variant})`} />
        </>
      )}

      {variant === 'letsupgrade' && (
        <>
          <circle cx="44" cy="44" r="38" fill={`url(#cb-bg-${variant})`} stroke={`url(#cb-gold-${variant})`} strokeWidth="2.4" />
          <path d="M44 20L50 38L68 44L50 50L44 68L38 50L20 44L38 38L44 20Z" fill={`url(#cb-gold-${variant})`} />
          <circle cx="44" cy="44" r="5" fill="#101116" />
        </>
      )}

      {variant === 'cisco' && (
        <>
          <rect
            x="14"
            y="14"
            width="60"
            height="60"
            rx="12"
            fill={`url(#cb-bg-${variant})`}
            stroke={`url(#cb-gold-${variant})`}
            strokeWidth="2.4"
          />
          {[26, 35, 44, 53, 62].map((x, idx) => {
            const heights = [12, 22, 30, 22, 12];
            const h = heights[idx];
            return (
              <line
                key={x}
                x1={x}
                y1={44 - h / 2}
                x2={x}
                y2={44 + h / 2}
                stroke={idx === 2 ? '#ff9b45' : '#f4d078'}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}
        </>
      )}

      {variant === 'manthan' && (
        <>
          <path
            d="M44 6L76 18V46C76 63 62 76 44 82C26 76 12 63 12 46V18L44 6Z"
            fill={`url(#cb-bg-${variant})`}
            stroke={`url(#cb-gold-${variant})`}
            strokeWidth="2.4"
          />
          <circle cx="44" cy="42" r="19" stroke={`url(#cb-red-${variant})`} strokeWidth="2.2" />
          <path d="M31 50L38 33L44 45L50 31L57 50" stroke="#f7dfa0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {variant === 'hack-vento' && (
        <>
          <circle cx="44" cy="44" r="38" fill={`url(#cb-bg-${variant})`} stroke={`url(#cb-gold-${variant})`} strokeWidth="2.4" />
          <path
            d="M44 15L53 35L74 37L58 51L62 72L44 61L26 72L30 51L14 37L35 35L44 15Z"
            fill="rgba(201,35,27,0.25)"
            stroke={`url(#cb-red-${variant})`}
            strokeWidth="2"
          />
          <circle cx="44" cy="44" r="7" fill="#fff0be" />
        </>
      )}

      {variant === 'internal-hack' && (
        <>
          <rect
            x="16"
            y="16"
            width="56"
            height="56"
            rx="8"
            transform="rotate(45 44 44)"
            fill={`url(#cb-bg-${variant})`}
            stroke={`url(#cb-gold-${variant})`}
            strokeWidth="2.4"
          />
          <path d="M35 36L28 44L35 52M53 36L60 44L53 52M47 33L41 55" stroke="#f7dfa0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}
