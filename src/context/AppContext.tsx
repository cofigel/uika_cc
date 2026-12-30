import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { detectBrowserLang, type Lang, type PersonaMode, type ServerRegion } from '../data/types';
import { UI_MESSAGES, type UiMessages } from '../i18n/messages';

export interface PersonaVeilState {
  phase: 'idle' | 'in' | 'out';
  target: PersonaMode;
  x: string;
  y: string;
}

type VeilListener = (state: PersonaVeilState) => void;

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ViewTransitionLike;
};

const veilListeners = new Set<VeilListener>();
let currentVeilState: PersonaVeilState = {
  phase: 'idle',
  target: 'doloris',
  x: '50%',
  y: '42%',
};

function emitVeilState(next: PersonaVeilState): void {
  currentVeilState = next;
  veilListeners.forEach((listener) => listener(next));
}

export function subscribePersonaVeil(listener: VeilListener): () => void {
  veilListeners.add(listener);
  listener(currentVeilState);
  return () => {
    veilListeners.delete(listener);
  };
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: UiMessages;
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

interface PersonaContextValue {
  persona: PersonaMode;
  setPersona: (mode: PersonaMode, originEvent?: React.MouseEvent | MouseEvent | null) => void;
  togglePersona: (originEvent?: React.MouseEvent | MouseEvent | null) => void;
}

interface PersonaUiContextValue {
  uiPersona: PersonaMode;
  setPersona: (mode: PersonaMode, originEvent?: React.MouseEvent | MouseEvent | null) => void;
  togglePersona: (originEvent?: React.MouseEvent | MouseEvent | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const PersonaContext = createContext<PersonaContextValue | null>(null);
const PersonaUiContext = createContext<PersonaUiContextValue | null>(null);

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
    const saved = safeReadStorage(STORAGE_KEYS.persona);
    return saved === 'uika' ? 'uika' : 'doloris';
  });

  const [uiPersona, setUiPersona] = useState<PersonaMode>(persona);
  const uiPersonaRef = useRef<PersonaMode>(persona);
  uiPersonaRef.current = uiPersona;

  const [server, setServerState] = useState<ServerRegion>(() => {
    const saved = safeReadStorage(STORAGE_KEYS.server) as ServerRegion | null;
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
  const rafsRef = useRef<number[]>([]);
  const activeViewTransitionRef = useRef<ViewTransitionLike | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-persona', persona);
    safeWriteStorage(STORAGE_KEYS.persona, persona);
  }, [persona]);

  useEffect(() => {
    document.documentElement.setAttribute('data-switch-ui', uiPersona);
  }, [uiPersona]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    safeWriteStorage(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.server, server);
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

  const clearTransitionHandles = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafsRef.current = [];
    if (activeViewTransitionRef.current) {
      try {
        activeViewTransitionRef.current.skipTransition?.();
      } catch {
        // Ignore already-finished view transition
      }
      activeViewTransitionRef.current = null;
    }
    document.documentElement.classList.remove('persona-swapping', 'persona-swapping-fallback');
    document.body.classList.remove('stage-leaving', 'stage-entering-prep');
  }, []);

  useEffect(() => () => clearTransitionHandles(), [clearTransitionHandles]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const setPersona = useCallback(
    (targetMode: PersonaMode, originEvent?: React.MouseEvent | MouseEvent | null) => {
      if (targetMode === uiPersonaRef.current && currentVeilState.phase === 'idle') return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearTransitionHandles();
      uiPersonaRef.current = targetMode;

      if (prefersReduced) {
        document.documentElement.classList.add('persona-swapping');
        document.documentElement.setAttribute('data-switch-ui', targetMode);
        document.documentElement.setAttribute('data-persona', targetMode);
        setUiPersona(targetMode);
        setPersonaState(targetMode);
        const r = window.requestAnimationFrame(() => {
          document.documentElement.classList.remove('persona-swapping');
        });
        rafsRef.current.push(r);
        return;
      }

      const cx =
        originEvent && typeof originEvent.clientX === 'number' && originEvent.clientX > 0
          ? originEvent.clientX
          : window.innerWidth * 0.5;
      const cy =
        originEvent && typeof originEvent.clientY === 'number' && originEvent.clientY > 0
          ? originEvent.clientY
          : window.innerHeight * 0.42;

      // Boost moonlight/starlight canvas particles gently upward during metamorphosis
      window.__particleTransitionBoost = 0.85;

      // Primary path: Native GPU View Transition circular reveal from exact click origin.
      // Old theme stays frozen in ::view-transition-old(root) while new theme expands cleanly
      // in ::view-transition-new(root) via GPU clip-path — zero brightness jump, zero flash, 60fps.
      const doc = document as DocumentWithViewTransition;
      if (typeof doc.startViewTransition === 'function') {
        const endRadius = Math.hypot(
          Math.max(cx, window.innerWidth - cx),
          Math.max(cy, window.innerHeight - cy)
        );

        const transition = doc.startViewTransition(() => {
          document.documentElement.classList.add('persona-swapping');
          document.documentElement.setAttribute('data-switch-ui', targetMode);
          document.documentElement.setAttribute('data-persona', targetMode);
          flushSync(() => {
            setUiPersona(targetMode);
            setPersonaState(targetMode);
          });
        });

        activeViewTransitionRef.current = transition;

        transition.ready
          .then(() => {
            if (activeViewTransitionRef.current !== transition) return;
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${cx}px ${cy}px)`,
                  `circle(${endRadius}px at ${cx}px ${cy}px)`,
                ],
              },
              {
                duration: 420,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {
            // Transition skipped or unsupported pseudo-element — state is already applied
          });

        transition.finished
          .finally(() => {
            if (activeViewTransitionRef.current === transition) {
              activeViewTransitionRef.current = null;
            }
            document.documentElement.classList.remove('persona-swapping');
          })
          .catch(() => {});

        return;
      }

      // Fallback for older browsers without View Transitions API:
      // 100%-opaque silk curtain covers the swap instant so ΔL = 0 (mathematically zero flash).
      document.documentElement.setAttribute('data-switch-ui', targetMode);
      setUiPersona(targetMode);
      const x = `${cx}px`;
      const y = `${cy}px`;
      emitVeilState({ phase: 'idle', target: targetMode, x, y });

      const r1 = window.requestAnimationFrame(() => {
        const r2 = window.requestAnimationFrame(() => {
          emitVeilState({ phase: 'in', target: targetMode, x, y });
        });
        rafsRef.current.push(r2);
      });
      rafsRef.current.push(r1);

      const tSwap = window.setTimeout(() => {
        const rSwap = window.requestAnimationFrame(() => {
          document.documentElement.classList.add('persona-swapping-fallback');
          document.documentElement.setAttribute('data-persona', targetMode);
          flushSync(() => {
            setPersonaState(targetMode);
          });

          const rRelease = window.requestAnimationFrame(() => {
            document.documentElement.classList.remove('persona-swapping-fallback');
            emitVeilState({ phase: 'out', target: targetMode, x, y });

            const tIdle = window.setTimeout(() => {
              emitVeilState({ phase: 'idle', target: targetMode, x, y });
            }, 380);
            timersRef.current.push(tIdle);
          });
          rafsRef.current.push(rRelease);
        });
        rafsRef.current.push(rSwap);
      }, 220);

      timersRef.current.push(tSwap);
    },
    [clearTransitionHandles]
  );

  const togglePersona = useCallback(
    (originEvent?: React.MouseEvent | MouseEvent | null) => {
      const next: PersonaMode = uiPersonaRef.current === 'doloris' ? 'uika' : 'doloris';
      setPersona(next, originEvent);
    },
    [setPersona]
  );

  const setServer = useCallback((next: ServerRegion) => setServerState(next), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const importWishlist = useCallback((ids: string[]) => {
    const clean = Array.from(new Set(ids.filter((x) => typeof x === 'string' && x.trim().length > 0)));
    setWishlist(clean);
  }, []);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, []);

  const setCollectorName = useCallback((name: string) => {
    setCollectorNameState(name.slice(0, 32));
  }, []);

  const playChime = useCallback((freqs = [440, 523.25, 659.25]) => {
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
  }, []);

  const appValue = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      t: UI_MESSAGES[lang],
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
    }),
    [
      lang,
      setLang,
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
      playChime,
    ]
  );

  const personaValue = useMemo<PersonaContextValue>(
    () => ({ persona, setPersona, togglePersona }),
    [persona, setPersona, togglePersona]
  );

  const personaUiValue = useMemo<PersonaUiContextValue>(
    () => ({ uiPersona, setPersona, togglePersona }),
    [uiPersona, setPersona, togglePersona]
  );

  return (
    <AppContext.Provider value={appValue}>
      <PersonaContext.Provider value={personaValue}>
        <PersonaUiContext.Provider value={personaUiValue}>{children}</PersonaUiContext.Provider>
      </PersonaContext.Provider>
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function usePersona(): PersonaContextValue {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error('usePersona must be used inside AppProvider');
  return ctx;
}

export function usePersonaUi(): PersonaUiContextValue {
  const ctx = useContext(PersonaUiContext);
  if (!ctx) throw new Error('usePersonaUi must be used inside AppProvider');
  return ctx;
}
