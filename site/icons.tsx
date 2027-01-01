const icon = (d: string) =>
  function Icon() {
    return (
      <svg className="ds-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    );
  };

export const SearchIcon = icon('M7 12a5 5 0 100-10 5 5 0 000 10zM11 11l3 3');
export const SunIcon = icon('M8 10.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.4 3.4l.7.7M11.9 11.9l.7.7M12.6 3.4l-.7.7M4.1 11.9l-.7.7');
export const MoonIcon = icon('M13.5 9.5A5.5 5.5 0 016.500 2.500a5.500 5.500 0 107 7z');
export const CopyIcon = icon('M6 6h6.5a1 1 0 011 1v5.500a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1zM3.500 10.500a1 1 0 01-1-1v-6a1 1 0 011-1h6a1 1 0 011 1');
export const MenuIcon = icon('M2.5 4.5h11M2.5 8h11M2.5 11.500h11');
export const FileIcon = icon('M4 2h5l3 3v9H4zM9 2v3h3M6 8.500h4M6 11h4');
export const ArrowIcon = icon('M3 8h10M9 4l4 4-4 4');
export const CodeIcon = icon('M6 4.500L2.500 8 6 11.500M10 4.500L13.500 8 10 11.500');

/** The mark: three stacked plates, one per token tier. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
      <path className="logo-3" d="M12 11l9 4.5-9 4.5-9-4.5z" />
      <path className="logo-2" d="M12 7.5l9 4.5-9 4.5-9-4.5z" />
      <path className="logo-1" d="M12 4l9 4.5-9 4.5-9-4.5z" />
    </svg>
  );
}
