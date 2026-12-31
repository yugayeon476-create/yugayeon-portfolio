export type PaperStyle =
  | 'broadsheet'
  | 'correspondence'
  | 'plate'
  | 'ledger'
  | 'clipping';

export type PaperFastener = 'clip' | 'tape' | 'wax' | 'pin' | 'none';

export interface SheetPhoto {
  id: string;
  url: string;
  caption: string;
  alt: string;
}

export interface SheetLink {
  id: string;
  label: string;
  url: string;
}

export interface DeskPlacement {
  /** Center X percentage within desk stage (0 - 100) */
  xPct: number;
  /** Center Y percentage within desk stage (0 - 100) */
  yPct: number;
  /** Rotation angle in degrees */
  rotate: number;
  /** Base stacking order */
  zIndex: number;
}

export interface PortfolioSheet {
  id: string;
  number: string; // e.g. "01"
  roman: string; // e.g. "I"
  title: string;
  description: string;
  links: SheetLink[];
  paperStyle: PaperStyle;
  paperTone: string;
  fastener: PaperFastener;
  foldDirection: 'horizontal' | 'vertical' | 'none';
  photos: SheetPhoto[];
  placement: DeskPlacement;
  engravingHint: 'bridge' | 'compass' | 'grid' | 'botanical' | 'type';
}

export interface PortfolioMeta {
  siteTitle: string;
  ownerName: string;
  introHeading: string;
  introBody: string;
  contactEmail: string;
  instagramOrWeb: string;
}

export interface SecretLetter {
  heading: string;
  body: string;
  signature: string;
}

export interface PortfolioArchiveState {
  version: number;
  meta: PortfolioMeta;
  sheets: PortfolioSheet[];
  letter: SecretLetter;
}

export type ViewMode = 'desk' | 'grid';
