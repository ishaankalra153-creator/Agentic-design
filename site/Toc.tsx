import { useEffect, useState } from 'react';

type Heading = { id: string; text: string; level: string };

/** "On this page", read from the rendered headings. */
export function Toc({ path }: { path: string }) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('article .prose h2[id], article .prose h3[id]')];
    setHeadings(nodes.map((n) => ({ id: n.id, level: n.tagName, text: n.textContent!.replace(/^\d+/, '') })));
    const onScroll = () => {
      const bottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      const current = bottom ? nodes.at(-1) : nodes.filter((n) => n.getBoundingClientRect().top < 140).at(-1) ?? nodes[0];
      setActive(current?.id ?? '');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [path]);

  return (
    <aside className="toc">
      {headings.length > 1 && (
        <nav aria-label="On this page">
          <p>On this page</p>
          {headings.map((h) => (
            <a key={h.id} href={`#${h.id}`} className="ds-focusable" data-level={h.level} aria-current={h.id === active ? 'location' : undefined}>{h.text}</a>
          ))}
        </nav>
      )}
    </aside>
  );
}
