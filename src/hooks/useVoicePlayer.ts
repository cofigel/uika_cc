import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveMediaUrl } from '../utils/media';

export interface VoicePlayerState {
  playingId: string | null;
  loadingId: string | null;
  errorId: string | null;
  play: (id: string, url: string) => void;
  stop: () => void;
}

export function useVoicePlayer(): VoicePlayerState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [errorId, setErrorId] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingId(null);
    setLoadingId(null);
  }, []);

  const play = useCallback(
    (id: string, url: string) => {
      if (!url) return;
      if (playingId === id) {
        stop();
        return;
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setErrorId(null);
      setLoadingId(id);

      const primaryUrl = resolveMediaUrl(url);
      let retriedOrigin = false;

      const startAudio = (src: string) => {
        const audio = new Audio(src);
        audioRef.current = audio;

        audio.onplaying = () => {
          setLoadingId(null);
          setPlayingId(id);
        };
        audio.onended = () => {
          setPlayingId(null);
          setLoadingId(null);
        };
        audio.onerror = () => {
          if (!retriedOrigin && src !== url) {
            retriedOrigin = true;
            startAudio(url);
            return;
          }
          setLoadingId(null);
          setPlayingId(null);
          setErrorId(id);
        };
        audio.play().catch(() => {
          if (!retriedOrigin && src !== url) {
            retriedOrigin = true;
            startAudio(url);
            return;
          }
          setLoadingId(null);
          setPlayingId(null);
          setErrorId(id);
        });
      };

      startAudio(primaryUrl);
    },
    [playingId, stop]
  );

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return { playingId, loadingId, errorId, play, stop };
}
