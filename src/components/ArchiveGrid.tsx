import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PortfolioMeta, PortfolioSheet } from '../types/portfolio';
import { ArchivalEngraving } from './ArchivalEngraving';

interface ArchiveGridProps {
  meta: PortfolioMeta;
  sheets: PortfolioSheet[];
  onSelectSheet: (sheetId: string) => void;
}

const GridThumbnail: React.FC<{ sheet: PortfolioSheet }> = ({ sheet }) => {
  const [imgError, setImgError] = useState(false);
  const cover = !imgError ? sheet.photos[0] : undefined;

  if (!cover) {
    return (
      <ArchivalEngraving hint={sheet.engravingHint} number={sheet.number} compact />
    );
  }

  return (
    <img
      src={cover.url}
      alt={cover.alt || sheet.title}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="w-full h-full object-cover sepia-[0.18] group-hover:sepia-0 group-hover:scale-[1.03] transition-[filter,transform] duration-300"
    />
  );
};

export const ArchiveGrid: React.FC<ArchiveGridProps> = ({
  meta,
  sheets,
  onSelectSheet,
}) => {
  return (
    <section
      aria-label="전체 포트폴리오 목록"
      className="max-w-[1280px] mx-auto px-5 md:px-8 pt-8 pb-16"
    >
      <div className="pb-6 border-b border-[#8c6c45]/30 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#f6ecd7]"
            style={{ textWrap: 'balance' }}
          >
            {meta.siteTitle} 목록
          </h1>
        </div>
        <p className="text-[14px] text-[#cbb694] max-w-md leading-relaxed">
          {meta.introBody}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {sheets.map((sheet) => {
          const linkCount = sheet.links.filter((l) => l.url.trim()).length;
          const previewText = sheet.description.replace(/\s+/g, ' ').trim();

          return (
            <button
              key={sheet.id}
              type="button"
              onClick={() => onSelectSheet(sheet.id)}
              style={{ backgroundColor: sheet.paperTone }}
              className="group text-left rounded-[2px] p-5 text-[#241a12] paper-grain-base paper-noise paper-shadow-rest hover:paper-shadow-lift transition-[transform,box-shadow] duration-200 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative z-10 flex items-center justify-between pb-2.5 border-b border-[#5b432b]/30 text-[11px] text-[#5c4938]">
                <span
                  className="tabular-nums font-medium text-[#4a3520]"
                  style={{ fontFamily: 'var(--font-mono-index)' }}
                >
                  No. {sheet.number} · {sheet.roman}
                </span>
              </div>

              <div className="relative z-10 mt-3.5 aspect-[4/3] w-full overflow-hidden border border-[#5b432b]/28 bg-[#e4d4b4]">
                <GridThumbnail sheet={sheet} />
              </div>

              <div className="relative z-10 mt-4 flex-1 flex flex-col">
                <h2 className="text-[19px] font-bold leading-snug text-[#1e150e] group-hover:text-[#7c3823] transition-colors">
                  {sheet.title}
                </h2>
                {previewText && (
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#3f3021] line-clamp-3">
                    {previewText}
                  </p>
                )}

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#5b432b]/20 text-[12px] text-[#5c4938]">
                  <span className="tabular-nums">
                    사진 {sheet.photos.length}장
                    {linkCount > 0 ? ` · 링크 ${linkCount}개` : ''}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#3d2916] group-hover:text-[#7c3823] transition-colors">
                    열람
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
