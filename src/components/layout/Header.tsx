import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp, usePersona, usePersonaUi } from '../../context/AppContext';
import { LANG_OPTIONS } from '../../i18n/messages';
import { IconClose, IconCrest, IconGlobe, IconMenu, IconMoon, IconSearch, IconSun } from '../shared/Icons';
import { GothicSelect } from '../shared/GothicSelect';

const PREFETCH_ROUTES: Record<string, () => Promise<unknown>> = {
  '/': () => import('../../pages/HomePage'),
  '/profile': () => import('../../pages/ProfilePage'),
  '/goods': () => import('../../pages/GoodsPage'),
  '/music': () => import('../../pages/MusicPage'),
  '/chronicle': () => import('../../pages/ChroniclePage'),
  '/gallery': () => import('../../pages/GalleryPage'),
  '/game': () => import('../../pages/GamePage'),
};

const prefetched = new Set<string>();
function prefetchRoute(path: string): void {
  if (prefetched.has(path)) return;
  const loader = PREFETCH_ROUTES[path];
  if (loader) {
    prefetched.add(path);
    void loader();
  }
}

export const Header: React.FC = () => {
  const { t, lang, setLang, setSearchOpen } = useApp();
  const { persona } = usePersona();
  const { uiPersona, togglePersona } = usePersonaUi();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/profile', label: t.nav.profile },
    { to: '/goods', label: t.nav.goods },
    { to: '/music', label: t.nav.music },
    { to: '/chronicle', label: t.nav.chronicle },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/game', label: t.nav.game },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-shadow duration-300"
      style={{
        backgroundColor: 'var(--uika-glass)',
        borderColor: 'var(--uika-border)',
        boxShadow: scrolled ? 'var(--uika-shadow-lg)' : 'none',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-2 px-3 sm:h-[68px] sm:gap-3 sm:px-6">
        {/* Brand */}
        <Link to="/" className="brand-logo flex min-w-0 shrink items-center gap-2 no-underline sm:shrink-0 sm:gap-2.5" onClick={() => setMobileOpen(false)}>
          <IconCrest size={28} persona={persona} className="brand-emblem shrink-0 sm:h-8 sm:w-8" />
          <div className="min-w-0 leading-tight">
            <div className="uika-font-display truncate text-xs font-bold tracking-[0.12em] sm:text-sm sm:tracking-[0.2em]" style={{ color: 'var(--uika-accent)' }}>
              {persona === 'doloris' ? 'DOLORIS' : 'MISUMI UIKA'}
            </div>
            <div
              className="uika-font-en hidden text-[11px] tracking-[0.18em] uppercase sm:block"
              style={{ color: 'var(--uika-text-muted)' }}
            >
              {persona === 'doloris' ? 'AVE MUJICA · ARCHIVE' : 'STARLIGHT · CHRONICLE'}
            </div>
          </div>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onMouseEnter={() => prefetchRoute(item.to)}
              onFocus={() => prefetchRoute(item.to)}
              className={({ isActive }) =>
                `nav-link-gothic whitespace-nowrap px-3.5 py-2 text-xs font-medium tracking-[0.12em] transition-colors ${isActive ? 'active' : ''}`
              }
              style={({ isActive }) => ({
                color: isActive ? 'var(--uika-accent-strong)' : 'var(--uika-text-soft)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Controls: Search, Language, Sliding Dual-Persona Switch, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="header-search-btn inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2 text-xs transition-colors hover:border-[var(--uika-accent)] sm:h-auto sm:px-2.5 sm:py-1.5"
            style={{
              backgroundColor: 'var(--uika-bg-subtle)',
              borderColor: 'var(--uika-border)',
              color: 'var(--uika-text-soft)',
            }}
            aria-label={t.header.searchBtn}
          >
            <IconSearch size={13} />
            <span className="hidden xl:inline">{t.header.searchBtn}</span>
            <kbd
              className="uika-font-en hidden rounded px-1 py-0.5 text-[10px] sm:inline"
              style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent)' }}
            >
              ⌘K
            </kbd>
          </button>

          {/* Custom Gothic Language Select (Desktop / Tablet; inside mobile drawer on phones) */}
          <div className="hidden sm:block">
            <GothicSelect
              value={lang}
              options={LANG_OPTIONS}
              onChange={(next) => setLang(next)}
              ariaLabel="Language"
              leadingIcon={<IconGlobe size={13} />}
              variant="pill"
              align="right"
            />
          </div>

          {/* Historical Dual-Persona Sliding Pill Switch */}
          <button
            type="button"
            onClick={(e) => togglePersona(e)}
            className="persona-switch"
            title="Switch Persona Theme (Uika ⇄ Doloris)"
            aria-label="Switch Persona Theme"
          >
            <span className="persona-switch-thumb" aria-hidden="true" />
            <span className={`persona-switch-node node-uika ${uiPersona === 'uika' ? 'active' : ''}`}>
              <IconSun size={12} />
              <span className="hidden sm:inline">UIKA</span>
            </span>
            <span className={`persona-switch-node node-doloris ${uiPersona === 'doloris' ? 'active' : ''}`}>
              <IconMoon size={12} />
              <span className="hidden sm:inline">DOLORIS</span>
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="header-menu-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center border lg:hidden"
            style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-accent)' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileOpen && (
        <nav
          className="space-y-3 border-t px-4 py-3.5 lg:hidden"
          style={{ backgroundColor: 'var(--uika-card)', borderColor: 'var(--uika-border)' }}
          aria-label="Mobile Navigation"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-center text-xs font-medium tracking-wider"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                  color: isActive ? 'var(--uika-accent-strong)' : 'var(--uika-text-soft)',
                  border: isActive ? '1px solid var(--uika-accent)' : '1px solid var(--uika-border-subtle)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Compact Language Switcher for Mobile Phones */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 sm:hidden"
            style={{ borderColor: 'var(--uika-border-subtle)' }}
          >
            <span className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
              <IconGlobe size={13} />
              <span>{t.header.languageLabel}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLang(opt.value)}
                  className="cursor-pointer border px-2 py-1 text-[11px] font-medium"
                  style={{
                    backgroundColor: lang === opt.value ? 'var(--uika-accent)' : 'var(--uika-bg-subtle)',
                    borderColor: lang === opt.value ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                    color: lang === opt.value ? '#0b0811' : 'var(--uika-text-soft)',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
