import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B1F5C] bg-linear-to-br from-[#0B1F5C] via-[#173387] to-[#4E5EE0] p-6 text-center text-white ${className}`}
      >
        <Monitor className="h-7 w-7 text-[#C7D2FE]" strokeWidth={1.6} />
        {fallbackTitle && (
          <span className="mt-2.5 text-xs font-medium tracking-wide text-white/90">
            {fallbackTitle}
          </span>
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
