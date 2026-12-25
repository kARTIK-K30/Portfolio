import {type ReactNode, useRef, useState} from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  enabled?: boolean;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  enabled = true,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({x: 0, y: 0});

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({x: dx * strength, y: dy * strength});
  };

  const handleLeave = () => {
    setOffset({x: 0, y: 0});
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 90ms linear',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
