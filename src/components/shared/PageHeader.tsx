import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { IconArrowLeft } from './Icons';

export interface SubTab {
  id: string;
  label: string;
}

interface PageHeaderProps {
  code?: string;
  eyebrow?: string;
  roman?: string;
  enTitle?: string;
  title: string;
  desc?: string;
  subtitle?: string;
  tabs?: SubTab[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  rightSlot?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  code,
  eyebrow,
  roman,
  enTitle,
  title,
  desc,
  subtitle,
  tabs,
  activeTab,
  onTabChange,
  rightSlot,
}) => {
  const { t } = useApp();
  const badgeText = roman || code || eyebrow || 'ARCHIVE HALL';
  const bodyText = desc || subtitle || '';

  return (
    <header className="uika-fade-in mb-7 sm:mb-9">
      {/* Top Breadcrumb & Right Slot */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:mb-6 sm:gap-3">
        <Link
          to="/"
          className="uika-font-en inline-flex items-center gap-1.5 tracking-[0.14em] uppercase no-underline transition-colors hover:text-[var(--uika-accent-strong)]"
          style={{ color: 'var(--uika-text-muted)' }}
        >
          <IconArrowLeft size={13} />
          <span>{t.common.backHome}</span>
        </Link>
        {rightSlot}
      </div>

      {/* Serene Centered Exhibition Title Block */}
      <div className="section-header mb-3">
        <span className="section-roman">{badgeText}</span>
        {enTitle ? (
          <>
            <h1 className="section-title-en">{enTitle}</h1>
            <div className="section-title-jp">{title}</div>
          </>
        ) : (
          <h1
            className="mt-1 text-2xl font-semibold tracking-[0.16em] sm:text-3xl"
            style={{ fontFamily: 'var(--uika-font-serif)', color: 'var(--uika-text)' }}
          >
            {title}
          </h1>
        )}
        {bodyText && (
          <p className="page-header-desc mx-auto mt-3 max-w-2xl text-xs leading-[1.9] sm:text-sm" style={{ color: 'var(--uika-text-muted)' }}>
            {bodyText}
          </p>
        )}
      </div>

      {/* Clean Hairline Underline Tab Bar (Single-Row Horizontal Scroll on Mobile) */}
      {tabs && tabs.length > 0 && onTabChange ? (
        <div
          className="page-header-tabs mt-5 flex flex-wrap justify-center gap-x-7 gap-y-2 border-b sm:mt-6 sm:gap-x-10"
          style={{ borderColor: 'var(--uika-border-subtle)' }}
          role="tablist"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className="relative -mb-px cursor-pointer pb-3 text-xs tracking-[0.1em] transition-colors sm:text-[13px]"
                style={{
                  color: isActive ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                  borderBottom: isActive ? '2px solid var(--uika-accent)' : '2px solid transparent',
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 border-b" style={{ borderColor: 'var(--uika-border-subtle)' }} />
      )}
    </header>
  );
};
