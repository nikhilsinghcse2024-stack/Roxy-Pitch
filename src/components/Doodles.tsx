import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export type DoodleKind =
  | 'scissors'
  | 'comb'
  | 'dryer'
  | 'lipstick'
  | 'polish'
  | 'mirror'
  | 'sparkles'
  | 'star'
  | 'heart';

interface DoodleProps {
  kind: DoodleKind;
  className?: string;
  size?: number;
  label?: string;
}

/**
 * Hand-drawn pastel salon & beauty doodles.
 * Easter egg: clicking or tapping any doodle triggers a gentle sparkle burst.
 */
export const InteractiveDoodle: React.FC<DoodleProps> = ({
  kind,
  className = '',
  size = 44,
  label,
}) => {
  const [burstId, setBurstId] = useState(0);
  const [isSparkling, setIsSparkling] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const triggerSparkle = () => {
    setBurstId((prev) => prev + 1);
    setIsSparkling(true);
    window.setTimeout(() => setIsSparkling(false), 700);
  };

  const renderShape = () => {
    switch (kind) {
      case 'scissors':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="14" cy="31" r="4.5" fill="#F3D9D2" />
            <circle cx="29" cy="31" r="4.5" fill="#CFE0D3" />
            <path d="M17 27.5 L29 10" fill="none" />
            <path d="M26 27.5 L14 10" fill="none" />
            <circle cx="21.5" cy="21" r="1.2" fill="#C9A66B" stroke="none" />
          </g>
        );
      case 'comb':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="11" y="13" width="22" height="7" rx="3" fill="#F3D9D2" />
            <path d="M14 20 v10 M18 20 v10 M22 20 v10 M26 20 v10 M30 20 v10" fill="none" />
          </g>
        );
      case 'dryer':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M11 16 C11 12.5, 22 11.5, 29 13.5 L33 14.5 L33 22.5 L29 23.5 C23 24.5, 11 23.5, 11 16 Z"
              fill="#F3D9D2"
            />
            <path d="M18 23.5 L16 33.5 L21 33.5 L23 23.5" fill="#CFE0D3" />
            <path d="M36 16.5 h3 M36 20 h2.5" stroke="#C9A66B" />
          </g>
        );
      case 'lipstick':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="16" y="22" width="12" height="12" rx="2" fill="#C9A66B" fillOpacity="0.45" />
            <rect x="17.5" y="16" width="9" height="6" fill="#FBF7F2" />
            <path d="M18.5 16 L18.5 10.5 Q22 7.5 25.5 11.5 L25.5 16 Z" fill="#E69B94" />
          </g>
        );
      case 'polish':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="18.5" y="9" width="7" height="8" rx="1.2" fill="#C9A66B" fillOpacity="0.55" />
            <path d="M14 20 C14 17.5, 30 17.5, 30 20 L31 32 C31 33.5, 13 33.5, 13 32 Z" fill="#CFE0D3" />
            <path d="M17.5 24 Q22 22.5 26.5 24" fill="none" stroke="#3B1F2B" strokeOpacity="0.45" />
          </g>
        );
      case 'mirror':
        return (
          <g stroke="#3B1F2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="22" cy="17.5" rx="8.5" ry="10" fill="#F3D9D2" />
            <ellipse cx="22" cy="17.5" rx="6" ry="7.4" fill="#FBF7F2" />
            <path d="M19 14.5 L22.5 11.5 M18.5 18 L24 13" stroke="#C9A66B" strokeWidth="1.3" />
            <path d="M22 27.5 L22 35.5" strokeWidth="2.2" />
          </g>
        );
      case 'heart':
        return (
          <path
            d="M22 32 C22 32, 10.5 24.5, 10.5 16.5 C10.5 12.5, 14 10, 17.5 10.5 C19.8 10.8, 21.3 12.5, 22 14 C22.7 12.5, 24.2 10.8, 26.5 10.5 C30 10, 33.5 12.5, 33.5 16.5 C33.5 24.5, 22 32, 22 32 Z"
            fill="#F3D9D2"
            stroke="#3B1F2B"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'star':
        return (
          <path
            d="M22 9 L25.2 16.8 L33.5 17.5 L27.2 22.8 L29.2 31 L22 26.5 L14.8 31 L16.8 22.8 L10.5 17.5 L18.8 16.8 Z"
            fill="#C9A66B"
            fillOpacity="0.42"
            stroke="#3B1F2B"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'sparkles':
      default:
        return (
          <g stroke="#3B1F2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M21 9 Q22 19 32 20 Q22 21 21 31 Q20 21 10 20 Q20 19 21 9 Z"
              fill="#C9A66B"
              fillOpacity="0.4"
            />
            <path
              d="M32 9 Q32.5 12.5 36 13 Q32.5 13.5 32 17 Q31.5 13.5 28 13 Q31.5 12.5 32 9 Z"
              fill="#F3D9D2"
            />
          </g>
        );
    }
  };

  return (
    <button
      type="button"
      onClick={triggerSparkle}
      aria-label={label || `Sparkle ${kind} illustration`}
      title="Tap for a little sparkle"
      className={`group relative inline-flex items-center justify-center rounded-full p-1 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] transition-transform duration-200 hover:scale-110 active:scale-95 ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        {renderShape()}
      </svg>

      {/* Easter egg sparkle burst */}
      <AnimatePresence>
        {isSparkling && !shouldReduceMotion && (
          <motion.span
            key={burstId}
            aria-hidden="true"
            initial={{ opacity: 1, scale: 0.5 }}
            animate={{ opacity: 0, scale: 1.75 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg width={size * 1.5} height={size * 1.5} viewBox="0 0 64 64" fill="none">
              <path d="M32 4 L33.5 12 L32 14 L30.5 12 Z" fill="#C9A66B" />
              <path d="M32 50 L33.5 58 L32 60 L30.5 58 Z" fill="#C9A66B" />
              <path d="M4 32 L12 30.5 L14 32 L12 33.5 Z" fill="#E69B94" />
              <path d="M50 32 L58 30.5 L60 32 L58 33.5 Z" fill="#E69B94" />
              <circle cx="14" cy="14" r="2.2" fill="#C9A66B" />
              <circle cx="50" cy="14" r="2" fill="#CFE0D3" />
              <circle cx="14" cy="50" r="2" fill="#CFE0D3" />
              <circle cx="50" cy="50" r="2.2" fill="#F3D9D2" />
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

/**
 * Hand-drawn wavy underline accent for key editorial headings.
 */
export const DoodleUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 14"
    fill="none"
    aria-hidden="true"
    className={`w-44 h-3.5 ${className}`}
    preserveAspectRatio="none"
  >
    <path
      d="M3 9.5 C46 3.5, 112 3, 217 8.5"
      stroke="#C9A66B"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M26 12 C78 8, 145 7.5, 196 11"
      stroke="#F3D9D2"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);
