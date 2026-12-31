import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const STORAGE_KEY = 'uika-mobile-compact';

function readInitialCompact(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export const MobileDensityToggle: React.FC = () => {
  const { t } = useApp();
  const [compact, setCompact] = useState<boolean>(readInitialCompact);

  useEffect(() => {
    document.documentElement.classList.toggle('ux-compact', compact);
  }, [compact]);

  const setMode = (next: boolean) => {
    setCompact(next);
    document.documentElement.classList.toggle('ux-compact', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      // ignore storage quota / private mode
    }
  };

  return (
    <div className="mobile-density-toggle" role="group" aria-label="Card density">
      <button type="button" aria-pressed={!compact} onClick={() => setMode(false)}>
        {t.common.viewDetailed}
      </button>
      <button type="button" aria-pressed={compact} onClick={() => setMode(true)}>
        {t.common.viewCompact}
      </button>
    </div>
  );
};
