import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as library from '../src';
import { pages, read } from './registry';

const patterns = pages.filter((p) => p.group === 'Patterns' && p.category);
const phoneOnly = (source: string) => /<!-- screen: [\w-]+ phone -->/.test(read(source));

/** A live, non-interactive miniature of a pattern. */
function Thumb({ slug, phone }: { slug: string; phone: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  const frame = phone ? { width: 390, height: 620 } : { width: 1100, height: 700 };
  const scale = phone ? (width * 0.5) / frame.width : width / frame.width;
  return (
    <div className="thumb" ref={box} data-phone={phone || undefined} aria-hidden="true" inert>
      {width > 0 && <iframe loading="lazy" tabIndex={-1} title="" src={`/preview/${slug}?still`} style={{ width: frame.width, height: frame.height, transform: `scale(${scale})`, left: phone ? width * 0.25 : 0 }} />}
    </div>
  );
}

export function PatternGallery() {
  const categories = [...new Set(patterns.map((p) => p.category!))];
  return (
    <>
      {categories.map((category) => (
        <section key={category}>
          <div className="prose"><h2 id={category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>{category}</h2></div>
          <div className="gallery patterns">
            {patterns.filter((p) => p.category === category).map((p) => (
              <div key={p.path} className="tile-card">
                <Thumb slug={p.path.split('/').pop()!} phone={phoneOnly(p.source)} />
                <div className="destination-text">
                  <Link to={p.path} className="stretched ds-focusable">{p.title}</Link>
                  <span>{read(p.source).split('\n\n')[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

const parts: Record<string, string> = { ListGroup: 'list', ListRow: 'list', ContextMenu: 'menu', DialogClose: 'dialog', AvatarGroup: 'avatar' };
const kebab = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

/** The library components a pattern imports, read from its source so the list cannot go stale. */
export function Uses({ slug }: { slug: string }) {
  const line = read(`site/examples/patterns/${slug}.tsx`).match(/import \{([^}]+)\} from '\.\.\/\.\.\/\.\.\/src';/)?.[1] ?? '';
  const found = new Map<string, { title: string; path: string }>();
  for (const name of line.split(',').map((n) => n.trim().replace(/^type /, ''))) {
    if (!(name in library) || name.endsWith('Icon') || name.startsWith('use')) continue;
    const page = pages.find((p) => /^\/(components|mobile)\//.test(p.path) && p.path.endsWith(`/${parts[name] ?? kebab(name)}`));
    if (page) found.set(page.path, page);
  }
  return (
    <ul className="uses">
      {[...found.values()].sort((a, b) => a.title.localeCompare(b.title)).map((p) => <li key={p.path}><Link className="ds-focusable" to={p.path}>{p.title}</Link></li>)}
    </ul>
  );
}
