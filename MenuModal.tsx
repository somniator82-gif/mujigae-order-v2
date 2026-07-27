'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function SafeImage({
  src,
  alt,
  fill,
  width,
  height,
  className = '',
  sizes,
  priority = false,
}: SafeImageProps) {
  const [error, setError] = useState(false);

  const fallbackSrc = '/images/placeholder.svg';

  if (error || !src) {
    return (
      <div
        className={`bg-[#F3ECE0] flex flex-col items-center justify-center text-[#5C3D2E] p-4 text-center ${className}`}
        style={fill ? { position: 'absolute', inset: 0 } : { width: width || '100%', height: height || '100%' }}
      >
        <div className="w-10 h-10 rounded-full bg-[#1E3A2B]/10 flex items-center justify-center mb-1 text-[#1E3A2B] font-bold text-xs">
          MUJIGAE
        </div>
        <span className="text-xs font-semibold">{alt || '무지개 메뉴'}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}
