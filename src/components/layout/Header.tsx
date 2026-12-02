import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { Lang } from '../../data/types';
import { IconClose, IconCrest, IconGlobe, IconMenu, IconMoon, IconSearch, IconSun } from '../shared/Icons';
import { GothicSelect } from '../shared/GothicSelect';

const LANG_OPTIONS: { value: Lang; label: string }[] = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
];

export const Header: React.FC = () => {
  const { t, lang, setLang, persona, uiPersona, togglePersona, setSearchOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/chronicle', label: t.nav.chronicle },
    { to: '/music', label: t.nav.music },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/goods', label: t.nav.goods },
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
      <div className="mx-auto flex h-[68px] max-w-[1260px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <Link to="/" className="brand-logo flex shrink-0 items-center gap-2.5 no-underline" onClick={() => setMobileOpen(false)}>
          <IconCrest size={28} className="brand-emblem shrink-0" />
          <div className="leading-tight">
            <div className="uika-font-display text-sm font-bold tracking-[0.2em]" style={{ color: 'var(--uika-accent)' }}>
              {persona === 'doloris' ? 'DOLORIS' : 'MISUMI UIKA'}
            </div>
            <div
              className="uika-font-en hidden text-[9.5px] tracking-[0.26em] uppercase sm:block"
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
              end={item.end}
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
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs transition-colors hover:border-[var(--uika-accent)]"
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

          {/* Custom Gothic Language Select */}
          <GothicSelect
            value={lang}
            options={LANG_OPTIONS}
            onChange={(next) => setLang(next)}
            ariaLabel="Language"
            leadingIcon={<IconGlobe size={13} />}
            variant="pill"
            align="right"
          />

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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border lg:hidden"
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
          className="border-t px-4 py-3 lg:hidden"
          style={{ backgroundColor: 'var(--uika-card)', borderColor: 'var(--uika-border)' }}
          aria-label="Mobile Navigation"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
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
        </nav>
      )}
    </header>
  );
};
