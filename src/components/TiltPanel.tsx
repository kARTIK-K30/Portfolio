import {type ReactNode, useRef, useState} from 'react';

interface TiltPanelProps {
  children: ReactNode;
  className?: string;
  enabled?: boolean;
  maxTilt?: number;
}

export function TiltPanel({
  children,
  className = '',
  enabled = true,
  maxTilt = 4.5,
}: TiltPanelProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    spotX: 50,
    spotY: 50,
    hovering: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      spotX: px * 100,
      spotY: py * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setState((prev) => ({...prev, rx: 0, ry: 0, hovering: false}));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: enabled
          ? `perspective(950px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`
          : undefined,
        transition: state.hovering
          ? 'transform 90ms linear'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`armor-panel armor-panel-interactive light-sweep-host relative rounded-2xl ${className}`}
    >
      {/* Mouse-tracking warm metallic spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
        style={{
          opacity: enabled && state.hovering ? 1 : 0,
          background: `radial-gradient(360px circle at ${state.spotX}% ${state.spotY}%, rgba(244, 208, 120, 0.11), rgba(201, 35, 27, 0.04) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
