import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Button, Card, CardDescription, CardTitle, Input, Switch } from '../src';
import { Markdown } from './Markdown';
import { ComponentDemo } from './pages/ComponentDemo';
import { foundationViews } from './pages/Foundations';
import { components, markdown, pages, type Page } from './registry';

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

function Home() {
  return (
    <>
      <h1>Agentic Design System</h1>
      <p className="lead">Tokens first, then components on Base UI. Written for people and coding agents.</p>
      <div className="grid">
        {components.map((name) => (
          <Link key={name} to={`/components/${name.toLowerCase()}`} className="card-link ds-focusable">
            <Card>
              <CardTitle as="h2">{name}</CardTitle>
              <CardDescription>{markdown(`.agents/skills/design-system/references/components/${name.toLowerCase()}.md`).split('\n')[2]}</CardDescription>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}

function PageView({ page, theme }: { page: Page; theme: string }) {
  if (page.view === 'home') return <Home />;
  const text = markdown(page.source!);
  if (page.view === 'component') {
    const split = text.indexOf('## When to use');
    return (
      <>
        <Markdown theme={theme} text={text.slice(0, split)} />
        <ComponentDemo name={page.title.toLowerCase()} />
        <Markdown theme={theme} text={text.slice(split)} />
      </>
    );
  }
  const Foundation = page.view ? foundationViews[page.view] : undefined;
  return (
    <>
      <Markdown theme={theme} text={text} />
      {Foundation && <div className="prose"><Foundation /></div>}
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
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => search.current?.querySelector('input')?.focus());
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const matches = pages.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));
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
            <Route key={page.path} path={page.path} element={<PageView page={page} theme={theme} />} />
          ))}
          <Route path="*" element={<><h1>Page not found</h1><Link to="/">Go to the introduction</Link></>} />
        </Routes>
      </main>
    </div>
  );
}
