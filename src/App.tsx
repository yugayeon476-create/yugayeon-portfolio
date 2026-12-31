/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_SHEETS,
  USER_REFERENCE_IMAGE,
} from './data/defaultSheets';
import {
  DeskPlacement,
  PortfolioArchiveState,
  PortfolioMeta,
  PortfolioSheet,
  SecretLetter,
  ViewMode,
} from './types/portfolio';
import {
  exportArchiveJson,
  importArchiveJson,
  loadArchiveState,
  resetArchiveState,
  saveArchiveState,
} from './utils/storage';
import { compressImageFile, createPhotoId } from './utils/image';
import { ArchivalDesk } from './components/ArchivalDesk';
import { ArchiveGrid } from './components/ArchiveGrid';
import { SheetDetailModal } from './components/SheetDetailModal';
import {
  LETTER_TAB_ID,
  SheetEditorModal,
} from './components/SheetEditorModal';
import { ArchiveInfoModal } from './components/ArchiveInfoModal';
import {
  LetterPhase,
  SecretLetterOverlay,
} from './components/SecretLetterOverlay';

export default function App() {
  const [archive, setArchive] = useState<PortfolioArchiveState>(() =>
    loadArchiveState()
  );
  const [viewMode, setViewMode] = useState<ViewMode>('desk');
  const [selectedSheetId, setSelectedSheetId] = useState<string | null>(null);
  const [editorSheetId, setEditorSheetId] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Track which of the 5 sheets the visitor has opened in this session
  const [viewedIds, setViewedIds] = useState<string[]>([]);
  const [letterPhase, setLetterPhase] = useState<LetterPhase>('hidden');
  const letterAutoDroppedRef = useRef(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Persist changes to localStorage cleanly
  useEffect(() => {
    const result = saveArchiveState(archive);
    if (!result.ok && result.reason === 'quota') {
      showToast(
        '브라우저 저장 공간이 부족합니다. 사진 수를 줄이거나 백업으로 관리해주세요.'
      );
    }
  }, [archive, showToast]);

  const markSheetViewed = useCallback((sheetId: string) => {
    setViewedIds((prev) => (prev.includes(sheetId) ? prev : [...prev, sheetId]));
  }, []);

  const openSheet = useCallback(
    (sheetId: string) => {
      markSheetViewed(sheetId);
      setSelectedSheetId(sheetId);
    },
    [markSheetViewed]
  );

  const closeSheet = useCallback(() => {
    setSelectedSheetId(null);
    // Drop the letter once the visitor finishes reading all 5 sheets and closes the viewer
    const allViewed =
      archive.sheets.length > 0 &&
      archive.sheets.every((s) => viewedIds.includes(s.id));
    if (allViewed && !letterAutoDroppedRef.current) {
      letterAutoDroppedRef.current = true;
      window.setTimeout(() => {
        setLetterPhase('dropping');
      }, 220);
    }
  }, [archive.sheets, viewedIds]);

  const handleUpdatePlacement = useCallback(
    (sheetId: string, placement: DeskPlacement) => {
      setArchive((prev) => ({
        ...prev,
        sheets: prev.sheets.map((s) =>
          s.id === sheetId ? { ...s, placement } : s
        ),
      }));
    },
    []
  );

  const handleResetLayout = useCallback(() => {
    setArchive((prev) => ({
      ...prev,
      sheets: prev.sheets.map((sheet, idx) => ({
        ...sheet,
        placement: { ...DEFAULT_SHEETS[idx].placement },
      })),
    }));
    showToast('5장의 종이 배치를 처음 상태로 정렬했습니다.');
  }, [showToast]);

  const handleUpdateSheet = useCallback(
    (sheetId: string, updated: Partial<PortfolioSheet>) => {
      setArchive((prev) => ({
        ...prev,
        sheets: prev.sheets.map((s) =>
          s.id === sheetId ? { ...s, ...updated } : s
        ),
      }));
    },
    []
  );

  const handleUpdateLetter = useCallback((updated: Partial<SecretLetter>) => {
    setArchive((prev) => ({
      ...prev,
      letter: { ...prev.letter, ...updated },
    }));
  }, []);

  const handleUpdateMeta = useCallback((partial: Partial<PortfolioMeta>) => {
    setArchive((prev) => ({
      ...prev,
      meta: { ...prev.meta, ...partial },
    }));
  }, []);

  const handleQuickImageDrop = useCallback(
    async (sheetId: string, file: File) => {
      try {
        const compressed = await compressImageFile(file);
        const caption = file.name.replace(/\.[^.]+$/, '');
        setArchive((prev) => ({
          ...prev,
          sheets: prev.sheets.map((s) =>
            s.id === sheetId
              ? {
                  ...s,
                  photos: [
                    {
                      id: createPhotoId(),
                      url: compressed,
                      caption,
                      alt: caption,
                    },
                    ...s.photos,
                  ],
                }
              : s
          ),
        }));
        const target = archive.sheets.find((s) => s.id === sheetId);
        showToast(
          `${target?.number || ''}번 자료에 사진이 표지로 추가되었습니다.`
        );
      } catch {
        showToast('이미지 파일을 추가할 수 없습니다.');
      }
    },
    [archive.sheets, showToast]
  );

  const handleExport = useCallback(() => {
    exportArchiveJson(archive);
    showToast('포트폴리오 백업 파일(JSON)을 내보냈습니다.');
  }, [archive, showToast]);

  const handleImportFile = useCallback(
    async (file: File) => {
      const next = await importArchiveJson(file);
      setArchive(next);
      showToast('백업 파일을 성공적으로 불러왔습니다.');
    },
    [showToast]
  );

  const handleResetAll = useCallback(() => {
    const fresh = resetArchiveState();
    setArchive(fresh);
    setSelectedSheetId(null);
    setEditorSheetId(null);
    setViewedIds([]);
    letterAutoDroppedRef.current = false;
    setLetterPhase('hidden');
    showToast('모든 자료를 초기 상태로 되돌렸습니다.');
  }, [showToast]);

  const handlePreviewLetterDrop = useCallback(() => {
    setEditorSheetId(null);
    setSelectedSheetId(null);
    setLetterPhase('hidden');
    window.setTimeout(() => {
      setLetterPhase('dropping');
    }, 80);
  }, []);

  const selectedIndex = selectedSheetId
    ? archive.sheets.findIndex((s) => s.id === selectedSheetId)
    : -1;
  const selectedSheet =
    selectedIndex >= 0 ? archive.sheets[selectedIndex] : null;

  const handlePrevSheet = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + archive.sheets.length) % archive.sheets.length;
    openSheet(archive.sheets[prevIdx].id);
  }, [selectedIndex, archive.sheets, openSheet]);

  const handleNextSheet = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % archive.sheets.length;
    openSheet(archive.sheets[nextIdx].id);
  }, [selectedIndex, archive.sheets, openSheet]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#1b120b] text-[#f4ead7] overflow-x-clip">
      {/* Subtle atmospheric backdrop inspired directly by the user's attached archival desk photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-28 scale-[1.03]"
        style={{
          backgroundImage: `url(${USER_REFERENCE_IMAGE})`,
          filter: 'blur(3px) sepia(0.28) brightness(0.68)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 desk-lamp-vignette"
      />

      {/* Clean 3-zone Top Bar Contract */}
      <header className="relative z-20 w-full border-b border-[#8f6d43]/28 bg-[#181009]/76 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setViewMode('desk')}
            className="text-[19px] sm:text-[21px] font-bold tracking-tight text-[#f6ecd7] hover:text-[#e3c180] transition-colors whitespace-nowrap shrink-0"
          >
            {archive.meta.siteTitle}
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-[14px] text-[#d6c2a0]"
          >
            <button
              type="button"
              onClick={() => setViewMode('desk')}
              className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'desk'
                  ? 'border-[#d7b26d] text-[#fff6e5]'
                  : 'border-transparent hover:text-[#fff6e5] hover:border-[#d7b26d]/50'
              }`}
            >
              책상 보기
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'grid'
                  ? 'border-[#d7b26d] text-[#fff6e5]'
                  : 'border-transparent hover:text-[#fff6e5] hover:border-[#d7b26d]/50'
              }`}
            >
              목록 보기
            </button>
            <button
              type="button"
              onClick={() => openSheet(archive.sheets[0].id)}
              className="py-1 border-b border-transparent hover:text-[#fff6e5] hover:border-[#d7b26d]/50 transition-colors whitespace-nowrap shrink-0"
            >
              첫 자료 열기
            </button>
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              className="py-1 border-b border-transparent hover:text-[#fff6e5] hover:border-[#d7b26d]/50 transition-colors whitespace-nowrap shrink-0"
            >
              소개·백업
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                setEditorSheetId(selectedSheetId || archive.sheets[0].id)
              }
              className="px-4 py-2 text-[13.5px] font-bold rounded-[3px] bg-[#c49752] text-[#1a1109] hover:bg-[#d8af6d] transition-colors whitespace-nowrap shrink-0"
            >
              자료 편집
            </button>
          </div>
        </div>

        {/* Compact mobile navigation row */}
        <nav
          aria-label="모바일 메뉴"
          className="md:hidden flex items-center justify-center gap-6 px-4 py-2 border-t border-[#8f6d43]/20 text-[13px] text-[#d6c2a0]"
        >
          <button
            type="button"
            onClick={() => setViewMode('desk')}
            className={`whitespace-nowrap shrink-0 ${
              viewMode === 'desk' ? 'text-[#fff6e5] font-bold' : ''
            }`}
          >
            책상 보기
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`whitespace-nowrap shrink-0 ${
              viewMode === 'grid' ? 'text-[#fff6e5] font-bold' : ''
            }`}
          >
            목록 보기
          </button>
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="whitespace-nowrap shrink-0"
          >
            소개·백업
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        {viewMode === 'desk' ? (
          <ArchivalDesk
            meta={archive.meta}
            sheets={archive.sheets}
            viewedIds={viewedIds}
            onSelectSheet={openSheet}
            onUpdatePlacement={handleUpdatePlacement}
            onResetLayout={handleResetLayout}
            onQuickImageDrop={handleQuickImageDrop}
            onOpenLetter={() => setLetterPhase('dropping')}
          />
        ) : (
          <ArchiveGrid
            meta={archive.meta}
            sheets={archive.sheets}
            onSelectSheet={openSheet}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[#8f6d43]/22 bg-[#140d07]/70">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#b9a382]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{archive.meta.ownerName}</span>
            <span aria-hidden="true">·</span>
            <span>{archive.meta.siteTitle}</span>
            {archive.meta.contactEmail && (
              <>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${archive.meta.contactEmail}`}
                  className="hover:text-[#f4ead7] transition-colors"
                >
                  {archive.meta.contactEmail}
                </a>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {archive.sheets.map((s) => {
              const seen = viewedIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => openSheet(s.id)}
                  className={`tabular-nums transition-colors ${
                    seen
                      ? 'text-[#e3c180] font-medium'
                      : 'text-[#b9a382] hover:text-[#f4ead7]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono-index)' }}
                  title={s.title}
                >
                  {s.number}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Folio Detail Modal */}
      {selectedSheet && (
        <SheetDetailModal
          sheet={selectedSheet}
          currentIndex={selectedIndex}
          totalCount={archive.sheets.length}
          isSuspended={Boolean(editorSheetId || infoOpen || letterPhase !== 'hidden')}
          onClose={closeSheet}
          onPrevSheet={handlePrevSheet}
          onNextSheet={handleNextSheet}
          onOpenEditor={() => {
            setEditorSheetId(selectedSheet.id);
          }}
        />
      )}

      {/* Secret Letter Dropping Envelope & Opened Letter */}
      <SecretLetterOverlay
        phase={letterPhase}
        letter={archive.letter}
        isSuspended={Boolean(editorSheetId || infoOpen)}
        onOpenEnvelope={() => setLetterPhase('open')}
        onClose={() => setLetterPhase('hidden')}
        onEditLetter={() => setEditorSheetId(LETTER_TAB_ID)}
      />

      {/* Portfolio Sheet & Letter Editor Drawer */}
      {editorSheetId && (
        <SheetEditorModal
          sheets={archive.sheets}
          letter={archive.letter}
          activeSheetId={editorSheetId}
          onSelectSheetId={setEditorSheetId}
          onUpdateSheet={handleUpdateSheet}
          onUpdateLetter={handleUpdateLetter}
          onPreviewLetterDrop={handlePreviewLetterDrop}
          onClose={() => setEditorSheetId(null)}
        />
      )}

      {/* Portfolio Info & Backup Modal */}
      {infoOpen && (
        <ArchiveInfoModal
          meta={archive.meta}
          onUpdateMeta={handleUpdateMeta}
          onExport={handleExport}
          onImportFile={handleImportFile}
          onResetAll={handleResetAll}
          onClose={() => setInfoOpen(false)}
        />
      )}

      {/* Subtle transient feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-2.5 rounded-[3px] bg-[#24180f]/95 border border-[#c49752]/65 text-[13px] text-[#f6ecd7] shadow-2xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
