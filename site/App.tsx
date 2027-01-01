import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Button, Card, CardDescription, CardTitle, Input, Switch } from '../src';
import { useCopy } from './Code';
import { Markdown } from './Markdown';
import { foundationViews } from './pages/Foundations';
import { pageMarkdown, pages, read, type Page } from './registry';

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('ds-theme');
      if (saved) return saved;
    } catch { /* storage unavailable */ }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ds-theme', theme); } catch { /* storage unavailable */ }
  }, [theme]);
  return [theme, setTheme] as const;
}

/** The first paragraph of a page, used as its description. */
const summary = (page: Page) =>
  read(page.source).split('\n\n').find((block) => block && !/^(#|<|---)/.test(block)) ?? '';

function ComponentGrid() {
  return (
    <div className="grid">
      {pages.filter((p) => p.group === 'Components').map((p) => (
        <Link key={p.path} to={p.path} className="card-link ds-focusable">
          <Card>
            <CardTitle>{p.title}</CardTitle>
            <CardDescription>{summary(p).split('. ')[0]!.replace(/`/g, '').replace(/\.?$/, '.')}</CardDescription>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function PageView({ page, theme }: { page: Page; theme: string }) {
  const copy = useCopy();
  const [title, ...rest] = read(page.source).replace(/^---[\s\S]*?\n---\n/, '').split('\n');
  const body = rest.join('\n').trimStart();
  const end = body.indexOf('\n\n');
  const lead = /^[A-Za-z`_]/.test(body) ? body.slice(0, end) : '';
  const view = page.path.startsWith('/foundations/') ? foundationViews[page.path.split('/')[2]!] : undefined;
  const View = view;
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const md = page.path === '/' ? '/index.md' : `${page.path}.md`;
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">{page.group}</p>
        <h1>{title!.replace(/^#\s*/, '')}</h1>
        {lead && <div className="lead"><Markdown theme={theme} text={lead} /></div>}
        <div className="row">
          <Button variant="secondary" size="sm" onClick={() => copy(pageMarkdown(page), 'Page')}>Copy page</Button>
          <Button variant="ghost" size="sm" nativeButton={false} render={<a href={md} />}>View as Markdown</Button>
        </div>
      </header>
      <Markdown theme={theme} text={lead ? body.slice(end) : body} />
      {View && <div className="prose"><View /></div>}
      {page.path === '/' && <ComponentGrid />}
      <nav className="pager" aria-label="Pages">
        {previous ? <Link className="ds-focusable" to={previous.path}><span>Previous</span>{previous.title}</Link> : <span />}
        {next && <Link className="ds-focusable next" to={next.path}><span>Next</span>{next.title}</Link>}
      </nav>
    </>
  );
}

export function App() {
  const [theme, setTheme] = useTheme();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const search = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    const page = pages.find((p) => p.path === pathname);
    document.title = page ? `${page.title} · Agentic Design System` : 'Agentic Design System';
    document.querySelector('.sidebar a.active')?.scrollIntoView({ block: 'nearest' });
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => search.current?.querySelector('input')?.focus());
      }
      if (event.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const needle = query.trim().toLowerCase();
  const matches = pages.filter((p) => !needle || p.title.toLowerCase().includes(needle) || read(p.source).toLowerCase().includes(needle));
  const groups = [...new Set(matches.map((p) => p.group))];

  return (
    <div className="layout">
      <header className="topbar">
        <Button variant="ghost" size="sm" className="menu-button" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</Button>
        <Link to="/" className="brand ds-focusable">Agentic DS</Link>
        <Switch label="Dark mode" checked={theme === 'dark'} onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')} />
      </header>
      <nav className="sidebar" data-open={open || undefined} aria-label="Documentation">
        <div ref={search}>
          <Input label="Search (Ctrl or ⌘ K)" type="search" value={query} onValueChange={setQuery} />
        </div>
        {groups.map((group) => (
          <div key={group}>
            <h2>{group}</h2>
            {matches.filter((p) => p.group === group).map((p) => (
              <NavLink key={p.path} to={p.path} end className="ds-focusable">{p.title}</NavLink>
            ))}
          </div>
        ))}
        {matches.length === 0 && <p>No pages match.</p>}
      </nav>
      <main>
        <Routes>
          {pages.map((page) => (
            <Route key={page.path} path={page.path} element={<PageView key={page.path} page={page} theme={theme} />} />
          ))}
          <Route path="*" element={<><h1>Page not found</h1><Link to="/">Go to the introduction</Link></>} />
        </Routes>
      </main>
    </div>
  );
}
