interface KKEmblemProps {
  className?: string;
}

export function KKEmblem({className = 'w-9 h-9'}: KKEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kkArmor" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#242731" />
          <stop offset="100%" stopColor="#0a0b0e" />
        </linearGradient>
        <linearGradient id="kkGold" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fce49c" />
          <stop offset="48%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#855a14" />
        </linearGradient>
      </defs>
      <path
        d="M32 3L57 17.5V46.5L32 61L7 46.5V17.5L32 3Z"
        fill="url(#kkArmor)"
        stroke="url(#kkGold)"
        strokeWidth="2.5"
      />
      <path
        d="M32 8.5L51.5 19.75V44.25L32 55.5L12.5 44.25V19.75L32 8.5Z"
        stroke="#c9231b"
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <path
        d="M21 20.5V43.5M21 32L31 20.5M25.5 27L31.5 43.5M36 20.5V43.5M36 32L46 20.5M40.5 27L46.5 43.5"
        stroke="#f7dfa0"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
