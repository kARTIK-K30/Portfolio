import {useEffect, useRef} from 'react';

interface ParticleCanvasProps {
  enabled: boolean;
  overdrive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'gold' | 'amber' | 'crimson';
  phase: number;
}

export function ParticleCanvas({enabled, overdrive = false}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({x: 0.5, y: 0.35});
  const overdriveRef = useRef(overdrive);

  useEffect(() => {
    overdriveRef.current = overdrive;
  }, [overdrive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX / Math.max(width, 1);
      pointerRef.current.y = e.clientY / Math.max(height, 1);
    };
    window.addEventListener('pointermove', onPointerMove, {passive: true});

    const count = Math.min(48, Math.max(24, Math.floor(width / 32)));
    const particles: Particle[] = Array.from({length: count}, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.12 - Math.random() * 0.28,
      radius: 0.9 + Math.random() * 1.8,
      alpha: 0.16 + Math.random() * 0.36,
      hue: i % 5 === 0 ? 'crimson' : i % 3 === 0 ? 'amber' : 'gold',
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const colorMap: Record<Particle['hue'], string> = {
      gold: '242, 207, 124',
      amber: '255, 148, 56',
      crimson: '220, 56, 44',
    };

    const tick = () => {
      time += 0.016;
      const boost = overdriveRef.current ? 2.15 : 1;
      ctx.clearRect(0, 0, width, height);

      const driftX = (pointerRef.current.x - 0.5) * 0.45;
      const driftY = (pointerRef.current.y - 0.5) * 0.25;

      for (const p of particles) {
        p.x += (p.vx + driftX * 0.4) * boost;
        p.y += (p.vy + driftY * 0.25) * boost;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.65 + 0.35 * Math.sin(time * 2.1 + p.phase);
        const alpha = Math.min(0.85, p.alpha * twinkle * (overdriveRef.current ? 1.35 : 1));
        const rgb = colorMap[p.hue];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();

        if (p.radius > 1.7) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.16})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
