import React, { useState } from 'react';
import { PortfolioSheet } from '../types/portfolio';
import { ArchivalEngraving } from './ArchivalEngraving';

interface PaperSheetCardProps {
  sheet: PortfolioSheet;
  isTop: boolean;
  isDragging: boolean;
  draggableDesk?: boolean;
  onPointerDown?: (e: React.PointerEvent<HTMLDivElement>, sheetId: string) => void;
  onTap?: (sheetId: string) => void;
  onKeyActivate: (sheetId: string) => void;
  onImageDrop: (sheetId: string, file: File) => void;
  style?: React.CSSProperties;
}

const FastenerMark: React.FC<{ fastener: PortfolioSheet['fastener'] }> = ({
  fastener,
}) => {
  if (fastener === 'none') return null;

  if (fastener === 'clip') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-7 z-20 w-5 h-10"
      >
        <svg viewBox="0 0 24 48" fill="none" className="w-full h-full drop-shadow-md">
          <path
            d="M8 14V36C8 40.4183 11.5817 44 16 44C20.4183 44 24 40.4183 24 36V10C24 4.47715 19.5228 0 14 0C8.47715 0 4 4.47715 4 10V32C4 34.7614 6.23858 37 9 37C11.7614 37 14 34.7614 14 32V14"
            transform="translate(-2, 1) scale(0.92)"
            stroke="#c99b52"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M8 14V36C8 40.4183 11.5817 44 16 44C20.4183 44 24 40.4183 24 36V10C24 4.47715 19.5228 0 14 0C8.47715 0 4 4.47715 4 10V32C4 34.7614 6.23858 37 9 37C11.7614 37 14 34.7614 14 32V14"
            transform="translate(-2, 1) scale(0.92)"
            stroke="#f0cf89"
            strokeOpacity="0.6"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (fastener === 'wax') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 right-6 z-20 w-8 h-8 rounded-full shadow-md flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 34% 30%, #a54830 0%, #7d2e1b 58%, #541d11 100%)',
          boxShadow:
            '0 3px 8px rgba(0,0,0,0.45), inset 0 1px 2px rgba(255,196,170,0.35), inset 0 -2px 4px rgba(32,6,2,0.55)',
        }}
      >
        <div className="w-5 h-5 rounded-full border border-[#d69175]/45 flex items-center justify-center">
          <span
            className="text-[9px] text-[#f2d0be]/85 font-semibold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            A
          </span>
        </div>
      </div>
    );
  }

  if (fastener === 'pin') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #efd28c 0%, #b7873f 62%, #6b491c 100%)',
          boxShadow: '0 3px 6px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,250,225,0.65)',
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-16 h-5 rotate-[-2deg] opacity-80"
      style={{
        background:
          'linear-gradient(180deg, rgba(226, 206, 166, 0.85), rgba(208, 185, 141, 0.72))',
        boxShadow: '0 1px 3px rgba(0,0,0,0.22)',
      }}
    />
  );
};

export const PaperSheetCard: React.FC<PaperSheetCardProps> = ({
  sheet,
  isTop,
  isDragging,
  draggableDesk = true,
  onPointerDown,
  onTap,
  onKeyActivate,
  onImageDrop,
  style,
}) => {
  const [isDragOverFile, setIsDragOverFile] = useState(false);
  const [imgError, setImgError] = useState(false);
  const coverPhoto = !imgError ? sheet.photos[0] : undefined;
  const linkCount = sheet.links.filter((l) => l.url.trim()).length;

  const foldClass =
    sheet.foldDirection === 'horizontal'
      ? 'paper-fold-horizontal'
      : sheet.foldDirection === 'vertical'
        ? 'paper-fold-vertical'
        : '';

  const widthClass =
    sheet.paperStyle === 'broadsheet'
      ? 'w-[312px]'
      : sheet.paperStyle === 'plate'
        ? 'w-[300px]'
        : 'w-[284px]';

  const handleDragOver = (e: React.DragEvent) => {
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOverFile(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    setIsDragOverFile(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOverFile(false);
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageDrop(sheet.id, file);
      }
    }
  };

  const previewText = sheet.description.replace(/\s+/g, ' ').trim();

  const mediaFrame = (aspectClass: string) => (
    <div className={`${aspectClass} w-full overflow-hidden border border-[#5b432b]/30 bg-[#e4d4b4]`}>
      {coverPhoto ? (
        <img
          src={coverPhoto.url}
          alt={coverPhoto.alt || sheet.title}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover sepia-[0.2] contrast-[1.03] group-hover:sepia-[0.05] transition-[filter,transform] duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <ArchivalEngraving hint={sheet.engravingHint} number={sheet.number} compact />
      )}
    </div>
  );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${sheet.number}번 자료: ${sheet.title} — 클릭해 사진과 설명 열기`}
      onPointerDown={(e) => {
        if (draggableDesk && onPointerDown) {
          onPointerDown(e, sheet.id);
        }
      }}
      onClick={() => {
        if (!draggableDesk && onTap) {
          onTap(sheet.id);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onKeyActivate(sheet.id);
        }
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        backgroundColor: sheet.paperTone,
        ...style,
      }}
      className={`group select-none ${draggableDesk ? 'touch-none' : 'touch-auto'} text-left ${widthClass} rounded-[2px] p-4 sm:p-5 text-[#241a12] paper-grain-base paper-noise ${foldClass} transition-[box-shadow,filter] duration-200 focus-visible:outline-2 focus-visible:outline-[#e6be72] focus-visible:outline-offset-4 ${
        !draggableDesk
          ? 'cursor-pointer paper-shadow-rest hover:paper-shadow-lift hover:brightness-[1.02]'
          : isDragging
            ? 'cursor-grabbing paper-shadow-lift brightness-[1.03]'
            : isTop
              ? 'cursor-grab paper-shadow-lift hover:brightness-[1.02]'
              : 'cursor-grab paper-shadow-rest hover:paper-shadow-lift hover:brightness-[1.02]'
      } ${isDragOverFile ? 'ring-2 ring-[#8d5a20] brightness-[1.04]' : ''}`}
    >
      <FastenerMark fastener={sheet.fastener} />

      {/* Minimal sheet number bar only — no category/year clutter */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-[#5b432b]/32">
        <span
          className="text-[11px] font-medium tracking-wider text-[#5b432b] tabular-nums"
          style={{ fontFamily: 'var(--font-mono-index)' }}
        >
          No. {sheet.number} · {sheet.roman}
        </span>
      </div>

      {sheet.paperStyle === 'broadsheet' && (
        <div className="relative z-10 pt-2.5">
          <h3 className="text-[18px] font-bold leading-snug tracking-tight text-[#1e150e] line-clamp-2">
            {sheet.title}
          </h3>
          <div className="mt-3">{mediaFrame('aspect-[4/3]')}</div>
          {previewText && (
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#3f3021] line-clamp-2">
              {previewText}
            </p>
          )}
        </div>
      )}

      {sheet.paperStyle === 'correspondence' && (
        <div className="relative z-10 pt-3">
          {mediaFrame('aspect-[16/11]')}
          <h3 className="mt-3 text-[17px] font-bold leading-snug text-[#1f160f] line-clamp-1">
            {sheet.title}
          </h3>
          {previewText && (
            <p className="mt-1 text-[12px] leading-relaxed text-[#463525] line-clamp-2">
              {previewText}
            </p>
          )}
        </div>
      )}

      {sheet.paperStyle === 'plate' && (
        <div className="relative z-10 pt-3">
          <div className="p-2 bg-[#f5ecda]/65 border border-[#5b432b]/25">
            {mediaFrame('aspect-[4/3]')}
          </div>
          <h3 className="mt-2.5 text-[16.5px] font-bold text-[#1e150e] truncate">
            {sheet.title}
          </h3>
          {previewText && (
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#4a3929] line-clamp-2">
              {previewText}
            </p>
          )}
        </div>
      )}

      {sheet.paperStyle === 'ledger' && (
        <div className="relative z-10 pt-2.5">
          <h3 className="text-[17px] font-bold leading-snug text-[#1f160f] line-clamp-1">
            {sheet.title}
          </h3>
          <div className="mt-2">{mediaFrame('aspect-[16/10]')}</div>
          {previewText && (
            <p
              className="mt-2.5 pt-1 text-[12px] leading-[1.65] text-[#3f3021] line-clamp-2"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 19px, rgba(91,67,43,0.16) 20px)',
              }}
            >
              {previewText}
            </p>
          )}
        </div>
      )}

      {sheet.paperStyle === 'clipping' && (
        <div className="relative z-10 pt-2.5">
          {mediaFrame('aspect-[16/11]')}
          <div className="mt-3 pt-2 border-t border-double border-[#5b432b]/45">
            <h3 className="text-[16.5px] font-bold leading-snug text-[#1e150e] line-clamp-1">
              {sheet.title}
            </h3>
            {previewText && (
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#463525] line-clamp-2">
                {previewText}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="relative z-10 mt-3 pt-2 border-t border-[#5b432b]/22 flex items-center justify-between text-[11px] text-[#5e4934]">
        <span className="tabular-nums">
          사진 {sheet.photos.length}장
          {linkCount > 0 ? ` · 링크 ${linkCount}개` : ''}
        </span>
        <span className="font-medium text-[#4a321d] group-hover:text-[#7c3823] transition-colors">
          {isDragOverFile ? '여기에 사진 놓기' : '열어보기 →'}
        </span>
      </div>
    </div>
  );
};
