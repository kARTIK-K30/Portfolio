import {type CSSProperties, useMemo, useRef, useState} from 'react';

interface ArcReactorProps {
  overdrive: boolean;
  motionEnabled: boolean;
  onToggleOverdrive: () => void;
}

export function ArcReactor({
  overdrive,
  motionEnabled,
  onToggleOverdrive,
}: ArcReactorProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({rx: 0, ry: 0, lx: 50, ly: 50});
  const [pulseId, setPulseId] = useState(0);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 20,
      ry: (px - 0.5) * 20,
      lx: px * 100,
      ly: py * 100,
    });
  };

  const handleLeave = () => {
    setTilt({rx: 0, ry: 0, lx: 50, ly: 50});
  };

  const handleCoreClick = () => {
    setPulseId((n) => n + 1);
    onToggleOverdrive();
  };

  // Precompute radial geometry cleanly
  const coils = useMemo(() => Array.from({length: 10}, (_, i) => i * 36), []);
  const armorPlates = useMemo(() => Array.from({length: 12}, (_, i) => i * 30), []);
  const ticks = useMemo(() => Array.from({length: 72}, (_, i) => i * 5), []);
  const circuitRays = useMemo(() => Array.from({length: 6}, (_, i) => i * 60 + 30), []);
  const avengersFins = useMemo(() => Array.from({length: 6}, (_, i) => i * 60), []);

  const speedVars: CSSProperties = {
    ['--outer-dur' as string]: overdrive ? '6.5s' : '42s',
    ['--mid-dur' as string]: overdrive ? '3.8s' : '26s',
    ['--inner-dur' as string]: overdrive ? '2.5s' : '17s',
    ['--core-dur' as string]: overdrive ? '1.6s' : '9.5s',
    ['--breathe-dur' as string]: overdrive ? '0.95s' : '3.4s',
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={speedVars}
      className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center select-none lg:max-w-[540px]"
    >
      {/* Expanding Repulsor Shockwave Ring on Core Click / Overdrive Toggle */}
      {pulseId > 0 && motionEnabled && (
        <span
          key={pulseId}
          aria-hidden="true"
          className="animate-repulsor-wave pointer-events-none absolute inset-[22%] rounded-full border-2 border-[#ffcb70] shadow-[0_0_32px_rgba(255,140,50,0.85)]"
        />
      )}

      {/* Surrounding subtle Avengers-inspired armored tactical frame */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-7%] h-[114%] w-[114%]"
      >
        <polygon
          points="320,16 584,168 584,472 320,624 56,472 56,168"
          stroke={overdrive ? '#ffbd62' : '#d9a441'}
          strokeWidth="1"
          strokeOpacity={overdrive ? '0.32' : '0.14'}
          strokeDasharray="18 14"
        />
        {/* Four precision HUD targeting corner brackets */}
        <path d="M56 124V56H124" stroke="#c9231b" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M584 124V56H516" stroke="#d9a441" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M56 516V584H124" stroke="#d9a441" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M584 516V584H516" stroke="#c9231b" strokeWidth="2" strokeOpacity="0.65" />
      </svg>

      {/* Ambient volumetric bloom behind the reactor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-14%] rounded-full transition-all duration-500"
        style={{
          background: overdrive
            ? 'radial-gradient(circle, rgba(255, 166, 62, 0.48) 0%, rgba(201, 35, 27, 0.32) 38%, rgba(201, 35, 27, 0.1) 62%, transparent 74%)'
            : 'radial-gradient(circle, rgba(255, 148, 56, 0.25) 0%, rgba(201, 35, 27, 0.14) 40%, rgba(217, 164, 65, 0.04) 60%, transparent 74%)',
          filter: overdrive ? 'blur(28px)' : 'blur(22px)',
          transform: overdrive ? 'scale(1.08)' : 'scale(1)',
        }}
      />

      {/* Interactive 3D perspective housing */}
      <button
        type="button"
        onClick={handleCoreClick}
        aria-pressed={overdrive}
        aria-label={overdrive ? 'Disable reactor overdrive' : 'Enable reactor overdrive'}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${overdrive ? 1.03 : 1})`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="group relative h-full w-full cursor-pointer rounded-full bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f4d078]"
      >
        <svg
          viewBox="0 0 600 600"
          className="h-full w-full overflow-visible drop-shadow-[0_28px_60px_rgba(0,0,0,0.85)]"
        >
          <defs>
            {/* Gunmetal brushed casing */}
            <radialGradient id="casingBody" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#1b1d25" />
              <stop offset="68%" stopColor="#12141a" />
              <stop offset="88%" stopColor="#090a0d" />
              <stop offset="100%" stopColor="#1e2029" />
            </radialGradient>

            {/* Crimson anodized ring */}
            <linearGradient id="crimsonArmor" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f04a3d" />
              <stop offset="32%" stopColor="#b91d16" />
              <stop offset="68%" stopColor="#6f0f0b" />
              <stop offset="100%" stopColor="#d93226" />
            </linearGradient>

            {/* Brushed metallic gold */}
            <linearGradient id="goldBevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff0b8" />
              <stop offset="30%" stopColor="#e2b14d" />
              <stop offset="65%" stopColor="#9c6c1e" />
              <stop offset="100%" stopColor="#f4cf77" />
            </linearGradient>

            {/* Copper-gold coil block */}
            <linearGradient id="coilMetal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#754c14" />
              <stop offset="28%" stopColor="#e5b450" />
              <stop offset="50%" stopColor="#fff1bf" />
              <stop offset="72%" stopColor="#cc9030" />
              <stop offset="100%" stopColor="#5e3a0c" />
            </linearGradient>

            {/* Titanium vane gradient */}
            <linearGradient id="vaneSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4c5160" />
              <stop offset="45%" stopColor="#23262f" />
              <stop offset="100%" stopColor="#0f1116" />
            </linearGradient>

            {/* Core plasma radial gradient */}
            <radialGradient id="plasmaCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="22%" stopColor="#fff5d6" />
              <stop offset="48%" stopColor={overdrive ? '#ff9d2e' : '#ffad4d'} />
              <stop offset="74%" stopColor={overdrive ? '#e63222' : '#c9231b'} />
              <stop offset="100%" stopColor="#450a07" stopOpacity="0" />
            </radialGradient>

            {/* Core crisp inner glow filter */}
            <filter id="reactorGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation={overdrive ? '10' : '6'} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation={overdrive ? '5' : '3'} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Cursor-responsive specular highlight */}
            <radialGradient
              id="dynamicSpec"
              cx={`${tilt.lx}%`}
              cy={`${tilt.ly}%`}
              r="55%"
            >
              <stop offset="0%" stopColor="#fff4d6" stopOpacity={overdrive ? '0.22' : '0.13'} />
              <stop offset="50%" stopColor="#ff9a3d" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer faint HUD orbital track with Avengers radial armor stabilizers */}
          <g className="reactor-spin-outer" style={{transformOrigin: '300px 300px'}}>
            {avengersFins.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M286 6H314L308 22H292L286 6Z"
                  fill={overdrive ? '#ff9d2e' : '#2a2d38'}
                  stroke={overdrive ? '#fff0be' : '#d9a441'}
                  strokeWidth="1"
                  opacity={overdrive ? '0.92' : '0.7'}
                />
              </g>
            ))}
            <circle
              cx="300"
              cy="300"
              r="286"
              fill="none"
              stroke="#d9a441"
              strokeWidth="1"
              strokeOpacity={overdrive ? '0.52' : '0.24'}
              strokeDasharray="90 22 14 22 50 38"
            />
            <circle
              cx="300"
              cy="300"
              r="276"
              fill="none"
              stroke="#c9231b"
              strokeWidth="1.5"
              strokeOpacity={overdrive ? '0.68' : '0.32'}
              strokeDasharray="36 144"
            />
            {/* Directional arrowheads on outer ring */}
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M300 10L305 18H295L300 10Z"
                  fill={overdrive ? '#ff9d2e' : '#f4cf77'}
                  opacity={overdrive ? '0.95' : '0.65'}
                />
              </g>
            ))}
          </g>

          {/* Outer recessed armor baseplate */}
          <circle
            cx="300"
            cy="300"
            r="260"
            fill="url(#casingBody)"
            stroke="url(#goldBevel)"
            strokeWidth="2.5"
          />
          <circle
            cx="300"
            cy="300"
            r="250"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* 12 static outer armor collar plates with crimson bevel channels */}
          <g>
            {armorPlates.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M276 47H324L318 68H282L276 47Z"
                  fill="url(#vaneSteel)"
                  stroke="rgba(244, 208, 120, 0.3)"
                  strokeWidth="1"
                />
                <rect
                  x="291"
                  y="52"
                  width="18"
                  height="5"
                  rx="1"
                  fill={overdrive ? '#ff9a38' : '#b91d16'}
                  opacity={overdrive ? '1' : '0.78'}
                />
                <circle cx="283" cy="60" r="1.7" fill="#d9a441" opacity="0.7" />
                <circle cx="317" cy="60" r="1.7" fill="#d9a441" opacity="0.7" />
              </g>
            ))}
          </g>

          {/* Circuit trace pathways etched into the armor deck */}
          <g opacity={overdrive ? '0.95' : '0.52'}>
            {circuitRays.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M300 84V104L310 114V132"
                  fill="none"
                  stroke={overdrive ? '#ffd27a' : '#d9a441'}
                  strokeWidth={overdrive ? '2' : '1.4'}
                  strokeLinecap="square"
                />
                <circle
                  cx="300"
                  cy="83"
                  r="3"
                  fill={overdrive ? '#fff0be' : '#ff8c32'}
                  filter={overdrive ? 'url(#softGlow)' : undefined}
                />
              </g>
            ))}
          </g>

          {/* Counter-rotating precision tick calibration ring */}
          <g className="reactor-spin-mid" style={{transformOrigin: '300px 300px'}}>
            <circle
              cx="300"
              cy="300"
              r="224"
              fill="none"
              stroke="url(#crimsonArmor)"
              strokeWidth="4"
              strokeOpacity="0.82"
              strokeDasharray="88 29"
            />
            {ticks.map((angle, idx) => {
              const major = idx % 6 === 0;
              return (
                <line
                  key={angle}
                  x1="300"
                  y1={major ? '82' : '86'}
                  x2="300"
                  y2={major ? '96' : '92'}
                  transform={`rotate(${angle} 300 300)`}
                  stroke={major ? '#f4d078' : 'rgba(244, 208, 120, 0.38)'}
                  strokeWidth={major ? '2' : '1'}
                />
              );
            })}
          </g>

          {/* Recessed dark chamber trough holding the 10 induction coils */}
          <circle
            cx="300"
            cy="300"
            r="204"
            fill="#08090d"
            stroke="rgba(217, 164, 65, 0.25)"
            strokeWidth="2"
          />

          {/* Warm internal ring glow behind the coils */}
          <circle
            cx="300"
            cy="300"
            r="168"
            fill="none"
            stroke={overdrive ? '#ff9d2e' : '#ff8c32'}
            strokeWidth={overdrive ? '30' : '22'}
            strokeOpacity={overdrive ? '0.46' : '0.26'}
            filter="url(#reactorGlow)"
          />

          {/* 10 Radial Machined Palladium / Gold Induction Coils */}
          <g className="reactor-spin-inner" style={{transformOrigin: '300px 300px'}}>
            {coils.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                {/* Coil block shadow */}
                <path
                  d="M286 101H314L310 176H290L286 101Z"
                  fill="#101218"
                  stroke="#050608"
                  strokeWidth="2"
                />
                {/* Metallic gold wrap segments */}
                <rect x="287" y="106" width="26" height="8" rx="1.5" fill="url(#coilMetal)" />
                <rect x="288" y="119" width="24" height="8" rx="1.5" fill="url(#coilMetal)" />
                <rect x="289" y="132" width="22" height="8" rx="1.5" fill="url(#coilMetal)" />
                <rect x="290" y="145" width="20" height="8" rx="1.5" fill="url(#coilMetal)" />
                <rect x="291" y="158" width="18" height="7" rx="1.5" fill="url(#coilMetal)" />

                {/* Glowing inner plasma conduit */}
                <rect
                  x="297"
                  y="108"
                  width="6"
                  height="56"
                  rx="2"
                  fill={overdrive ? '#fff7d6' : '#ffae4c'}
                  opacity={overdrive ? '0.96' : '0.68'}
                  filter="url(#softGlow)"
                />
              </g>
            ))}

            {/* Structural bridge ring binding coil bases */}
            <circle
              cx="300"
              cy="300"
              r="140"
              fill="none"
              stroke="url(#goldBevel)"
              strokeWidth="4"
            />
          </g>

          {/* Deep crimson anodized inner armor shroud */}
          <circle
            cx="300"
            cy="300"
            r="134"
            fill="#0d0e13"
            stroke="url(#crimsonArmor)"
            strokeWidth="12"
          />
          <circle
            cx="300"
            cy="300"
            r="128"
            fill="none"
            stroke="rgba(255, 224, 150, 0.25)"
            strokeWidth="1"
          />

          {/* Fast counter-rotating inner turbine shutter ring */}
          <g className="reactor-spin-core" style={{transformOrigin: '300px 300px'}}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M292 184L314 190L308 216L288 210Z"
                  fill="url(#vaneSteel)"
                  stroke={overdrive ? '#ffbd69' : '#d9a441'}
                  strokeWidth="0.9"
                  strokeOpacity={overdrive ? '0.9' : '0.5'}
                />
              </g>
            ))}
            <circle
              cx="300"
              cy="300"
              r="98"
              fill="none"
              stroke={overdrive ? '#ffd27a' : '#d9a441'}
              strokeWidth="2"
              strokeDasharray="24 16"
            />
          </g>

          {/* Glowing core energy containment basin */}
          <g className="reactor-core-breathe" style={{transformOrigin: '300px 300px'}}>
            <circle
              cx="300"
              cy="300"
              r="96"
              fill="url(#plasmaCore)"
              opacity={overdrive ? '1' : '0.88'}
              filter="url(#reactorGlow)"
            />
            <circle
              cx="300"
              cy="300"
              r="72"
              fill="none"
              stroke="#fff4d1"
              strokeWidth={overdrive ? '3' : '2'}
              strokeOpacity={overdrive ? '0.92' : '0.68'}
            />
          </g>

          {/* Signature Stark-inspired triangular armored lens aperture */}
          <g>
            <path
              d="M300 368L235 256H365L300 368Z"
              fill="rgba(16, 12, 12, 0.35)"
              stroke="url(#goldBevel)"
              strokeWidth="7"
              strokeLinejoin="miter"
            />
            <path
              d="M300 356L247 264H353L300 356Z"
              fill="none"
              stroke={overdrive ? '#ffffff' : '#ffe3a3'}
              strokeWidth={overdrive ? '3.5' : '2.2'}
              filter="url(#softGlow)"
            />
            {/* Inner brilliant faceted nucleus */}
            <path
              d="M300 330L272 280H328L300 330Z"
              fill="#fff7e2"
              opacity={overdrive ? '1' : '0.92'}
              filter="url(#reactorGlow)"
            />
            <circle cx="300" cy="298" r={overdrive ? '15' : '11'} fill="#ffffff" />
          </g>

          {/* Overdrive extra plasma arcs */}
          {overdrive && (
            <g className="reactor-spin-outer" style={{transformOrigin: '300px 300px'}}>
              <circle
                cx="300"
                cy="300"
                r="238"
                fill="none"
                stroke="#ffcf70"
                strokeWidth="2.5"
                strokeDasharray="18 32 42 54"
                filter="url(#softGlow)"
              />
              <circle
                cx="300"
                cy="300"
                r="156"
                fill="none"
                stroke="#ff6c38"
                strokeWidth="2"
                strokeDasharray="28 40"
                filter="url(#softGlow)"
              />
            </g>
          )}

          {/* Cursor-following specular light sheen across entire reactor glass */}
          <circle
            cx="300"
            cy="300"
            r="260"
            fill="url(#dynamicSpec)"
            className="pointer-events-none"
          />
        </svg>
      </button>

      {/* Subtle interactive caption below the reactor */}
      <p className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] tracking-[0.14em] text-[#c5b9a2]/80 uppercase">
        {overdrive ? 'Overdrive active · Click to cool' : 'Click core to boost'}
      </p>
    </div>
  );
}
