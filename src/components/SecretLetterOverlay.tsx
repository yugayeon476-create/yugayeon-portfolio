import React, { useEffect } from 'react';
import { Pencil, X } from 'lucide-react';
import { SecretLetter } from '../types/portfolio';

export type LetterPhase = 'hidden' | 'dropping' | 'open';

interface SecretLetterOverlayProps {
  phase: LetterPhase;
  letter: SecretLetter;
  isSuspended?: boolean;
  onOpenEnvelope: () => void;
  onClose: () => void;
  onEditLetter: () => void;
}

export const SecretLetterOverlay: React.FC<SecretLetterOverlayProps> = ({
  phase,
  letter,
  isSuspended = false,
  onOpenEnvelope,
  onClose,
  onEditLetter,
}) => {
  useEffect(() => {
    if (phase === 'hidden' || isSuspended) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (phase === 'dropping' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onOpenEnvelope();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isSuspended, onClose, onOpenEnvelope]);

  if (phase === 'hidden') return null;

  const paragraphs = letter.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[52] flex flex-col items-center justify-center p-4 sm:p-8 bg-[#0b0603]/76 backdrop-blur-[3px] animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={phase === 'dropping' ? '도착한 편지 봉투' : letter.heading || '편지'}
    >
      {phase === 'dropping' && (
        <div
          className="animate-letter-drop flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onOpenEnvelope}
            aria-label="편지 봉투 열기"
            className="group relative w-[308px] sm:w-[368px] h-[206px] sm:h-[242px] rounded-[3px] text-left paper-grain-base paper-noise transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#e6be72] focus-visible:outline-offset-8"
            style={{
              backgroundColor: '#f1e4c9',
              boxShadow:
                '0 1px 0 rgba(255,248,230,0.65) inset, 0 0 0 1px rgba(105,74,40,0.42), 0 26px 60px rgba(0,0,0,0.68), 0 8px 20px rgba(0,0,0,0.45)',
            }}
          >
            {/* Envelope subtle border rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-[#84623c]/25"
            />

            {/* Envelope triangular bottom/side fold geometry */}
            <svg
              viewBox="0 0 368 242"
              className="pointer-events-none absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Left & right inner fold shadows */}
              <polygon
                points="0,0 184,132 0,242"
                fill="#e2d1ae"
                fillOpacity="0.45"
              />
              <polygon
                points="368,0 184,132 368,242"
                fill="#dcc7a0"
                fillOpacity="0.5"
              />
              {/* Bottom fold triangle */}
              <polygon
                points="0,242 184,122 368,242"
                fill="#ebdcb9"
                fillOpacity="0.65"
                stroke="#7c5a34"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              {/* Top V-flap */}
              <polygon
                points="0,0 368,0 184,142"
                fill="#f5ebd6"
                stroke="#7c5a34"
                strokeOpacity="0.42"
                strokeWidth="1.2"
              />
              {/* Subtle flap shadow */}
              <polyline
                points="2,2 184,146 366,2"
                fill="none"
                stroke="#402914"
                strokeOpacity="0.16"
                strokeWidth="4"
              />
            </svg>

            {/* Wax seal center */}
            <div
              className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
              style={{
                background:
                  'radial-gradient(circle at 34% 28%, #ae4930 0%, #7d2d1b 58%, #4d1a0f 100%)',
                boxShadow:
                  '0 6px 14px rgba(0,0,0,0.48), inset 0 2px 3px rgba(255,196,170,0.36), inset 0 -3px 6px rgba(32,6,2,0.55)',
              }}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#e0a287]/50 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 sm:w-5 sm:h-5 text-[#f7dbc9]/90"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 20.5s-7.2-4.6-9.1-9.2C1.7 8.4 3.5 5 7 5c2.1 0 3.7 1.2 5 2.9C13.3 6.2 14.9 5 17 5c3.5 0 5.3 3.4 4.1 6.3-1.9 4.6-9.1 9.2-9.1 9.2z" />
                </svg>
              </div>
            </div>
          </button>

          <p className="mt-6 text-[14px] sm:text-[15px] text-[#f2e5cb] tracking-wide text-center">
            봉투를 눌러 편지를 열어보세요
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-2.5 text-[12.5px] text-[#c7b190] hover:text-[#f6ecd7] underline underline-offset-4 transition-colors"
          >
            나중에 보기
          </button>
        </div>
      )}

      {phase === 'open' && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[660px] max-h-[86vh] flex flex-col rounded-[3px] text-[#241a12] paper-grain-base paper-noise shadow-[0_34px_90px_rgba(0,0,0,0.78)] border border-[#6e5235]/50 animate-folio-open overflow-hidden"
          style={{ backgroundColor: '#f5ecd8' }}
        >
          {/* Decorative top/bottom stationery double frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#7c5c39]/25"
          />

          {/* Top quiet action bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 px-7 sm:px-10 pt-7 pb-3">
            <span
              className="text-[11.5px] tracking-wider text-[#70563b]"
              style={{ fontFamily: 'var(--font-mono-index)' }}
            >
              Letter
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onEditLetter}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-[2px] border border-[#6a4c2d]/40 bg-[#fbf5e8]/75 text-[#2c1f14] hover:bg-[#2c1f14] hover:text-[#f6ecd7] transition-colors whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>편지 수정</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="편지 닫기"
                className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] text-[#3d2b1c] hover:bg-[#3d2b1c]/12 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Letter content */}
          <div className="relative z-10 flex-1 overflow-y-auto archive-scroll px-7 sm:px-12 pb-10 pt-2">
            {letter.heading.trim() && (
              <h2
                className="text-[24px] sm:text-[28px] font-bold leading-snug text-[#1c130c] pb-4 border-b border-[#6e5235]/28"
                style={{ textWrap: 'balance' }}
              >
                {letter.heading}
              </h2>
            )}

            <div
              className="mt-6 space-y-4 text-[16px] leading-[1.95] text-[#281c12] whitespace-pre-line"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 30px, rgba(91,67,43,0.09) 31px)',
              }}
            >
              {paragraphs.length > 0 ? (
                paragraphs.map((para, idx) => <p key={idx}>{para}</p>)
              ) : (
                <p className="text-[#725b43] italic">
                  아직 작성된 편지 내용이 없습니다. 우측 상단의 [편지 수정]에서
                  직접 내용을 작성해 보세요.
                </p>
              )}
            </div>

            {letter.signature.trim() && (
              <p className="mt-9 text-right text-[15.5px] font-medium text-[#3b2919]">
                {letter.signature}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
