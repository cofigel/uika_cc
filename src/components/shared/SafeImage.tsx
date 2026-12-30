import React, { useEffect, useState } from 'react';
import { resolveMediaUrl } from '../../utils/media';
import { IconCrest } from './Icons';

interface SafeImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
  fallbackSrc?: string;
}

/**
 * Resilient image component:
 * 1. Resolves through self-hosted mirror when VITE_MEDIA_MODE=mirror.
 * 2. Falls back smoothly: mirror -> origin -> fallbackSrc -> subtle gothic crest placeholder.
 * 3. Defaults to lazy loading, async decoding, and no-referrer to avoid hotlink blocks.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src = '',
  fallbackSrc,
  alt = '',
  className = '',
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  onError,
  ...rest
}) => {
  const resolved = resolveMediaUrl(src);
  const [activeSrc, setActiveSrc] = useState<string>(resolved);
  const [stage, setStage] = useState<'primary' | 'origin' | 'fallback' | 'failed'>('primary');

  useEffect(() => {
    setActiveSrc(resolveMediaUrl(src));
    setStage('primary');
  }, [src]);

  if (stage === 'failed' || !activeSrc) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ backgroundColor: 'var(--uika-bg-subtle)', color: 'var(--uika-accent-dim)' }}
        role="img"
        aria-label={alt || 'Image unavailable'}
      >
        <IconCrest size={28} />
      </div>
    );
  }

  return (
    <img
      {...rest}
      src={activeSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      referrerPolicy={referrerPolicy}
      onError={(e) => {
        if (stage === 'primary' && activeSrc !== src) {
          setStage('origin');
          setActiveSrc(src);
        } else if ((stage === 'primary' || stage === 'origin') && fallbackSrc && activeSrc !== fallbackSrc) {
          setStage('fallback');
          setActiveSrc(fallbackSrc);
        } else {
          setStage('failed');
        }
        onError?.(e);
      }}
    />
  );
};
