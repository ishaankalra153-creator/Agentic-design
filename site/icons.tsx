// Heroicons (https://heroicons.com), the same set the library ships.
import Search from '@heroicons/react/16/solid/MagnifyingGlassIcon';
import Sun from '@heroicons/react/16/solid/SunIcon';
import Moon from '@heroicons/react/16/solid/MoonIcon';
import Copy from '@heroicons/react/16/solid/DocumentDuplicateIcon';
import Menu from '@heroicons/react/16/solid/Bars3Icon';
import File from '@heroicons/react/16/solid/DocumentTextIcon';
import Arrow from '@heroicons/react/16/solid/ArrowRightIcon';
import Code from '@heroicons/react/16/solid/CodeBracketIcon';
import type { ComponentType, SVGProps } from 'react';

const icon = (Glyph: ComponentType<SVGProps<SVGSVGElement>>) => () => <Glyph className="ds-icon" />;

export const SearchIcon = icon(Search);
export const SunIcon = icon(Sun);
export const MoonIcon = icon(Moon);
export const CopyIcon = icon(Copy);
export const MenuIcon = icon(Menu);
export const FileIcon = icon(File);
export const ArrowIcon = icon(Arrow);
export const CodeIcon = icon(Code);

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
