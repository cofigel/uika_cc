import React, { useEffect, useRef, useState } from 'react';
import { subscribePersonaVeil, useApp, usePersona, usePersonaUi } from '../../context/AppContext';

function createBokehSprite(isDoloris: boolean): HTMLCanvasElement {
  const size = 64;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return off;
  const half = size / 2;
  const g = octx.createRadialGradient(half, half, 0, half, half, half);
  if (isDoloris) {
    g.addColorStop(0, 'rgba(243, 220, 153, 1)');
    g.addColorStop(0.5, 'rgba(212, 175, 106, 0.35)');
    g.addColorStop(1, 'rgba(212, 175, 106, 0)');
    octx.fillStyle = g;
    octx.fillRect(0, 0, size, size);
  } else {
    // Rich sunlit amber-gold bokeh orb + delicate shimmering halo ring visible on bright ivory
    g.addColorStop(0, 'rgba(255, 245, 212, 0.95)');
    g.addColorStop(0.42, 'rgba(226, 172, 68, 0.52)');
    g.addColorStop(0.74, 'rgba(196, 134, 34, 0.24)');
    g.addColorStop(1, 'rgba(196, 134, 34, 0)');
    octx.fillStyle = g;
    octx.fillRect(0, 0, size, size);

    octx.strokeStyle = 'rgba(204, 146, 42, 0.38)';
    octx.lineWidth = 1.2;
    octx.beginPath();
    octx.arc(half, half, half * 0.68, 0, Math.PI * 2);
    octx.stroke();
  }
  return off;
}

export const AmbientStage: React.FC = () => {
  const { persona } = usePersona();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorAuraRef = useRef<HTMLDivElement | null>(null);
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const captionEnRef = useRef<HTMLSpanElement | null>(null);
  const captionSubRef = useRef<HTMLSpanElement | null>(null);
  const personaRef = useRef(persona);
  personaRef.current = persona;

  // Imperative veil controller — drives 4 transition phases with ZERO React re-renders
  useEffect(() => {
    return subscribePersonaVeil((state) => {
      const el = veilRef.current;
      if (!el) return;
      el.dataset.veilPhase = state.phase;
      el.dataset.veilTarget = state.target;
      el.style.setProperty('--switch-x', state.x);
      el.style.setProperty('--switch-y', state.y);
      if (captionEnRef.current) {
        captionEnRef.current.textContent =
          state.target === 'doloris' ? 'DOLORIS · AVE MUJICA' : 'MISUMI UIKA · SUMIMI';
      }
      if (captionSubRef.current) {
        captionSubRef.current.textContent =
          state.target === 'doloris' ? '☾ MASQUERADE OF THE OBLIVIOUS' : '☀ STARGAZER IN DAYLIGHT';
      }
    });
  }, []);

  // GPU-composited scroll progress bar (zero React re-renders, zero layout thrash)
  useEffect(() => {
    const bar = scrollBarRef.current;
    if (!bar) return;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      bar.style.transform = `scale3d(${ratio}, 1, 1)`;
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // On-demand GPU-composited cursor lantern glow (sleeps automatically when mouse is idle)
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

    const tick = () => {
      rafId = 0;
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.14;
      curY += dy * 0.14;
      aura.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        curX = targetX;
        curY = targetY;
        aura.style.opacity = '1';
      }
      ensureLoop();
    };

    const onLeave = () => {
      active = false;
      aura.style.opacity = '0';
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Moonlight stardust & cached bokeh light-orb canvas (pauses when tab hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dolorisBokeh = createBokehSprite(true);
    const uikaBokeh = createBokehSprite(false);

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(54, Math.max(28, Math.floor(width / 28)));
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i < 10 ? Math.random() * 28 + 18 : Math.random() * 1.9 + 0.75,
      vx: (Math.random() - 0.5) * (i < 10 ? 0.16 : 0.22),
      vy: -(Math.random() * (i < 10 ? 0.16 : 0.28) + 0.08),
      alpha: i < 10 ? Math.random() * 0.1 + 0.06 : Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
      diamond: i >= 10 && Math.random() > 0.52,
      bokeh: i < 10,
    }));

    const draw = () => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isDoloris = personaRef.current === 'doloris';
      const bokehSprite = isDoloris ? dolorisBokeh : uikaBokeh;
      let boost = window.__particleTransitionBoost || 0;
      if (boost > 0.01) {
        boost *= 0.965;
        window.__particleTransitionBoost = boost;
      } else {
        boost = 0;
      }

      const baseFill = isDoloris ? 'rgb(232, 198, 128)' : 'rgb(196, 134, 30)';
      const glintStroke = isDoloris ? 'rgb(255, 244, 214)' : 'rgb(218, 154, 42)';

      for (const p of particles) {
        p.phase += (p.bokeh ? 0.01 : 0.018) + boost * 0.03;
        // Gentle horizontal breeze sway makes Daylight sunlit motes & petals dance gracefully
        p.x += p.vx + (isDoloris ? 0 : Math.sin(p.phase * 0.7) * 0.18);
        p.y += p.vy * (1 + boost * 7.5);

        if (p.y < -p.r - 12) {
          p.y = height + p.r + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -p.r - 12) p.x = width + p.r + 12;
        if (p.x > width + p.r + 12) p.x = -p.r - 12;

        const twinkle = 0.5 + 0.5 * Math.sin(p.phase);
        const a = Math.min(0.96, p.alpha * twinkle * (1 + boost * 0.65));

        if (p.bokeh) {
          ctx.globalAlpha = isDoloris ? a : Math.min(0.52, a * 2.4);
          ctx.drawImage(bokehSprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
          continue;
        }

        ctx.globalAlpha = isDoloris ? a : Math.min(0.92, a * 1.25);
        ctx.fillStyle = baseFill;

        if (p.diamond) {
          const s = p.r * (isDoloris ? 2.25 : 2.65);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s * 0.45, p.y - s * 0.12);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x + s * 0.45, p.y + s * 0.12);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s * 0.45, p.y + s * 0.12);
          ctx.lineTo(p.x - s, p.y);
          ctx.lineTo(p.x - s * 0.45, p.y - s * 0.12);
          ctx.closePath();
          ctx.fill();

          if (twinkle > (isDoloris ? 0.86 : 0.72)) {
            ctx.globalAlpha = Math.min(0.85, a * (isDoloris ? 0.58 : 0.72));
            ctx.strokeStyle = glintStroke;
            ctx.lineWidth = isDoloris ? 0.7 : 0.9;
            const flare = s * 1.8;
            ctx.beginPath();
            ctx.moveTo(p.x - flare, p.y);
            ctx.lineTo(p.x + flare, p.y);
            ctx.moveTo(p.x, p.y - flare);
            ctx.lineTo(p.x, p.y + flare);
            ctx.stroke();
          }
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, isDoloris ? p.r : p.r * 1.22, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(draw);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      {/* Top Reading Scroll Progress Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={scrollBarRef} className="scroll-progress-bar" />
      </div>

      <div className="ambient-backdrop night-layer" aria-hidden="true" />
      <div className="ambient-backdrop day-layer" aria-hidden="true" />
      <div className="ambient-beams" aria-hidden="true">
        <div className="ambient-beam beam-left" />
        <div className="ambient-beam beam-right" />
      </div>
      <div ref={cursorAuraRef} className="cursor-light-aura" aria-hidden="true" />
      <canvas ref={canvasRef} id="moonlight-canvas" aria-hidden="true" />

      {/* 4-Layer Pure-GPU Optical Silk Veil, Aura Bloom, Click-Origin Light Ring & Celestial Astrolabe */}
      <div
        ref={veilRef}
        id="persona-transition-veil"
        className="persona-transition-veil"
        data-veil-phase="idle"
        data-veil-target={persona}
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
            <span ref={captionEnRef} className="veil-caption-en">
              {persona === 'doloris' ? 'DOLORIS · AVE MUJICA' : 'MISUMI UIKA · SUMIMI'}
            </span>
            <span ref={captionSubRef} className="veil-caption-sub">
              {persona === 'doloris' ? '☾ MASQUERADE OF THE OBLIVIOUS' : '☀ STARGAZER IN DAYLIGHT'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export const FloatingControls: React.FC = () => {
  const { t } = useApp();
  const { uiPersona, togglePersona } = usePersonaUi();
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tooltipText = uiPersona === 'doloris' ? t.ambient.switchToUika : t.ambient.switchToDoloris;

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
