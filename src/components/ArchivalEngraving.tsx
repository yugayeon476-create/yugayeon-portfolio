import React from 'react';
import { PortfolioSheet } from '../types/portfolio';

interface ArchivalEngravingProps {
  hint: PortfolioSheet['engravingHint'];
  number: string;
  compact?: boolean;
}

export const ArchivalEngraving: React.FC<ArchivalEngravingProps> = ({
  hint,
  number,
  compact = false,
}) => {
  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#e7d8bc] border border-[#6e5235]/35 ${
        compact ? 'p-3' : 'p-6'
      }`}
    >
      {/* Subtle diagonal hatch corner marks */}
      <span className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-[#594028]/50" />
      <span className="pointer-events-none absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-[#594028]/50" />
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-[#594028]/50" />
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-[#594028]/50" />

      <svg
        viewBox="0 0 240 150"
        className={`w-full max-w-[220px] text-[#3d2d1e]/75 ${
          compact ? 'max-h-[96px]' : 'max-h-[210px]'
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {hint === 'bridge' && (
          <>
            <line x1="12" y1="118" x2="228" y2="118" strokeOpacity="0.85" />
            <line x1="20" y1="126" x2="220" y2="126" strokeOpacity="0.35" strokeDasharray="4 4" />
            {/* Towers */}
            <rect x="64" y="42" width="16" height="76" />
            <path d="M64 42 L72 24 L80 42" />
            <rect x="160" y="42" width="16" height="76" />
            <path d="M160 42 L168 24 L176 42" />
            {/* Walkway & Deck */}
            <line x1="80" y1="56" x2="160" y2="56" />
            <line x1="80" y1="61" x2="160" y2="61" strokeOpacity="0.6" />
            <line x1="18" y1="92" x2="222" y2="92" strokeWidth="1.6" />
            {/* Suspension cables */}
            <path d="M18 92 Q45 86 64 48" strokeOpacity="0.7" />
            <path d="M80 48 Q120 90 160 48" strokeOpacity="0.85" />
            <path d="M176 48 Q195 86 222 92" strokeOpacity="0.7" />
            <line x1="96" y1="68" x2="96" y2="92" strokeOpacity="0.4" />
            <line x1="112" y1="74" x2="112" y2="92" strokeOpacity="0.4" />
            <line x1="128" y1="74" x2="128" y2="92" strokeOpacity="0.4" />
            <line x1="144" y1="68" x2="144" y2="92" strokeOpacity="0.4" />
            <circle cx="120" cy="30" r="10" strokeOpacity="0.28" strokeDasharray="2 3" />
          </>
        )}

        {hint === 'compass' && (
          <>
            <circle cx="120" cy="75" r="50" strokeOpacity="0.7" />
            <circle cx="120" cy="75" r="40" strokeOpacity="0.35" strokeDasharray="3 3" />
            <line x1="120" y1="16" x2="120" y2="134" strokeOpacity="0.6" />
            <line x1="56" y1="75" x2="184" y2="75" strokeOpacity="0.6" />
            <path d="M120 34 L128 75 L120 116 L112 75 Z" fill="currentColor" fillOpacity="0.14" />
            <path d="M82 75 L120 67 L158 75 L120 83 Z" fill="currentColor" fillOpacity="0.08" />
            <line x1="92" y1="47" x2="148" y2="103" strokeOpacity="0.35" />
            <line x1="148" y1="47" x2="92" y2="103" strokeOpacity="0.35" />
            <circle cx="120" cy="75" r="4" fill="currentColor" fillOpacity="0.55" />
          </>
        )}

        {hint === 'grid' && (
          <>
            <rect x="44" y="22" width="152" height="106" strokeOpacity="0.75" />
            <line x1="44" y1="62" x2="196" y2="62" strokeOpacity="0.4" />
            <line x1="44" y1="96" x2="196" y2="96" strokeOpacity="0.4" />
            <line x1="104" y1="22" x2="104" y2="128" strokeOpacity="0.4" />
            <line x1="152" y1="22" x2="152" y2="128" strokeOpacity="0.4" />
            {/* Architectural elevation */}
            <path d="M62 128 L62 76 L104 44 L146 76 L146 128" strokeWidth="1.4" />
            <path d="M146 82 L178 82 L178 128" strokeOpacity="0.8" />
            <rect x="92" y="96" width="24" height="32" />
            <circle cx="104" cy="71" r="8" strokeOpacity="0.7" />
            <line x1="30" y1="128" x2="210" y2="128" strokeOpacity="0.45" strokeDasharray="3 3" />
          </>
        )}

        {hint === 'botanical' && (
          <>
            <path d="M120 132 C118 98 119 64 122 24" strokeWidth="1.4" />
            <path d="M120 108 C92 104 78 88 72 68 C94 72 110 86 120 108 Z" fill="currentColor" fillOpacity="0.08" />
            <path d="M120 96 C146 92 162 76 168 56 C146 60 130 74 120 96 Z" fill="currentColor" fillOpacity="0.08" />
            <path d="M121 76 C98 70 86 54 84 36 C104 42 114 56 121 76 Z" fill="currentColor" fillOpacity="0.06" />
            <path d="M121 64 C142 58 154 44 156 28 C138 34 128 46 121 64 Z" fill="currentColor" fillOpacity="0.06" />
            <line x1="46" y1="132" x2="194" y2="132" strokeOpacity="0.45" />
            <circle cx="66" cy="40" r="14" strokeOpacity="0.28" strokeDasharray="2 3" />
            <line x1="168" y1="108" x2="202" y2="108" strokeOpacity="0.35" />
            <line x1="168" y1="115" x2="194" y2="115" strokeOpacity="0.28" />
          </>
        )}

        {hint === 'type' && (
          <>
            <rect x="42" y="24" width="156" height="102" strokeOpacity="0.45" strokeDasharray="3 3" />
            <line x1="58" y1="54" x2="182" y2="54" strokeOpacity="0.3" />
            <line x1="58" y1="84" x2="182" y2="84" strokeOpacity="0.3" />
            <line x1="58" y1="108" x2="182" y2="108" strokeOpacity="0.3" />
            <text
              x="120"
              y="88"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.72"
              stroke="none"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '58px',
                fontStyle: 'italic',
              }}
            >
              Aa
            </text>
            <line x1="94" y1="108" x2="146" y2="108" strokeOpacity="0.6" />
          </>
        )}
      </svg>

      <div
        className={`mt-2 text-center tracking-wide text-[#57402b]/80 ${
          compact ? 'text-[10px]' : 'text-xs'
        }`}
      >
        <span style={{ fontFamily: 'var(--font-mono-index)' }} className="tabular-nums">
          Plate {number}
        </span>
        {!compact && (
          <>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>편집에서 사진을 넣어주세요</span>
          </>
        )}
      </div>
    </div>
  );
};
