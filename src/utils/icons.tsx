import type { SVGProps } from 'react';

function icon(path: string) {
  return function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ds-icon" {...props}>
        <path d={path} />
      </svg>
    );
  };
}

export const CheckIcon = icon('M3 8.5l3.2 3L13 4.5');
export const MinusIcon = icon('M3.5 8h9');
export const ChevronIcon = icon('M4.5 6l3.5 3.5L11.5 6');
export const CloseIcon = icon('M4 4l8 8M12 4l-8 8');
export const AlertIcon = icon('M8 5v3.5M8 11h.01M8 2a6 6 0 100 12A6 6 0 008 2z');
export const InfoIcon = icon('M8 7.5V11M8 5h.01M8 2a6 6 0 100 12A6 6 0 008 2z');
export const WarningIcon = icon('M8 6.5V9M8 11h.01M7 2.9L1.9 11.7a1.1 1.1 0 001 1.7h10.2a1.1 1.1 0 001-1.7L9 2.9a1.1 1.1 0 00-2 0z');
export const PlusIcon = icon('M3.5 8h9M8 3.5v9');
export const BackIcon = icon('M10 3L5 8l5 5');
export const ArrowBackIcon = icon('M13 8H3M7.5 3.5L3 8l4.5 4.5');
export const SearchIcon = icon('M7 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM10.5 10.5L13.5 13.5');
export const MoreIcon = icon('M3.5 8h.01M8 8h.01M12.5 8h.01');
export const FilterIcon = icon('M2.5 4h11M4.5 8h7M6.5 12h3');
export const CalendarIcon = icon('M3 4h10v9H3zM3 7h10M5.5 2.5v3M10.5 2.5v3');
export const LinkIcon = icon('M7 9a2.5 2.5 0 003.5 0l2-2A2.5 2.5 0 009 3.5l-1 1M9 7a2.5 2.5 0 00-3.5 0l-2 2A2.5 2.5 0 007 12.5l1-1');
export const HomeIcon = icon('M2.5 7.5L8 3l5.5 4.5V13h-4v-3.5h-3V13h-4z');
export const HeartIcon = icon('M8 13S2.5 9.8 2.5 6A2.8 2.8 0 018 4.8 2.8 2.8 0 0113.5 6C13.5 9.8 8 13 8 13z');
export const StarIcon = icon('M8 2.5l1.7 3.5 3.8.500-2.8 2.7.700 3.8L8 11.2 4.6 13l.700-3.8-2.8-2.7 3.8-.500z');
export const ShareIcon = icon('M8 10V2.5M5 5l3-2.5L11 5M4 8H3v5.5h10V8h-1');
export const PinIcon = icon('M8 14s4.5-4 4.5-7.5a4.5 4.5 0 10-9 0C3.5 10 8 14 8 14zM8 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3z');
export const InboxIcon = icon('M2.5 9l2-5.5h7l2 5.5v4h-11zM2.5 9H6l1 1.5h2L10 9h3.5');
export const ArchiveIcon = icon('M2.5 3.5h11v3h-11zM3.5 6.5v6h9v-6M6.5 9h3');
export const ClockIcon = icon('M8 2a6 6 0 100 12A6 6 0 008 2zM8 5v3.5l2 1.5');
export const TrashIcon = icon('M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.500 9h6l.500-9');
export const EditIcon = icon('M10.5 3l2.5 2.5L6 12.5l-3 .5.5-3z');
export const FolderIcon = icon('M2.5 12.5v-9H6l1.5 2h6v7z');
export const FileIcon = icon('M4 2.5h5l3 3v8H4zM9 2.5v3h3');
export const GridIcon = icon('M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z');
export const RowsIcon = icon('M2.5 4h11M2.5 8h11M2.5 12h11');
export const SortIcon = icon('M5 3v10M2.8 10.8L5 13l2.2-2.2M11 13V3M8.8 5.2L11 3l2.2 2.2');
export const UserIcon = icon('M8 8a2.8 2.8 0 100-5.6A2.8 2.8 0 008 8zM3 13.5c.700-2.5 2.7-3.5 5-3.5s4.3 1 5 3.5');
export const SuitcaseIcon = icon('M2.5 5.5h11V13h-11zM6 5.5V3h4v2.5');
export const ChatIcon = icon('M2.5 3.5h11v7H8l-3 2.5v-2.5H2.5z');
export const DownloadIcon = icon('M8 2.5V10M5 7.5L8 10l3-2.5M3 13h10');
export const CopyIcon = icon('M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3');
export const WrapIcon = icon('M2.5 3.5h11M2.5 8h9a2.25 2.25 0 010 4.5H8.5M10 11l-1.5 1.5L10 14M2.5 12.5H5');

/** Solid status glyphs: they read at a glance in alerts and badges, where an outline would fade. */
function solid(path: string) {
  return function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="ds-icon" {...props}>
        <path fillRule="evenodd" clipRule="evenodd" d={path} />
      </svg>
    );
  };
}

export const InfoSolidIcon = solid('M8 1.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13zM7.25 7v4.25h1.5V7zM8 4.25a.9.9 0 100 1.8.9.9 0 000-1.8z');
export const SuccessSolidIcon = solid('M8 1.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13zm3.1 4.9L10.04 5.34 7 8.38 5.96 7.34 4.9 8.4 7 10.5z');
export const WarningSolidIcon = solid('M6.7 2.4a1.5 1.5 0 012.6 0l5.1 9a1.5 1.5 0 01-1.3 2.25H2.9A1.5 1.5 0 011.6 11.4zM7.25 5.75v3.5h1.5v-3.5zM8 10.2a.9.9 0 100 1.8.9.9 0 000-1.8z');
export const ErrorSolidIcon = solid('M5.3 1.5h5.4l3.8 3.8v5.4l-3.8 3.8H5.3l-3.8-3.8V5.3zM7.25 4.5v4.25h1.5V4.5zM8 9.9a.9.9 0 100 1.8.9.9 0 000-1.8z');
export const NeutralSolidIcon = solid('M8 1.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13zM5 7.25v1.5h6v-1.5z');

export const ExternalIcon = icon('M9.5 3.5h3v3M12.5 3.5L7.5 8.5M11 9.5v3H3.5V5h3');
export const ExpandIcon = icon('M9.5 3h3.5v3.5M13 3L9 7M6.5 13H3V9.5M3 13l4-4');
export const DropperIcon = icon('M10 3.5a1.8 1.8 0 012.5 2.5L11 7.500l.5.5-1 1L7 5.500l1-1 .5.5zM9 7.500L4 12.500l-1.500.500.500-1.500 5-5');
