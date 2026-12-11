import React, { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

/**
 * Zero-Broken-Image wrapper for generated salon illustrations.
 * Displays a warm pastel CSS/SVG fallback if an image ever fails to load.
 */
export const SalonImage: React.FC<SalonImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-square',
  fallbackTitle = "Roxy's Salon",
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#3B1F2B]/10 bg-gradient-to-br from-[#F3D9D2]/60 via-[#FBF7F2] to-[#CFE0D3]/50 p-6 text-center ${aspectClass} ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF7F2] border border-[#C9A66B]/40 text-[#3B1F2B]">
          <Scissors className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-medium text-[#3B1F2B]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
};

/**
 * Clean custom inline SVG illustration of a monthly salon content calendar
 * (complementing the 6 generated raster illustrations).
 */
export const MonthlyCalendarIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 340 240"
    fill="none"
    aria-label="Illustration of a calm monthly salon content calendar"
    className={`w-full max-w-[340px] ${className}`}
  >
    {/* Soft background card */}
    <rect x="20" y="24" width="300" height="198" rx="22" fill="#FFFFFF" stroke="#3B1F2B" strokeOpacity="0.1" strokeWidth="1.5" />
    {/* Top calendar binding bar */}
    <path d="M20 46 C20 33.8, 29.8 24, 42 24 H298 C310.2 24, 320 33.8, 320 46 V64 H20 V46 Z" fill="#F3D9D2" fillOpacity="0.65" />
    {/* Ring hooks */}
    <rect x="86" y="14" width="10" height="22" rx="5" fill="#C9A66B" />
    <rect x="244" y="14" width="10" height="22" rx="5" fill="#C9A66B" />

    {/* Week header bars (abstract, no clutter) */}
    <rect x="44" y="40" width="90" height="8" rx="4" fill="#3B1F2B" fillOpacity="0.2" />

    {/* 4x3 Pastel Calendar Tiles */}
    <rect x="44" y="82" width="54" height="34" rx="8" fill="#FBF7F2" stroke="#3B1F2B" strokeOpacity="0.08" />
    <rect x="110" y="82" width="54" height="34" rx="8" fill="#F3D9D2" fillOpacity="0.55" />
    <rect x="176" y="82" width="54" height="34" rx="8" fill="#CFE0D3" fillOpacity="0.65" />
    <rect x="242" y="82" width="54" height="34" rx="8" fill="#FBF7F2" stroke="#3B1F2B" strokeOpacity="0.08" />

    <rect x="44" y="126" width="54" height="34" rx="8" fill="#CFE0D3" fillOpacity="0.55" />
    <rect x="110" y="126" width="54" height="34" rx="8" fill="#FBF7F2" stroke="#3B1F2B" strokeOpacity="0.08" />
    <rect x="176" y="126" width="54" height="34" rx="8" fill="#C9A66B" fillOpacity="0.3" />
    <rect x="242" y="126" width="54" height="34" rx="8" fill="#F3D9D2" fillOpacity="0.55" />

    <rect x="44" y="170" width="54" height="34" rx="8" fill="#F3D9D2" fillOpacity="0.45" />
    <rect x="110" y="170" width="54" height="34" rx="8" fill="#C9A66B" fillOpacity="0.35" />
    <rect x="176" y="170" width="54" height="34" rx="8" fill="#FBF7F2" stroke="#3B1F2B" strokeOpacity="0.08" />
    <rect x="242" y="170" width="54" height="34" rx="8" fill="#CFE0D3" fillOpacity="0.65" />

    {/* Play icons & checkmarks inside tiles */}
    <path d="M133 93 L143 99 L133 105 Z" fill="#3B1F2B" fillOpacity="0.65" />
    <circle cx="203" cy="99" r="7" fill="#FFFFFF" />
    <path d="M199.5 99 L202 101.5 L206.5 96.5" stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

    <path d="M199 137 L209 143 L199 149 Z" fill="#3B1F2B" fillOpacity="0.65" />
    <circle cx="269" cy="143" r="7" fill="#FFFFFF" />
    <path d="M265.5 143 L268 145.5 L272.5 140.5" stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

    <circle cx="137" cy="187" r="7" fill="#FFFFFF" />
    <path d="M133.5 187 L136 189.5 L140.5 184.5" stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M265 181 L275 187 L265 193 Z" fill="#3B1F2B" fillOpacity="0.65" />
  </svg>
);
