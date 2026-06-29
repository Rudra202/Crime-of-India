'use client';

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const isDark = () => document.documentElement.classList.contains('dark');

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      for (let i = 0; i < 3; i++) {
        const x = w * 0.5 + Math.sin(time + i * 2.1) * w * 0.35;
        const y = h * 0.5 + Math.cos(time * 0.7 + i * 1.8) * h * 0.3;
        const radius = w * 0.25 + Math.sin(time * 0.5 + i) * w * 0.08;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        if (isDark()) {
          gradient.addColorStop(0, `rgba(249, 115, 22, ${0.08 + Math.sin(time * 0.5 + i) * 0.03})`);
          gradient.addColorStop(0.5, `rgba(249, 115, 22, ${0.03 + Math.sin(time * 0.3 + i) * 0.02})`);
          gradient.addColorStop(1, 'rgba(249, 115, 22, 0)');
        } else {
          gradient.addColorStop(0, `rgba(217, 95, 2, ${0.06 + Math.sin(time * 0.5 + i) * 0.02})`);
          gradient.addColorStop(0.5, `rgba(217, 95, 2, ${0.02 + Math.sin(time * 0.3 + i) * 0.015})`);
          gradient.addColorStop(1, 'rgba(217, 95, 2, 0)');
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const observer = new MutationObserver(() => {
      // Theme changed - no need to restart, colors read per frame
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
}
