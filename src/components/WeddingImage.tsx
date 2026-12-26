import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface WeddingImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

/**
 * Resilient photography frame obeying the Zero-Broken-Image policy.
 */
export function WeddingImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: WeddingImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#123C32] text-[#D6B879] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-7 h-7 stroke-[1.2] mb-3 opacity-80" aria-hidden="true" />
        {fallbackTitle ? (
          <p className="font-serif text-lg text-[#FFF9F0]">{fallbackTitle}</p>
        ) : (
          <p className="text-xs uppercase tracking-[0.2em] text-[#E5D1A3]/80">{alt}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
