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
export const LinkIcon = icon('M7 9a2.5 2.5 0 003.5 0l2-2A2.5 2.5 0 009 3.5l-1 1M9 7a2.5 2.5 0 00-3.5 0l-2 2A2.5 2.5 0 007 12.500l1-1');
