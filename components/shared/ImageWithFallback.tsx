// components/shared/ImageWithFallback.tsx
'use client';

import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string | null | undefined;
  alt: string;
  fallbackTitle?: string;
  hover?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackTitle,
  hover = false,
}: ImageWithFallbackProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="w-full h-full bg-surface-container-high flex items-center justify-center p-6 text-outline font-serif italic text-center">
        {fallbackTitle || alt}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      className={`w-full h-full object-cover ${
        hover ? 'transition-transform duration-700 group-hover:scale-[1.02]' : ''
      }`}
    />
  );
}