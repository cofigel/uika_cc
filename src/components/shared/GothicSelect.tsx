import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconCheck } from './Icons';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface GothicSelectProps<T extends string = string> {
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel?: string;
  leadingIcon?: React.ReactNode;
  variant?: 'box' | 'pill';
  align?: 'left' | 'right';
  className?: string;
}

interface MenuCoords {
  top: number;
  left?: number;
  right?: number;
  minWidth: number;
}

export function GothicSelect<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  leadingIcon,
  variant = 'box',
  align = 'left',
  className = '',
}: GothicSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLUListElement | null>(null);

  const selected = options.find((o) => o.value === value) || options[0];

  const updateCoords = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const minWidth = Math.max(rect.width, 132);
    if (align === 'right') {
      setCoords({
        top: rect.bottom + 6,
        right: Math.max(8, window.innerWidth - rect.right),
        minWidth,
      });
    } else {
      setCoords({
        top: rect.bottom + 6,
        left: Math.max(8, rect.left),
        minWidth,
      });
    }
  };

  useLayoutEffect(() => {
    if (!open) return;
    updateCoords();
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        rootRef.current &&
        !rootRef.current.contains(target) &&
        (!menuRef.current || !menuRef.current.contains(target))
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onScrollOrResize = () => updateCoords();
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [open, align]);

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`uika-select-trigger inline-flex cursor-pointer items-center justify-between gap-2 border text-xs font-medium transition-colors ${
          variant === 'pill' ? 'rounded-full px-3 py-1.5' : 'px-3 py-1.5'
        } ${open ? 'is-open' : ''}`}
      >
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          {leadingIcon && <span style={{ color: 'var(--uika-accent)' }}>{leadingIcon}</span>}
          <span>{selected?.label}</span>
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="shrink-0 transition-transform duration-250"
          style={{
            color: 'var(--uika-accent)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <ul
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            className="uika-dropdown-menu fixed z-[120] overflow-hidden border py-1"
            style={{
              top: coords.top,
              left: coords.left,
              right: coords.right,
              minWidth: coords.minWidth,
              backgroundColor: 'var(--uika-card)',
              borderColor: 'var(--uika-accent)',
              boxShadow: 'var(--uika-shadow-lg), 0 0 18px var(--uika-gold-glow)',
            }}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`uika-dropdown-option flex w-full cursor-pointer items-center justify-between gap-4 whitespace-nowrap px-3.5 py-2 text-left text-xs transition-colors ${
                      isSelected ? 'is-selected' : ''
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <IconCheck size={12} className="shrink-0" />}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </div>
  );
}
