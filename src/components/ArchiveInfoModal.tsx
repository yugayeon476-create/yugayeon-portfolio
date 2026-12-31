import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { PortfolioMeta } from '../types/portfolio';

interface ArchiveInfoModalProps {
  meta: PortfolioMeta;
  onUpdateMeta: (partial: Partial<PortfolioMeta>) => void;
  onExport: () => void;
  onImportFile: (file: File) => Promise<void>;
  onResetAll: () => void;
  onClose: () => void;
}

export const ArchiveInfoModal: React.FC<ArchiveInfoModalProps> = ({
  meta,
  onUpdateMeta,
  onExport,
  onImportFile,
  onResetAll,
  onClose,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await onImportFile(file);
      setFeedback('백업 파일을 성공적으로 불러왔습니다.');
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : '파일을 불러올 수 없습니다.'
      );
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-[#0c0704]/80 backdrop-blur-[3px] animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="아카이브 소개 및 백업 설정"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] rounded-[4px] bg-[#24180f] text-[#f4ead7] border border-[#8f6d43]/45 shadow-[0_28px_80px_rgba(0,0,0,0.72)] overflow-hidden animate-folio-open"
      >
        <div className="px-6 py-4 border-b border-[#8f6d43]/30 flex items-center justify-between">
          <h2 className="text-[18px] font-bold">아카이브 소개 및 백업</h2>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#dfd0b5] hover:bg-[#3a281a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto archive-scroll">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="meta-title"
                className="block text-[12.5px] text-[#d6c2a0] mb-1"
              >
                포트폴리오 이름
              </label>
              <input
                id="meta-title"
                type="text"
                value={meta.siteTitle}
                onChange={(e) => onUpdateMeta({ siteTitle: e.target.value })}
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[13.5px] text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div>
              <label
                htmlFor="meta-owner"
                className="block text-[12.5px] text-[#d6c2a0] mb-1"
              >
                작가 · 소유자 이름
              </label>
              <input
                id="meta-owner"
                type="text"
                value={meta.ownerName}
                onChange={(e) => onUpdateMeta({ ownerName: e.target.value })}
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[13.5px] text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="meta-heading"
                className="block text-[12.5px] text-[#d6c2a0] mb-1"
              >
                책상 상단 제목
              </label>
              <input
                id="meta-heading"
                type="text"
                value={meta.introHeading}
                onChange={(e) => onUpdateMeta({ introHeading: e.target.value })}
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[13.5px] text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="meta-body"
                className="block text-[12.5px] text-[#d6c2a0] mb-1"
              >
                소개 문구
              </label>
              <textarea
                id="meta-body"
                rows={3}
                value={meta.introBody}
                onChange={(e) => onUpdateMeta({ introBody: e.target.value })}
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[13.5px] leading-relaxed text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="meta-email"
                className="block text-[12.5px] text-[#d6c2a0] mb-1"
              >
                연락처 이메일 (하단 표시)
              </label>
              <input
                id="meta-email"
                type="email"
                value={meta.contactEmail}
                onChange={(e) => onUpdateMeta({ contactEmail: e.target.value })}
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[13.5px] text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#8f6d43]/30 space-y-3">
            <p className="text-[13px] font-bold text-[#f0e2c6]">
              데이터 백업 및 복원
            </p>
            <p className="text-[12.5px] text-[#cbb694] leading-relaxed">
              업로드한 사진과 설명은 현재 브라우저에 저장됩니다. 다른 기기에서
              이어서 보려면 JSON 파일로 내보내 저장해두세요.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onExport}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-[13px] rounded-md border border-[#b88b47]/65 text-[#f6ecd7] hover:bg-[#b88b47]/20 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>백업 내보내기</span>
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={handleImport}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-[13px] rounded-md border border-[#6e5235]/65 text-[#e4d3b6] hover:bg-[#362518] transition-colors"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>백업 불러오기</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-[13px] rounded-md text-[#df9c86] hover:bg-[#572617]/40 transition-colors ml-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>초기화</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      setFeedback('기본 상태로 초기화되었습니다.');
                    }}
                    className="px-3 py-1.5 text-[12.5px] font-medium rounded-md bg-[#7c3823] text-[#fff4ea] hover:bg-[#964228]"
                  >
                    초기화 확인
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1.5 text-[12.5px] text-[#cbb694] hover:text-[#f6ecd7]"
                  >
                    취소
                  </button>
                </div>
              )}
            </div>

            {feedback && (
              <p className="text-[12.5px] text-[#d7b26d]">{feedback}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
