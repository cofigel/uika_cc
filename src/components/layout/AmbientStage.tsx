import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

export const AmbientStage: React.FC = () => {
  const { persona, veilState } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorAuraRef = useRef<HTMLDivElement | null>(null);
  const personaRef = useRef(persona);
  personaRef.current = persona;

  const [scrollPct, setScrollPct] = useState(0);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth GPU-composited cursor lantern glow (desktop pointer-fine devices only)
  useEffect(() => {
    const aura = cursorAuraRef.current;
    if (!aura) return;
    if (
      window.matchMedia &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let curX = targetX;
    let curY = targetY;
    let active = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        aura.style.opacity = '1';
      }
    };

    const onLeave = () => {
      active = false;
      aura.style.opacity = '0';
    };

    const tick = () => {
      curX += (targetX - curX) * 0.11;
      curY += (targetY - curY) * 0.11;
      aura.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Moonlight stardust & soft bokeh light-orb canvas (with upward breeze during persona switch)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(54, Math.max(26, Math.floor(width / 28)));
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i < 7 ? Math.random() * 26 + 18 : Math.random() * 1.7 + 0.55,
      vx: (Math.random() - 0.5) * (i < 7 ? 0.12 : 0.18),
      vy: -(Math.random() * (i < 7 ? 0.14 : 0.25) + 0.06),
      alpha: i < 7 ? Math.random() * 0.08 + 0.04 : Math.random() * 0.52 + 0.16,
      phase: Math.random() * Math.PI * 2,
      diamond: i >= 7 && Math.random() > 0.66,
      bokeh: i < 7,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDoloris = personaRef.current === 'doloris';
      let boost = window.__particleTransitionBoost || 0;
      if (boost > 0.01) {
        boost *= 0.965;
        window.__particleTransitionBoost = boost;
      } else {
        boost = 0;
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy * (1 + boost * 7.5);
        p.phase += (p.bokeh ? 0.008 : 0.015) + boost * 0.03;

        if (p.y < -p.r - 12) {
          p.y = height + p.r + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -p.r - 12) p.x = width + p.r + 12;
        if (p.x > width + p.r + 12) p.x = -p.r - 12;

        const twinkle = 0.52 + 0.48 * Math.sin(p.phase);
        const a = Math.min(0.96, p.alpha * twinkle * (1 + boost * 0.65));

        if (p.bokeh) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          if (isDoloris) {
            g.addColorStop(0, `rgba(243, 220, 153, ${a.toFixed(3)})`);
            g.addColorStop(0.5, `rgba(212, 175, 106, ${(a * 0.35).toFixed(3)})`);
            g.addColorStop(1, 'rgba(212, 175, 106, 0)');
          } else {
            g.addColorStop(0, `rgba(245, 206, 120, ${(a * 1.15).toFixed(3)})`);
            g.addColorStop(0.55, `rgba(181, 127, 42, ${(a * 0.3).toFixed(3)})`);
            g.addColorStop(1, 'rgba(181, 127, 42, 0)');
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        ctx.fillStyle = isDoloris
          ? `rgba(232, 198, 128, ${a.toFixed(3)})`
          : `rgba(185, 132, 46, ${(a * 0.88).toFixed(3)})`;

        if (p.diamond) {
          const s = p.r * 2.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s * 0.58, p.y);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s * 0.58, p.y);
          ctx.closePath();
          ctx.fill();

          // Delicate cross-glint at peak twinkle
          if (twinkle > 0.88) {
            ctx.strokeStyle = isDoloris
              ? `rgba(255, 244, 214, ${(a * 0.55).toFixed(3)})`
              : `rgba(214, 158, 56, ${(a * 0.45).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            const flare = s * 1.65;
            ctx.beginPath();
            ctx.moveTo(p.x - flare, p.y);
            ctx.lineTo(p.x + flare, p.y);
            ctx.moveTo(p.x, p.y - flare);
            ctx.lineTo(p.x, p.y + flare);
            ctx.stroke();
          }
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Top Reading Scroll Progress Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="ambient-backdrop night-layer" aria-hidden="true" />
      <div className="ambient-backdrop day-layer" aria-hidden="true" />
      <div className="ambient-beams" aria-hidden="true">
        <div className="ambient-beam beam-left" />
        <div className="ambient-beam beam-right" />
      </div>
      <div ref={cursorAuraRef} className="cursor-light-aura" aria-hidden="true" />
      <canvas ref={canvasRef} id="moonlight-canvas" aria-hidden="true" />

      {/* 4-Layer Optical Frosted Lens, Aura Bloom, Click-Origin Light Ring & Celestial Astrolabe Veil */}
      <div
        id="persona-transition-veil"
        className="persona-transition-veil"
        data-veil-phase={veilState.phase}
        data-veil-target={veilState.target}
        style={
          {
            '--switch-x': veilState.x,
            '--switch-y': veilState.y,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        <div className="veil-frost-backdrop" />
        <div className="veil-aura-layer" />
        <div className="veil-ripple-wave" />
        <div className="veil-center-stack">
          <div className="veil-astrolabe-wrap">
            <svg className="veil-ring-outer" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="72" strokeWidth="0.75" strokeDasharray="3 5" />
              <circle cx="80" cy="80" r="63" strokeWidth="0.6" strokeOpacity="0.5" />
              <path
                d="M80 3 L83 13 L80 10 L77 13 Z M80 157 L83 147 L80 150 L77 147 Z M3 80 L13 83 L10 80 L13 77 Z M157 80 L147 83 L150 80 L147 77 Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            <svg className="veil-ring-inner" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="47" strokeWidth="0.85" strokeDasharray="8 4 2 4" />
              <polygon points="80,20 93,67 140,80 93,93 80,140 67,93 20,80 67,67" strokeWidth="1.05" />
              <polygon
                points="80,35 88,72 125,80 88,88 80,125 72,88 35,80 72,72"
                strokeWidth="0.65"
                strokeOpacity="0.6"
                transform="rotate(45 80 80)"
              />
              <circle cx="80" cy="80" r="14" strokeWidth="0.8" />
              <circle cx="80" cy="80" r="4" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div className="veil-persona-caption">
            <span className="veil-caption-en">
              {veilState.target === 'doloris' ? 'DOLORIS · AVE MUJICA' : 'MISUMI UIKA · SUMIMI'}
            </span>
            <span className="veil-caption-sub">
              {veilState.target === 'doloris'
                ? '☾ MASQUERADE OF THE OBLIVIOUS'
                : '☀ STARGAZER IN DAYLIGHT'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export const FloatingControls: React.FC = () => {
  const { uiPersona, togglePersona, lang } = useApp();
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tooltipText =
    uiPersona === 'doloris'
      ? lang === 'ja'
        ? '素顔の初華（昼）へ切替'
        : lang === 'en'
        ? 'Switch to Daylight Uika'
        : '切换人格 · 白昼初华'
      : lang === 'ja'
      ? '仮面の歌姫（夜）へ切替'
      : lang === 'en'
      ? 'Switch to Masked Doloris'
      : '切换人格 · 假面 Doloris';

  return (
    <>
      {/* Back to Top Floating Button (removed from Tab order when visually hidden) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`back-to-top-fab ${showTopBtn ? 'visible' : ''}`}
        tabIndex={showTopBtn ? 0 : -1}
        aria-hidden={!showTopBtn}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>

      {/* Floating Circular Astrolabe Persona Switcher + Slide-in Tooltip */}
      <button
        type="button"
        onClick={(e) => togglePersona(e)}
        className="astrolabe-fab"
        title={tooltipText}
        aria-label="Toggle Dual Persona Theme"
      >
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="18" cy="18" r="14" strokeDasharray="3 2" opacity="0.7" />
          <circle cx="18" cy="18" r="8.5" />
          <path d="M18 2v5M18 29v5M2 18h5M29 18h5" />
          <path d="M18 11.5A6.5 6.5 0 0 0 18 24.5a5 5 0 0 1 0-13z" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <div className="fab-tooltip" aria-hidden="true">
        {tooltipText}
      </div>
    </>
  );
};
