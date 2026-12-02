import React from 'react';

interface GothicDividerProps {
  className?: string;
}

export const GothicDivider: React.FC<GothicDividerProps> = ({ className = '' }) => (
  <div className={`gothic-divider ${className}`} aria-hidden="true">
    <svg viewBox="0 0 120 22" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,2 68,11 60,20 52,11" />
      <polygon points="38,7 43,11 38,15 33,11" opacity="0.72" />
      <polygon points="82,7 87,11 82,15 77,11" opacity="0.72" />
      <circle cx="18" cy="11" r="1.8" opacity="0.55" />
      <circle cx="102" cy="11" r="1.8" opacity="0.55" />
      <line x1="22" y1="11" x2="31" y2="11" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
      <line x1="89" y1="11" x2="98" y2="11" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
    </svg>
  </div>
);
