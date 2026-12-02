import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { GothicDivider } from './GothicDivider';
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
    <header className="uika-fade-in mb-10">
      {/* Top Breadcrumb & Right Slot */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link
          to="/"
          className="uika-font-en inline-flex items-center gap-1.5 tracking-[0.14em] uppercase transition-colors hover:underline"
          style={{ color: 'var(--uika-accent)' }}
        >
          <IconArrowLeft size={13} />
          <span>{t.common.backHome}</span>
        </Link>
        {rightSlot}
      </div>

      {/* Centered Historical Exhibition Header */}
      <div className="section-header mb-4">
        <span className="section-roman">{badgeText}</span>
        {enTitle ? (
          <>
            <h1 className="section-title-en">{enTitle}</h1>
            <div className="section-title-jp">{title}</div>
          </>
        ) : (
          <h1
            className="mt-1 text-2xl font-bold tracking-[0.16em] sm:text-3xl"
            style={{ fontFamily: 'var(--uika-font-serif)', color: 'var(--uika-accent-strong)' }}
          >
            {title}
          </h1>
        )}
        {bodyText && (
          <p className="mx-auto mt-3 max-w-3xl text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
            {bodyText}
          </p>
        )}
      </div>

      <GothicDivider className="my-4" />

      {tabs && tabs.length > 0 && onTabChange && (
        <div className="mt-6 flex flex-wrap justify-center gap-2.5" role="tablist">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className="cursor-pointer border px-4 py-2.5 text-xs font-semibold tracking-[0.1em] transition-colors sm:text-xs"
                style={{
                  backgroundColor: isActive ? 'var(--uika-accent)' : 'var(--uika-card)',
                  color: isActive ? '#07050a' : 'var(--uika-text-soft)',
                  borderColor: isActive ? 'var(--uika-accent)' : 'var(--uika-border)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
