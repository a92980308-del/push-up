import React, { useState } from 'react';

interface JewelleryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const JewelleryImage: React.FC<JewelleryImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF5F8] via-[#FFFFFF] to-[#EEF8FD] border border-[#102341]/10"
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-2 text-[#102341]/60"
        >
          <path
            d="M18 4L28 13L18 32L8 13L18 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M8 13H28" stroke="currentColor" strokeWidth="1.2" />
          <path d="M13 13L18 32L23 13" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-sm font-medium text-[#102341]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
