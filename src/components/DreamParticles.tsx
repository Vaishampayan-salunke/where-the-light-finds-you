import { useEffect, useRef } from 'react';

interface DreamParticlesProps {
  density?: number;
  paused?: boolean;
  reducedMotion?: boolean;
  warmth?: 'gold' | 'amber' | 'soft';
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  depth: number;
}

export function DreamParticles({
  density = 36,
  paused = false,
  reducedMotion = false,
  warmth = 'gold',
}: DreamParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette =
      warmth === 'amber'
        ? ['248, 221, 164', '217, 164, 65', '255, 240, 200']
        : warmth === 'soft'
          ? ['245, 232, 207', '248, 221, 164', '255, 249, 235']
          : ['248, 221, 164', '238, 200, 118', '255, 246, 218'];

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = width < 500 ? Math.max(18, Math.floor(density * 0.65)) : density;
    const particles: Particle[] = Array.from({ length: count }, () => {
      const depth = 0.4 + Math.random() * 0.9;
      const baseAlpha = (0.18 + Math.random() * 0.48) * (0.6 + depth * 0.35);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (0.9 + Math.random() * 2.4) * depth,
        vx: (Math.random() - 0.5) * 0.22 * depth,
        vy: -(0.08 + Math.random() * 0.24) * depth,
        alpha: baseAlpha,
        baseAlpha,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.9,
        depth,
      };
    });

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        const rgb = palette[idx % palette.length];
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(${rgb}, ${p.baseAlpha * 0.7})`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${p.baseAlpha * 0.22})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    if (reducedMotion || paused) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.015 * p.speed * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.14 * p.depth) * dt;
        p.y += p.vy * dt;

        if (p.y < -20) {
          p.y = height + 16;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 16;
        if (p.x > width + 20) p.x = -16;

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.7);
        const alpha = p.baseAlpha * twinkle;
        const rgb = palette[i % palette.length];

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.34})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [density, paused, reducedMotion, warmth]);

  return (
    <canvas
      ref={canvasRef}
      className="particles-canvas no-print"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
}
