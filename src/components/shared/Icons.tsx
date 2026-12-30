import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const base = (size = 16, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
});

export const IconSearch: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <circle cx="11" cy="11" r="7.5" />
    <path d="M20 20l-3.8-3.8" />
  </svg>
);

export const IconMoon: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
  </svg>
);

export const IconSun: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
  </svg>
);

export const IconGlobe: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4" ry="9.5" />
    <path d="M2.8 9h18.4M2.8 15h18.4" />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconExternal: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M14 4h6v6M10 14L20 4M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

export const IconMusic: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M9 18V6l11-2v12" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="17.5" cy="16" r="2.5" />
  </svg>
);

export const IconCards: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <rect x="4" y="4" width="12" height="16" rx="2" />
    <path d="M16 7h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-1" />
  </svg>
);

export const IconBook: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z" />
    <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
  </svg>
);

export const IconSparkle: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

export const IconBag: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M6 8h12l1 12H5L6 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const IconHeart: React.FC<IconProps & { filled?: boolean }> = ({ size, className, filled }) => (
  <svg {...base(size, className)} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20.5l-1.4-1.3C5.6 14.8 3 12.2 3 8.8 3 6.2 5 4.2 7.5 4.2c1.5 0 3 .7 3.9 1.9h1.2c.9-1.2 2.4-1.9 3.9-1.9 2.5 0 4.5 2 4.5 4.6 0 3.4-2.6 6-7.6 10.4L12 20.5z" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowLeft: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
);

export const IconSwap: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M7 8h13l-3-3M17 16H4l3 3" />
  </svg>
);

export const IconVolume: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
  </svg>
);

export const IconStop: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" />
  </svg>
);

export const IconImage: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="M21 15l-4.5-4.5L7 20" />
  </svg>
);

export const IconGamepad: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="4.5" />
    <path d="M7.5 12h3M9 10.5v3" />
    <circle cx="15.5" cy="11" r="0.9" fill="currentColor" />
    <circle cx="17.5" cy="13" r="0.9" fill="currentColor" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const IconLink: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

export const IconUser: React.FC<IconProps> = ({ size, className }) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </svg>
);

export const IconCrest: React.FC<IconProps & { persona?: 'doloris' | 'uika' }> = ({
  size = 28,
  className,
  persona = 'doloris',
}) => {
  if (persona === 'uika') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="29.5" stroke="currentColor" strokeWidth="1.5" fill="var(--uika-surface)" />
        <circle cx="32" cy="32" r="25.6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.85" />
        <circle cx="32" cy="32" r="22.8" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.6" strokeDasharray="1.8 2.6" />
        <polygon points="32,1.6 33.7,4.2 32,6.8 30.3,4.2" fill="currentColor" />
        <polygon points="32,62.4 33.7,59.8 32,57.2 30.3,59.8" fill="currentColor" fillOpacity="0.85" />
        <polygon points="1.6,32 4.2,30.3 6.8,32 4.2,33.7" fill="currentColor" fillOpacity="0.85" />
        <polygon points="62.4,32 59.8,30.3 57.2,32 59.8,33.7" fill="currentColor" fillOpacity="0.85" />
        <circle cx="13.9" cy="13.9" r="1.45" fill="currentColor" />
        <circle cx="50.1" cy="13.9" r="1.45" fill="currentColor" />
        <circle cx="13.9" cy="50.1" r="1.45" fill="currentColor" />
        <circle cx="50.1" cy="50.1" r="1.45" fill="currentColor" />
        <path d="M32 27.5 L21.4 39.5 L42.6 39.5 Z" stroke="currentColor" strokeOpacity="0.46" strokeWidth="0.8" />
        <path d="M17.2 38.4C22.4 44.6 41.6 44.6 46.8 38.4C41.2 42.2 22.8 42.2 17.2 38.4Z" fill="currentColor" fillOpacity="0.82" />
        <polygon points="32,44.4 33.4,46.2 32,48.0 30.6,46.2" fill="currentColor" />
        <path d="M32 15.5L33.4 26.1L43.8 27.5L33.4 28.9L32 39.5L30.6 28.9L20.2 27.5L30.6 26.1L32 15.5Z" fill="currentColor" />
        <path
          d="M32 20.6L33.0 26.5L38.9 27.5L33.0 28.5L32 34.4L31.0 28.5L25.1 27.5L31.0 26.5L32 20.6Z"
          transform="rotate(45 32 27.5)"
          fill="currentColor"
          fillOpacity="0.58"
        />
        <circle cx="32" cy="27.5" r="2.2" fill="var(--uika-surface)" stroke="currentColor" strokeWidth="0.9" />
        <path d="M21.4 36.0L22.2 38.7L24.9 39.5L22.2 40.3L21.4 43.0L20.6 40.3L17.9 39.5L20.6 38.7L21.4 36.0Z" fill="currentColor" />
        <path d="M42.6 36.0L43.4 38.7L46.1 39.5L43.4 40.3L42.6 43.0L41.8 40.3L39.1 39.5L41.8 38.7L42.6 36.0Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="29.5" stroke="currentColor" strokeWidth="1.5" fill="var(--uika-bg)" />
      <circle cx="32" cy="32" r="25.6" stroke="currentColor" strokeOpacity="0.48" strokeWidth="0.85" />
      <circle cx="32" cy="32" r="22.8" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.6" strokeDasharray="1.8 2.6" />
      <polygon points="32,1.6 33.7,4.2 32,6.8 30.3,4.2" fill="currentColor" />
      <polygon points="32,62.4 33.7,59.8 32,57.2 30.3,59.8" fill="currentColor" fillOpacity="0.85" />
      <polygon points="1.6,32 4.2,30.3 6.8,32 4.2,33.7" fill="currentColor" fillOpacity="0.85" />
      <polygon points="62.4,32 59.8,30.3 57.2,32 59.8,33.7" fill="currentColor" fillOpacity="0.85" />
      <circle cx="13.9" cy="13.9" r="1.45" fill="currentColor" />
      <circle cx="50.1" cy="13.9" r="1.45" fill="currentColor" />
      <circle cx="13.9" cy="50.1" r="1.45" fill="currentColor" />
      <circle cx="50.1" cy="50.1" r="1.45" fill="currentColor" />
      <g transform="translate(0.5, 0.5)">
        <path
          d="M33.2 18.2C25.6 19.0 19.8 25.5 20.5 33.2C21.2 40.6 27.5 46.1 34.9 45.7C38.5 45.5 41.7 43.9 43.8 41.4C41.4 42.8 38.6 43.4 35.6 43.1C28.5 42.3 23.4 36.1 24.2 29.1C24.8 24.1 28.2 20.1 33.2 18.2Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <path d="M35.8 19.8L37.0 27.7L44.0 29.0L37.0 30.3L35.8 38.2L34.6 30.3L27.6 29.0L34.6 27.7L35.8 19.8Z" fill="var(--uika-accent-strong)" />
        <path
          d="M35.8 23.8L36.5 28.3L41.0 29.0L36.5 29.7L35.8 34.2L35.1 29.7L30.6 29.0L35.1 28.3L35.8 23.8Z"
          transform="rotate(45 35.8 29.0)"
          fill="currentColor"
          fillOpacity="0.62"
        />
        <path d="M40.8 35.4L41.4 37.3L43.3 37.9L41.4 38.5L40.8 40.4L40.2 38.5L38.3 37.9L40.2 37.3L40.8 35.4Z" fill="var(--uika-accent-strong)" />
      </g>
    </svg>
  );
};
