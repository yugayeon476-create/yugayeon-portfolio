import React, { useEffect, useRef, useState } from 'react';
import {
  ImagePlus,
  Link as LinkIcon,
  Mail,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  PaperFastener,
  PortfolioSheet,
  SecretLetter,
  SheetLink,
  SheetPhoto,
} from '../types/portfolio';
import { compressImageFile, createPhotoId } from '../utils/image';

export const LETTER_TAB_ID = '__letter__';

interface SheetEditorModalProps {
  sheets: PortfolioSheet[];
  letter: SecretLetter;
  activeSheetId: string;
  onSelectSheetId: (id: string) => void;
  onUpdateSheet: (sheetId: string, updated: Partial<PortfolioSheet>) => void;
  onUpdateLetter: (updated: Partial<SecretLetter>) => void;
  onPreviewLetterDrop: () => void;
  onClose: () => void;
}

const PAPER_TONES = [
  { label: '아이보리', value: '#f4ebd7' },
  { label: '양피지', value: '#f2e6ce' },
  { label: '올드 페이퍼', value: '#ece0c7' },
  { label: '세피아', value: '#e8d9bc' },
  { label: '엔티크 크라프트', value: '#eadbb9' },
];

const FASTENERS: { label: string; value: PaperFastener }[] = [
  { label: '황동 클립', value: 'clip' },
  { label: '밀랍 봉인', value: 'wax' },
  { label: '마스킹 테이프', value: 'tape' },
  { label: '황동 핀', value: 'pin' },
  { label: '없음', value: 'none' },
];

function createLinkId(): string {
  return `link-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const SheetEditorModal: React.FC<SheetEditorModalProps> = ({
  sheets,
  letter,
  activeSheetId,
  onSelectSheetId,
  onUpdateSheet,
  onUpdateLetter,
  onPreviewLetterDrop,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const isLetterTab = activeSheetId === LETTER_TAB_ID;
  const sheet = sheets.find((s) => s.id === activeSheetId) || sheets[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setIsProcessing(true);
    try {
      const added: SheetPhoto[] = [];
      for (const file of Array.from(files)) {
        const compressed = await compressImageFile(file);
        added.push({
          id: createPhotoId(),
          url: compressed,
          caption: file.name.replace(/\.[^.]+$/, ''),
          alt: file.name.replace(/\.[^.]+$/, ''),
        });
      }
      onUpdateSheet(sheet.id, {
        photos: [...sheet.photos, ...added],
      });
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : '사진을 불러오는 중 문제가 발생했습니다.'
      );
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try {
      if (!trimmed.startsWith('/') && !trimmed.startsWith('data:image/')) {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          setUploadError('http:// 또는 https:// 주소만 추가할 수 있습니다.');
          return;
        }
      }
      setUploadError(null);
      onUpdateSheet(sheet.id, {
        photos: [
          ...sheet.photos,
          {
            id: createPhotoId(),
            url: trimmed,
            caption: '',
            alt: sheet.title,
          },
        ],
      });
      setUrlInput('');
    } catch {
      setUploadError('올바른 이미지 URL 형식을 입력해주세요.');
    }
  };

  const handleRemovePhoto = (photoId: string) => {
    onUpdateSheet(sheet.id, {
      photos: sheet.photos.filter((p) => p.id !== photoId),
    });
  };

  const handleSetCover = (photoId: string) => {
    const target = sheet.photos.find((p) => p.id === photoId);
    if (!target) return;
    onUpdateSheet(sheet.id, {
      photos: [target, ...sheet.photos.filter((p) => p.id !== photoId)],
    });
  };

  const handleUpdateCaption = (photoId: string, caption: string) => {
    onUpdateSheet(sheet.id, {
      photos: sheet.photos.map((p) =>
        p.id === photoId ? { ...p, caption, alt: caption || sheet.title } : p
      ),
    });
  };

  const handleAddLinkRow = () => {
    const nextLink: SheetLink = {
      id: createLinkId(),
      label: '',
      url: '',
    };
    onUpdateSheet(sheet.id, {
      links: [...sheet.links, nextLink],
    });
  };

  const handleUpdateLink = (linkId: string, partial: Partial<SheetLink>) => {
    onUpdateSheet(sheet.id, {
      links: sheet.links.map((l) =>
        l.id === linkId ? { ...l, ...partial } : l
      ),
    });
  };

  const handleRemoveLink = (linkId: string) => {
    onUpdateSheet(sheet.id, {
      links: sheet.links.filter((l) => l.id !== linkId),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-end bg-[#0c0704]/78 backdrop-blur-[3px] animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="종이 자료 편집"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] h-full bg-[#24180f] text-[#f3e8d2] border-l border-[#8f6d43]/40 shadow-[-20px_0_60px_rgba(0,0,0,0.65)] flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#8f6d43]/30 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-bold text-[#f8eedb]">
              종이 자료 편집
            </h2>
            <p className="text-[12.5px] text-[#cbb694] mt-0.5">
              수정 내용은 현재 브라우저에 즉시 저장됩니다.
            </p>
          </div>
          <button
            type="button"
            aria-label="편집 닫기"
            onClick={onClose}
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#dfd0b5] hover:bg-[#3a281a] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sheet Selector Tabs (01 - 05 + Letter) */}
        <div className="px-6 py-3 border-b border-[#8f6d43]/25 bg-[#1b120b]/60 flex items-center gap-1.5 overflow-x-auto">
          {sheets.map((item) => {
            const active = !isLetterTab && item.id === sheet.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSheetId(item.id);
                  setUploadError(null);
                }}
                className={`px-3 py-1.5 text-[12.5px] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[#c49752] text-[#1a1109] font-bold'
                    : 'text-[#d4c2a3] hover:bg-[#362518] hover:text-[#f8eedb]'
                }`}
              >
                {item.number}
              </button>
            );
          })}
          <span className="w-px h-5 bg-[#8f6d43]/35 mx-1 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => {
              onSelectSheetId(LETTER_TAB_ID);
              setUploadError(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] rounded-md transition-colors whitespace-nowrap shrink-0 ${
              isLetterTab
                ? 'bg-[#c49752] text-[#1a1109] font-bold'
                : 'text-[#e3c180] hover:bg-[#362518] hover:text-[#fff4de]'
            }`}
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>편지</span>
          </button>
        </div>

        {/* Form body: Either Letter Editor OR Sheet Editor */}
        {isLetterTab ? (
          <div className="flex-1 overflow-y-auto archive-scroll px-6 py-6 space-y-6">
            <div className="rounded-md bg-[#1a110a]/60 border border-[#8f6d43]/35 px-4 py-3.5 text-[13px] leading-relaxed text-[#d9c7a8]">
              방문자가 5장의 종이 자료를 모두 열어보고 닫으면, 위에서 밀랍 봉투에
              담긴 이 편지가 천천히 내려옵니다.
            </div>

            <div>
              <label
                htmlFor="letter-heading"
                className="block text-[13.5px] font-bold text-[#f3e5c9] mb-1.5"
              >
                편지 제목 · 첫인사
              </label>
              <input
                id="letter-heading"
                type="text"
                value={letter.heading}
                onChange={(e) => onUpdateLetter({ heading: e.target.value })}
                placeholder="예: 끝까지 읽어주셔서 감사합니다"
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[14px] text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div>
              <label
                htmlFor="letter-body"
                className="block text-[13.5px] font-bold text-[#f3e5c9] mb-1.5"
              >
                편지 본문
              </label>
              <textarea
                id="letter-body"
                rows={10}
                value={letter.body}
                onChange={(e) => onUpdateLetter({ body: e.target.value })}
                placeholder="전하고 싶은 편지 내용을 자유롭게 적어보세요."
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3.5 py-3 text-[14.5px] leading-[1.85] text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div>
              <label
                htmlFor="letter-signature"
                className="block text-[13.5px] font-bold text-[#f3e5c9] mb-1.5"
              >
                맺음말 · 서명 (선택)
              </label>
              <input
                id="letter-signature"
                type="text"
                value={letter.signature}
                onChange={(e) => onUpdateLetter({ signature: e.target.value })}
                placeholder="예: — 보낸 사람"
                className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[14px] text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
              />
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onPreviewLetterDrop}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-medium rounded-md border border-[#c49752] text-[#f6ecd7] hover:bg-[#c49752]/20 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>편지 떨어지는 모습 미리보기</span>
              </button>
            </div>
          </div>
        ) : (
        <div className="flex-1 overflow-y-auto archive-scroll px-6 py-6 space-y-6">
          {/* 1. Photos section */}
          <div>
            <div className="flex items-baseline justify-between mb-2.5">
              <label className="text-[13.5px] font-bold text-[#f3e5c9]">
                사진 ({sheet.photos.length}장)
              </label>
              <span className="text-[11.5px] text-[#baa482]">
                첫 번째 사진이 책상 표지로 표시됩니다
              </span>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFiles(e.dataTransfer.files);
              }}
              className="rounded-md border border-dashed border-[#a6804c]/55 bg-[#1a110a]/55 p-4 text-center"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-md bg-[#c49752] text-[#1a1109] hover:bg-[#d7ad6a] transition-colors disabled:opacity-60"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                <span>{isProcessing ? '사진 처리 중...' : '사진 파일 선택'}</span>
              </button>
              <p className="mt-2 text-[12px] text-[#baa482]">
                또는 여기로 이미지 파일을 끌어다 놓으세요
              </p>

              <div className="mt-3 pt-3 border-t border-[#8f6d43]/25 flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-[#a99271] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddImageUrl();
                    }
                  }}
                  placeholder="이미지 URL 직접 입력 (선택)"
                  className="flex-1 min-w-0 bg-[#140d07] border border-[#6e5235]/50 rounded px-2.5 py-1.5 text-[12.5px] text-[#f4ead7] placeholder:text-[#8c785c] focus:outline-none focus:border-[#d7b26d]"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-3 py-1.5 text-[12.5px] rounded border border-[#8f6d43]/50 text-[#e9d9be] hover:bg-[#362518] whitespace-nowrap shrink-0"
                >
                  추가
                </button>
              </div>
              {uploadError && (
                <p className="mt-2 text-[12px] text-[#f19b82]">{uploadError}</p>
              )}
            </div>

            {sheet.photos.length > 0 && (
              <div className="mt-3.5 space-y-2.5">
                {sheet.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="flex items-start gap-3 p-2.5 rounded-md bg-[#1a110a]/65 border border-[#6e5235]/40"
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt || sheet.title}
                      className="w-16 h-12 object-cover rounded-[2px] shrink-0 border border-[#6e5235]/40"
                    />
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) =>
                          handleUpdateCaption(photo.id, e.target.value)
                        }
                        placeholder="사진 설명 입력 (선택)"
                        className="w-full bg-transparent border-b border-[#6e5235]/45 pb-1 text-[12.5px] text-[#f4ead7] placeholder:text-[#8c785c] focus:outline-none focus:border-[#d7b26d]"
                      />
                      <div className="mt-1.5 flex items-center gap-3 text-[11.5px]">
                        {idx === 0 ? (
                          <span className="text-[#d7b26d] font-medium">
                            대표 표지
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetCover(photo.id)}
                            className="inline-flex items-center gap-1 text-[#cbb694] hover:text-[#f6ecd7]"
                          >
                            <Star className="w-3 h-3" aria-hidden="true" />
                            표지로 설정
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(photo.id)}
                          className="inline-flex items-center gap-1 text-[#d48b76] hover:text-[#ffb49d] ml-auto"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Title */}
          <div>
            <label
              htmlFor="edit-title"
              className="block text-[13.5px] font-bold text-[#f3e5c9] mb-1.5"
            >
              제목
            </label>
            <input
              id="edit-title"
              type="text"
              value={sheet.title}
              onChange={(e) =>
                onUpdateSheet(sheet.id, { title: e.target.value })
              }
              className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2 text-[14px] text-[#f6ecd7] focus:outline-none focus:border-[#d7b26d]"
            />
          </div>

          {/* 3. Detailed Description */}
          <div>
            <label
              htmlFor="edit-desc"
              className="block text-[13.5px] font-bold text-[#f3e5c9] mb-1.5"
            >
              상세 설명
            </label>
            <textarea
              id="edit-desc"
              rows={6}
              value={sheet.description}
              onChange={(e) =>
                onUpdateSheet(sheet.id, { description: e.target.value })
              }
              placeholder="프로젝트에 대한 설명을 작성하세요. 빈 줄로 문단을 나눌 수 있습니다."
              className="w-full bg-[#160f09] border border-[#6e5235]/55 rounded-md px-3 py-2.5 text-[14px] leading-relaxed text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
            />
          </div>

          {/* 4. Multiple URL Links */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[13.5px] font-bold text-[#f3e5c9]">
                링크 URL ({sheet.links.length}개)
              </span>
              <button
                type="button"
                onClick={handleAddLinkRow}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-md border border-[#b88b47]/65 text-[#f6ecd7] hover:bg-[#b88b47]/20 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>링크 추가</span>
              </button>
            </div>

            {sheet.links.length === 0 ? (
              <div className="rounded-md border border-dashed border-[#6e5235]/50 bg-[#1a110a]/45 px-4 py-4 text-center text-[12.5px] text-[#b49d7a]">
                등록된 링크가 없습니다. [링크 추가] 버튼을 눌러 여러 개의 URL을
                추가할 수 있습니다.
              </div>
            ) : (
              <div className="space-y-3">
                {sheet.links.map((link, idx) => (
                  <div
                    key={link.id}
                    className="p-3 rounded-md bg-[#1a110a]/65 border border-[#6e5235]/45 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] text-[#cbb694] tabular-nums"
                        style={{ fontFamily: 'var(--font-mono-index)' }}
                      >
                        Link {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(link.id)}
                        className="inline-flex items-center gap-1 text-[11.5px] text-[#d48b76] hover:text-[#ffb49d]"
                      >
                        <Trash2 className="w-3 h-3" aria-hidden="true" />
                        삭제
                      </button>
                    </div>
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) =>
                        handleUpdateLink(link.id, { label: e.target.value })
                      }
                      placeholder="링크 이름 (예: 결과물 보기, 노션 정리 — 선택)"
                      className="w-full bg-[#140d07] border border-[#6e5235]/50 rounded px-2.5 py-1.5 text-[13px] text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) =>
                        handleUpdateLink(link.id, { url: e.target.value })
                      }
                      placeholder="https://example.com"
                      className="w-full bg-[#140d07] border border-[#6e5235]/50 rounded px-2.5 py-1.5 text-[13px] text-[#f6ecd7] placeholder:text-[#7f6d54] focus:outline-none focus:border-[#d7b26d]"
                      style={{ fontFamily: 'var(--font-mono-index)' }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Paper tone & fastener appearance */}
          <div className="pt-4 border-t border-[#8f6d43]/25 space-y-4">
            <div>
              <span className="block text-[12.5px] text-[#d6c2a0] mb-2">
                종이 색감
              </span>
              <div className="flex flex-wrap gap-2">
                {PAPER_TONES.map((tone) => {
                  const selected = sheet.paperTone === tone.value;
                  return (
                    <button
                      key={tone.value}
                      type="button"
                      onClick={() =>
                        onUpdateSheet(sheet.id, { paperTone: tone.value })
                      }
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-[12px] rounded-md border transition-colors ${
                        selected
                          ? 'border-[#d7b26d] bg-[#3b291a] text-[#fff4de]'
                          : 'border-[#6e5235]/45 text-[#cbb694] hover:border-[#b88b47]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#5b432b]/50"
                        style={{ backgroundColor: tone.value }}
                      />
                      <span>{tone.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[12.5px] text-[#d6c2a0] mb-2">
                장식 고정핀
              </span>
              <div className="flex flex-wrap gap-2">
                {FASTENERS.map((f) => {
                  const selected = sheet.fastener === f.value;
                  return (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() =>
                        onUpdateSheet(sheet.id, { fastener: f.value })
                      }
                      className={`px-3 py-1.5 text-[12px] rounded-md border transition-colors ${
                        selected
                          ? 'border-[#d7b26d] bg-[#3b291a] text-[#fff4de]'
                          : 'border-[#6e5235]/45 text-[#cbb694] hover:border-[#b88b47]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#8f6d43]/30 bg-[#1b120b]/70 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[13.5px] font-bold rounded-md bg-[#c49752] text-[#1a1109] hover:bg-[#d7ad6a] transition-colors"
          >
            완료
          </button>
        </div>
      </div>
    </div>
  );
};
