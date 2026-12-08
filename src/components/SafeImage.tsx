import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  srcSet,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  sizes,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ aspectRatio: `${width} / ${height}` }}
        className={`flex flex-col items-center justify-center rounded-lg border border-[#C47A2C]/40 bg-[#4A210E]/70 px-4 py-6 text-center text-[#F5D9AC] ${className}`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="mb-2 h-8 w-8 text-[#C47A2C]"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="6"
            width="24"
            height="20"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M8 21L13.5 15.5L17.5 19.5L21 16L24 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display text-xs font-bold uppercase tracking-wide">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
