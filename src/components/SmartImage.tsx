import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 text-center p-4 bg-gradient-to-br from-brand-cream via-[#FFE8E1] to-[#FFF2BD] text-light-secondary ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-light-primary/70" />
        <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`blur-up-wrap overflow-hidden relative ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`blur-up-img ${loaded ? 'is-loaded' : ''} ${className}`}
      />
    </div>
  );
};
