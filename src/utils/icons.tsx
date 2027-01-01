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
