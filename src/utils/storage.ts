import { DEFAULT_ARCHIVE_STATE, DEFAULT_SHEETS } from '../data/defaultSheets';
import {
  PortfolioArchiveState,
  PortfolioSheet,
  SheetLink,
} from '../types/portfolio';

const STORAGE_KEY = 'archival_portfolio_desk_v3';

type LegacySavedSheet = Partial<PortfolioSheet> & {
  externalUrl?: string;
  externalLabel?: string;
};

function normalizeLinks(saved: LegacySavedSheet | undefined): SheetLink[] {
  if (!saved) return [];
  if (Array.isArray(saved.links)) {
    return saved.links
      .filter((l) => l && typeof l.url === 'string')
      .map((l, idx) => ({
        id: l.id || `link-${Date.now()}-${idx}`,
        label: typeof l.label === 'string' ? l.label : '',
        url: l.url,
      }));
  }
  if (saved.externalUrl && saved.externalUrl.trim()) {
    return [
      {
        id: `link-legacy-${Date.now()}`,
        label: saved.externalLabel?.trim() || '',
        url: saved.externalUrl.trim(),
      },
    ];
  }
  return [];
}

function normalizeSheet(
  fallback: PortfolioSheet,
  saved: LegacySavedSheet | undefined
): PortfolioSheet {
  if (!saved) return fallback;
  return {
    id: fallback.id,
    number: fallback.number,
    roman: fallback.roman,
    title: typeof saved.title === 'string' ? saved.title : fallback.title,
    description:
      typeof saved.description === 'string'
        ? saved.description
        : fallback.description,
    links: normalizeLinks(saved),
    paperStyle: fallback.paperStyle,
    paperTone:
      typeof saved.paperTone === 'string' ? saved.paperTone : fallback.paperTone,
    fastener: saved.fastener || fallback.fastener,
    foldDirection: fallback.foldDirection,
    photos: Array.isArray(saved.photos) ? saved.photos : fallback.photos,
    placement: {
      ...fallback.placement,
      ...(saved.placement || {}),
    },
    engravingHint: fallback.engravingHint,
  };
}

export function loadArchiveState(): PortfolioArchiveState {
  if (typeof window === 'undefined') {
    return DEFAULT_ARCHIVE_STATE;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_ARCHIVE_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<PortfolioArchiveState>;
    if (!parsed || !Array.isArray(parsed.sheets) || parsed.sheets.length === 0) {
      return DEFAULT_ARCHIVE_STATE;
    }

    const normalizedSheets: PortfolioSheet[] = DEFAULT_SHEETS.map(
      (fallback, idx) =>
        normalizeSheet(
          fallback,
          parsed.sheets?.[idx] as LegacySavedSheet | undefined
        )
    );

    return {
      version: 4,
      meta: {
        ...DEFAULT_ARCHIVE_STATE.meta,
        ...(parsed.meta || {}),
      },
      sheets: normalizedSheets,
      letter: {
        ...DEFAULT_ARCHIVE_STATE.letter,
        ...(parsed.letter || {}),
      },
    };
  } catch {
    return DEFAULT_ARCHIVE_STATE;
  }
}

export interface SaveResult {
  ok: boolean;
  reason?: 'quota' | 'unknown';
}

export function saveArchiveState(state: PortfolioArchiveState): SaveResult {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.code === 22);
    return { ok: false, reason: isQuota ? 'quota' : 'unknown' };
  }
}

export function resetArchiveState(): PortfolioArchiveState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return structuredClone(DEFAULT_ARCHIVE_STATE);
}

export function exportArchiveJson(state: PortfolioArchiveState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName =
    state.meta.siteTitle.replace(/[^\w가-힣-]+/g, '_').trim() || 'archive';
  a.href = url;
  a.download = `${safeName}_portfolio.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function importArchiveJson(
  file: File
): Promise<PortfolioArchiveState> {
  const text = await file.text();
  const parsed = JSON.parse(text) as Partial<PortfolioArchiveState>;
  if (!parsed || !Array.isArray(parsed.sheets) || parsed.sheets.length === 0) {
    throw new Error('올바른 포트폴리오 백업 파일이 아닙니다.');
  }

  const sheets: PortfolioSheet[] = DEFAULT_SHEETS.map((fallback, idx) =>
    normalizeSheet(
      fallback,
      parsed.sheets?.[idx] as LegacySavedSheet | undefined
    )
  );

  return {
    version: 4,
    meta: {
      ...DEFAULT_ARCHIVE_STATE.meta,
      ...(parsed.meta || {}),
    },
    sheets,
    letter: {
      ...DEFAULT_ARCHIVE_STATE.letter,
      ...(parsed.letter || {}),
    },
  };
}
