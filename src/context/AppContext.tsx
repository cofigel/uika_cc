import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { detectBrowserLang, type Lang, type PersonaMode, type ServerRegion } from '../data/types';
import { UI_MESSAGES, type UiMessages } from '../i18n/messages';

export interface PersonaVeilState {
  phase: 'idle' | 'in' | 'out';
  target: PersonaMode;
  x: string;
  y: string;
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UiMessages;
  persona: PersonaMode;
  uiPersona: PersonaMode;
  veilState: PersonaVeilState;
  setPersona: (mode: PersonaMode, originEvent?: React.MouseEvent | MouseEvent | null) => void;
  togglePersona: (originEvent?: React.MouseEvent | MouseEvent | null) => void;
  server: ServerRegion;
  setServer: (srv: ServerRegion) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  importWishlist: (ids: string[]) => void;
  clearWishlist: () => void;
  collectorName: string;
  setCollectorName: (name: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  playChime: (freqs?: number[]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  lang: 'uika_archive_lang',
  persona: 'uika_archive_persona',
  server: 'uika_archive_server',
  wishlist: 'uika_archive_wishlist',
  collectorName: 'uika_archive_collector_name',
};

function safeReadStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / strict privacy mode errors
  }
}

declare global {
  interface Window {
    __particleTransitionBoost?: number;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = safeReadStorage(STORAGE_KEYS.lang) as Lang | null;
    if (saved && saved in UI_MESSAGES) return saved;
    return detectBrowserLang();
  });

  const [persona, setPersonaState] = useState<PersonaMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.persona);
    return saved === 'uika' ? 'uika' : 'doloris';
  });

  const [uiPersona, setUiPersona] = useState<PersonaMode>(persona);
  const [veilState, setVeilState] = useState<PersonaVeilState>({
    phase: 'idle',
    target: persona,
    x: '50%',
    y: '42%',
  });

  const [server, setServerState] = useState<ServerRegion>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.server) as ServerRegion | null;
    return saved && ['TW', 'JP', 'KR', 'EN'].includes(saved) ? saved : 'TW';
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = safeReadStorage(STORAGE_KEYS.wishlist);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [collectorName, setCollectorNameState] = useState<string>(() => {
    return safeReadStorage(STORAGE_KEYS.collectorName) || '';
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-persona', persona);
    localStorage.setItem(STORAGE_KEYS.persona, persona);
  }, [persona]);

  useEffect(() => {
    document.documentElement.setAttribute('data-switch-ui', uiPersona);
  }, [uiPersona]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.server, server);
  }, [server]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.collectorName, collectorName);
  }, [collectorName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const clearTransitionTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTransitionTimers(), []);

  const setLang = (next: Lang) => setLangState(next);

  const setPersona = (targetMode: PersonaMode, originEvent?: React.MouseEvent | MouseEvent | null) => {
    if (targetMode === uiPersona && veilState.phase === 'idle') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    clearTransitionTimers();
    setUiPersona(targetMode);

    if (prefersReduced) {
      setPersonaState(targetMode);
      return;
    }

    const x =
      originEvent && typeof originEvent.clientX === 'number' && originEvent.clientX > 0
        ? `${originEvent.clientX}px`
        : '50%';
    const y =
      originEvent && typeof originEvent.clientY === 'number' && originEvent.clientY > 0
        ? `${originEvent.clientY}px`
        : '42%';

    // Boost moonlight/starlight canvas particles upward during metamorphosis
    window.__particleTransitionBoost = 1.0;

    // Phase 1 (0ms -> 220ms): Commit idle origin on frame 1, then trigger expanding light-ring & frost on frame 2
    document.body.classList.remove('stage-entering-prep');
    document.body.classList.add('stage-leaving');
    setVeilState({ phase: 'idle', target: targetMode, x, y });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setVeilState({ phase: 'in', target: targetMode, x, y });
      });
    });

    // Phase 2 (220ms): Swap theme & copy invisibly at peak frost opacity, then cascade upward
    const tSwap = window.setTimeout(() => {
      setPersonaState(targetMode);
      document.body.classList.remove('stage-leaving');
      document.body.classList.add('stage-entering-prep');
      void document.body.offsetHeight;
      document.body.classList.remove('stage-entering-prep');

      // Phase 3 (280ms -> 700ms): Part the optical frost lens & expand halo ring outward
      const tOut = window.setTimeout(() => {
        setVeilState((prev) => ({ ...prev, phase: 'out' }));
        const tIdle = window.setTimeout(() => {
          setVeilState((prev) => ({ ...prev, phase: 'idle' }));
        }, 440);
        timersRef.current.push(tIdle);
      }, 60);
      timersRef.current.push(tOut);
    }, 220);

    timersRef.current.push(tSwap);
  };

  const togglePersona = (originEvent?: React.MouseEvent | MouseEvent | null) => {
    const next: PersonaMode = uiPersona === 'doloris' ? 'uika' : 'doloris';
    setPersona(next, originEvent);
  };

  const setServer = (next: ServerRegion) => setServerState(next);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const importWishlist = (ids: string[]) => {
    const clean = Array.from(new Set(ids.filter((x) => typeof x === 'string' && x.trim().length > 0)));
    setWishlist(clean);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const setCollectorName = (name: string) => {
    setCollectorNameState(name.slice(0, 32));
  };

  const playChime = (freqs = [440, 523.25, 659.25]) => {
    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = ctx.currentTime + idx * 0.14;
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch {
      // Audio playback blocked or unavailable
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: UI_MESSAGES[lang],
        persona,
        uiPersona,
        veilState,
        setPersona,
        togglePersona,
        server,
        setServer,
        wishlist,
        toggleWishlist,
        importWishlist,
        clearWishlist,
        collectorName,
        setCollectorName,
        searchOpen,
        setSearchOpen,
        playChime,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
