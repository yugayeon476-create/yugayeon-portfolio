import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Pencil,
  Upload,
  X,
} from 'lucide-react';
import { PortfolioSheet } from '../types/portfolio';
import { ArchivalEngraving } from './ArchivalEngraving';

interface SheetDetailModalProps {
  sheet: PortfolioSheet;
  currentIndex: number;
  totalCount: number;
  isSuspended?: boolean;
  onClose: () => void;
  onPrevSheet: () => void;
  onNextSheet: () => void;
  onOpenEditor: () => void;
}

function safeDisplayHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatLinkFallback(raw: string): string {
  try {
    const u = new URL(safeDisplayHref(raw));
    return u.hostname.replace(/^www\./, '') + (u.pathname !== '/' ? u.pathname : '');
  } catch {
    return raw.trim();
  }
}

export const SheetDetailModal: React.FC<SheetDetailModalProps> = ({
  sheet,
  currentIndex,
  totalCount,
  isSuspended = false,
  onClose,
  onPrevSheet,
  onNextSheet,
  onOpenEditor,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPhotoIdx(0);
    setLightboxOpen(false);
    setBrokenIds({});
  }, [sheet.id]);

  useEffect(() => {
    if (isSuspended) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && !lightboxOpen) {
        onPrevSheet();
      } else if (e.key === 'ArrowRight' && !lightboxOpen) {
        onNextSheet();
      } else if (e.key === 'ArrowLeft' && lightboxOpen && sheet.photos.length > 1) {
        setPhotoIdx((i) => (i - 1 + sheet.photos.length) % sheet.photos.length);
      } else if (e.key === 'ArrowRight' && lightboxOpen && sheet.photos.length > 1) {
        setPhotoIdx((i) => (i + 1) % sheet.photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSuspended, lightboxOpen, onClose, onPrevSheet, onNextSheet, sheet.photos.length]);

  const activePhoto = sheet.photos[photoIdx];
  const isActiveBroken = activePhoto ? brokenIds[activePhoto.id] : false;
  const paragraphs = sheet.description
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const validLinks = sheet.links.filter((l) => l.url.trim().length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-[#0c0704]/82 backdrop-blur-[4px] animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${sheet.number}번 자료: ${sheet.title}`}
    >
      {/* Folio paper sheet */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: sheet.paperTone }}
        className="relative w-full max-w-[1120px] max-h-[92vh] flex flex-col rounded-[3px] text-[#241a12] paper-grain-base paper-noise shadow-[0_32px_90px_rgba(0,0,0,0.75)] border border-[#6e5235]/45 animate-folio-open overflow-hidden"
      >
        {/* Top folio bar */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-[#5b432b]/30">
          <span
            className="text-[12px] tabular-nums font-medium text-[#3d2916] whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-mono-index)' }}
          >
            No. {sheet.number} · {sheet.roman}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-[2px] border border-[#6a4c2d]/45 bg-[#fbf4e6]/70 text-[#2c1f14] hover:bg-[#2c1f14] hover:text-[#f6ecd7] transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>이 자료 편집</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="inline-flex items-center justify-center w-9 h-9 rounded-[2px] text-[#3d2b1c] hover:bg-[#3d2b1c]/12 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable two-column folio interior */}
        <div className="relative z-10 flex-1 overflow-y-auto archive-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
            {/* Left Stage: Photo Gallery */}
            <div className="lg:col-span-7 p-5 sm:p-7 lg:pr-6">
              <div className="relative p-2.5 sm:p-3 bg-[#f7efe0]/80 border border-[#5b432b]/30 shadow-inner">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e3d3b5]">
                  {activePhoto && !isActiveBroken ? (
                    <>
                      <img
                        src={activePhoto.url}
                        alt={activePhoto.alt || sheet.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({
                            ...prev,
                            [activePhoto.id]: true,
                          }))
                        }
                        className="w-full h-full object-contain bg-[#1e150e]/92"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label="사진 크게 보기"
                        className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11.5px] rounded-[2px] bg-[#1b120b]/80 text-[#f6ecd7] border border-[#c99b52]/50 hover:bg-[#1b120b] transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>확대</span>
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col">
                      <ArchivalEngraving
                        hint={sheet.engravingHint}
                        number={sheet.number}
                      />
                      <button
                        type="button"
                        onClick={onOpenEditor}
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-[2px] bg-[#241a12] text-[#f6ecd7] hover:bg-[#7c3823] transition-colors whitespace-nowrap"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>내 사진 추가하기</span>
                      </button>
                    </div>
                  )}

                  {sheet.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="이전 사진"
                        onClick={() =>
                          setPhotoIdx(
                            (i) => (i - 1 + sheet.photos.length) % sheet.photos.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1b120b]/75 text-[#f6ecd7] flex items-center justify-center hover:bg-[#1b120b] transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="다음 사진"
                        onClick={() =>
                          setPhotoIdx((i) => (i + 1) % sheet.photos.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1b120b]/75 text-[#f6ecd7] flex items-center justify-center hover:bg-[#1b120b] transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption under photograph */}
                <div className="mt-2.5 flex items-baseline justify-between gap-4 px-1">
                  <p className="text-[12.5px] italic text-[#4d3a28]">
                    {activePhoto
                      ? activePhoto.caption || `${sheet.title} (${photoIdx + 1})`
                      : '아직 등록된 사진이 없습니다. 편집 화면에서 사진을 추가할 수 있습니다.'}
                  </p>
                  {sheet.photos.length > 0 && (
                    <span
                      className="text-[11px] text-[#5c4938] tabular-nums whitespace-nowrap shrink-0"
                      style={{ fontFamily: 'var(--font-mono-index)' }}
                    >
                      {photoIdx + 1} / {sheet.photos.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail strip for multiple photos */}
              {sheet.photos.length > 1 && (
                <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1 archive-scroll">
                  {sheet.photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      className={`relative w-20 h-14 shrink-0 overflow-hidden border transition-all ${
                        idx === photoIdx
                          ? 'border-[#7c3823] ring-1 ring-[#7c3823] opacity-100'
                          : 'border-[#5b432b]/35 opacity-70 hover:opacity-100'
                      }`}
                      aria-label={`${idx + 1}번째 사진 보기`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.alt || `${sheet.title} ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Stage: Title, Detailed Description, Multiple URLs ONLY */}
            <div className="lg:col-span-5 p-5 sm:p-7 lg:pl-6 lg:border-l lg:border-[#5b432b]/22">
              <h2
                className="text-[26px] sm:text-[31px] font-bold leading-tight tracking-tight text-[#1c130c]"
                style={{ textWrap: 'balance' }}
              >
                {sheet.title}
              </h2>

              <div className="mt-5 pt-5 border-t border-[#5b432b]/28 space-y-4 text-[15px] leading-[1.85] text-[#2b1f15] max-w-[65ch] whitespace-pre-line">
                {paragraphs.length > 0 ? (
                  paragraphs.map((para, i) => <p key={i}>{para}</p>)
                ) : (
                  <p className="text-[#6d5843] italic">
                    상세 설명이 비어 있습니다. [이 자료 편집]에서 내용을 입력해주세요.
                  </p>
                )}
              </div>

              {validLinks.length > 0 && (
                <div className="mt-7 pt-5 border-t border-[#5b432b]/28">
                  <h3 className="text-[12.5px] font-bold text-[#5c4938] mb-3">
                    관련 링크
                  </h3>
                  <ul className="divide-y divide-[#5b432b]/18 border-t border-b border-[#5b432b]/18">
                    {validLinks.map((link) => {
                      const href = safeDisplayHref(link.url);
                      const title = link.label.trim() || formatLinkFallback(link.url);
                      return (
                        <li key={link.id}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between gap-3 py-3 text-[#241a12] hover:text-[#7c3823] transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-[14px] font-medium truncate">
                                {title}
                              </p>
                              <p
                                className="text-[11.5px] text-[#6d5843] truncate mt-0.5"
                                style={{ fontFamily: 'var(--font-mono-index)' }}
                              >
                                {link.url.trim()}
                              </p>
                            </div>
                            <ExternalLink
                              className="w-4 h-4 shrink-0 text-[#6d5843] group-hover:text-[#7c3823] transition-colors"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom flip navigation between the 5 paper documents */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-3 border-t border-[#5b432b]/30 bg-[#e6d6b8]/55">
          <button
            type="button"
            onClick={onPrevSheet}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3b291a] hover:text-[#7c3823] transition-colors whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>이전 자료</span>
          </button>

          <span
            className="text-[12px] text-[#5c4938] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-index)' }}
          >
            {currentIndex + 1} / {totalCount}
          </span>

          <button
            type="button"
            onClick={onNextSheet}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3b291a] hover:text-[#7c3823] transition-colors whitespace-nowrap"
          >
            <span>다음 자료</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen image zoom lightbox */}
      {lightboxOpen && activePhoto && !isActiveBroken && (
        <div
          className="fixed inset-0 z-[60] bg-[#080503]/95 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="사진 원본 확대 보기"
        >
          <button
            type="button"
            aria-label="확대 닫기"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#241a12] text-[#f6ecd7] border border-[#b88b47]/50 flex items-center justify-center hover:bg-[#3d2b1c]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activePhoto.url}
            alt={activePhoto.alt || sheet.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[82vh] object-contain shadow-2xl"
          />
          {activePhoto.caption && (
            <p className="mt-4 text-[13.5px] text-[#e8d9be] italic text-center max-w-2xl">
              {activePhoto.caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
