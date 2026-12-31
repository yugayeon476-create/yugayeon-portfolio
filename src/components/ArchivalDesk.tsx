import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mail, RotateCcw, Search } from 'lucide-react';
import { DeskPlacement, PortfolioMeta, PortfolioSheet } from '../types/portfolio';
import { PaperSheetCard } from './PaperSheetCard';
import { MagnifierLoupe } from './MagnifierLoupe';

interface ArchivalDeskProps {
  meta: PortfolioMeta;
  sheets: PortfolioSheet[];
  viewedIds: string[];
  onSelectSheet: (sheetId: string) => void;
  onUpdatePlacement: (sheetId: string, placement: DeskPlacement) => void;
  onResetLayout: () => void;
  onQuickImageDrop: (sheetId: string, file: File) => void;
  onOpenLetter: () => void;
}

interface DragState {
  sheetId: string;
  pointerId: number;
  startX: number;
  startY: number;
  originXPct: number;
  originYPct: number;
  moved: boolean;
}

export const ArchivalDesk: React.FC<ArchivalDeskProps> = ({
  meta,
  sheets,
  viewedIds,
  onSelectSheet,
  onUpdatePlacement,
  onResetLayout,
  onQuickImageDrop,
  onOpenLetter,
}) => {
  const allViewed =
    sheets.length > 0 && sheets.every((s) => viewedIds.includes(s.id));
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [stageWidth, setStageWidth] = useState<number>(1200);

  // Measure the single desk stage so the 5 sheets scale proportionally
  // and always stay spread out on ONE desk at every viewport size.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      setStageWidth(el.getBoundingClientRect().width || 1200);
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect.width;
        if (w && w > 0) setStageWidth(w);
      });
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Scale sheets smoothly from mobile (0.44x) up to full desktop (1.02x)
  const paperScale = Math.min(1.02, Math.max(0.42, stageWidth / 1180));
  // Keep desk height generously proportioned to fit inside one screen
  const deskHeight = Math.round(Math.min(720, Math.max(460, stageWidth * 0.56)));

  const maxZ = sheets.reduce((acc, s) => Math.max(acc, s.placement.zIndex), 1);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, sheetId: string) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const sheet = sheets.find((s) => s.id === sheetId);
      if (!sheet) return;

      e.currentTarget.setPointerCapture(e.pointerId);

      // Bring interacted sheet to the front of the desk stack
      if (sheet.placement.zIndex < maxZ) {
        onUpdatePlacement(sheetId, {
          ...sheet.placement,
          zIndex: maxZ + 1,
        });
      }

      dragRef.current = {
        sheetId,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originXPct: sheet.placement.xPct,
        originYPct: sheet.placement.yPct,
        moved: false,
      };
      setDraggingId(sheetId);
    },
    [sheets, maxZ, onUpdatePlacement]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      const stage = stageRef.current;
      if (!drag || !stage || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 6) {
        return;
      }

      drag.moved = true;
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nextXPct = Math.min(86, Math.max(14, drag.originXPct + (dx / rect.width) * 100));
      const nextYPct = Math.min(80, Math.max(20, drag.originYPct + (dy / rect.height) * 100));

      const sheet = sheets.find((s) => s.id === drag.sheetId);
      if (!sheet) return;

      onUpdatePlacement(drag.sheetId, {
        ...sheet.placement,
        xPct: nextXPct,
        yPct: nextYPct,
        zIndex: Math.max(sheet.placement.zIndex, maxZ),
      });
    },
    [sheets, maxZ, onUpdatePlacement]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const wasClick = !drag.moved;
      const clickedId = drag.sheetId;
      dragRef.current = null;
      setDraggingId(null);

      if (wasClick) {
        onSelectSheet(clickedId);
      }
    },
    [onSelectSheet]
  );

  return (
    <section
      aria-label="책상 위에 펼쳐진 5장의 포트폴리오 종이 자료"
      className="relative w-full"
    >
      {/* Compact heading & desk toolbar so the whole desk sits cleanly above the fold */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 pt-4 pb-3 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-2xl">
          <h1
            className="text-[clamp(1.35rem,2.3vw,2rem)] font-bold tracking-tight text-[#f6ecd7] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {meta.introHeading}
          </h1>
          <p className="mt-1 text-[13px] sm:text-[14px] text-[#d9c7a8]">
            종이를 드래그해 자리를 옮기거나, 클릭해 사진과 설명을 열어보세요.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {allViewed && (
            <button
              type="button"
              onClick={onOpenLetter}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] rounded-md border border-[#d7b26d]/80 bg-[#7c3823]/75 text-[#fff4e6] hover:bg-[#964329] transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>편지 열기</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setLoupeEnabled((v) => !v)}
            className={`hidden md:inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              loupeEnabled
                ? 'bg-[#b88b47]/25 border-[#d7b26d] text-[#fff4de]'
                : 'bg-[#2a1b11]/70 border-[#7d5f3c]/50 text-[#e4d3b6] hover:border-[#b88b47]/70 hover:text-[#fff6e5]'
            }`}
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{loupeEnabled ? '돋보기 끄기' : '돋보기'}</span>
          </button>

          <button
            type="button"
            onClick={onResetLayout}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] rounded-md border bg-[#2a1b11]/70 border-[#7d5f3c]/50 text-[#e4d3b6] hover:border-[#b88b47]/70 hover:text-[#fff6e5] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>배치 초기화</span>
          </button>
        </div>
      </div>

      {/* Unified SINGLE archival desk canvas for all viewport sizes */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 md:px-8 pb-8">
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            height: `${deskHeight}px`,
            backgroundColor: '#25170e',
          }}
          className={`relative w-full rounded-[6px] overflow-hidden border border-[#7c5833]/55 shadow-[inset_0_0_90px_rgba(10,5,2,0.72),0_28px_72px_rgba(0,0,0,0.68)] ${
            loupeEnabled ? 'cursor-none' : ''
          }`}
        >
          {/* Warm overhead reading-lamp pool on the walnut surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 62% at 50% 48%, rgba(214, 158, 86, 0.2) 0%, rgba(110, 66, 30, 0.12) 48%, rgba(16, 9, 4, 0.56) 100%)',
            }}
          />

          {/* Tactile horizontal mahogany wood grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-28"
            style={{
              backgroundImage:
                'repeating-linear-gradient(179deg, rgba(16,9,4,0.42) 0px, rgba(16,9,4,0.42) 2px, transparent 2px, transparent 36px), repeating-linear-gradient(181deg, rgba(214,164,96,0.1) 0px, rgba(214,164,96,0.1) 1px, transparent 1px, transparent 24px)',
            }}
          />

          {/* Subtle archival leather blotter frame inlaid on the desk */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[3px] border border-[#c99b52]/28"
          />

          {/* Subtle brass corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 sm:top-5 sm:left-5 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-l-2 border-[#c99b52]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 sm:top-5 sm:right-5 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-r-2 border-[#c99b52]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-l-2 border-[#c99b52]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-r-2 border-[#c99b52]/45"
          />

          {/* Quiet progress ticks along the bottom desk margin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 sm:bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-3 text-[10px] sm:text-[11px] tracking-widest"
            style={{ fontFamily: 'var(--font-mono-index)' }}
          >
            {sheets.map((s, idx) => {
              const seen = viewedIds.includes(s.id);
              return (
                <React.Fragment key={s.id}>
                  {idx > 0 && <span className="text-[#d4b686]/30">·</span>}
                  <span
                    className={
                      seen ? 'text-[#f2d089] font-medium' : 'text-[#d4b686]/42'
                    }
                  >
                    {s.number}
                  </span>
                </React.Fragment>
              );
            })}
          </div>

          {sheets.map((sheet) => {
            const isDragging = draggingId === sheet.id;
            const isTop = sheet.placement.zIndex === maxZ;
            const activeRotate = isDragging
              ? sheet.placement.rotate * 0.25
              : sheet.placement.rotate;
            const activeScale = isDragging ? paperScale * 1.055 : paperScale;

            return (
              <div
                key={sheet.id}
                style={{
                  left: `${sheet.placement.xPct}%`,
                  top: `${sheet.placement.yPct}%`,
                  zIndex: sheet.placement.zIndex,
                  transform: `translate(-50%, -50%) scale(${activeScale}) rotate(${activeRotate}deg)`,
                  transitionProperty: isDragging ? 'none' : 'transform',
                }}
                className="absolute origin-center transition-transform duration-200 ease-out"
              >
                <div className="transition-transform duration-200 ease-out hover:-translate-y-2 hover:scale-[1.03]">
                  <PaperSheetCard
                    sheet={sheet}
                    isTop={isTop}
                    isDragging={isDragging}
                    draggableDesk={true}
                    onPointerDown={handlePointerDown}
                    onKeyActivate={onSelectSheet}
                    onImageDrop={onQuickImageDrop}
                  />
                </div>
              </div>
            );
          })}

          <MagnifierLoupe active={loupeEnabled} containerRef={stageRef} />
        </div>
      </div>
    </section>
  );
};
