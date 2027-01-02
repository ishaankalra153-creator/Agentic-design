import { useEffect, useState, useMemo } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Button, Tooltip, Command } from '../src';
import { ChevronIcon } from '../src/utils/icons';
import { Blueprint, cardArt } from './art';
import { useCopy } from './Code';
import { ArrowIcon, CodeIcon, CopyIcon, FileIcon, Logo, MenuIcon, MoonIcon, SearchIcon, SunIcon } from './icons';
import { Markdown } from './Markdown';
import { PatternGallery } from './Patterns';
import { previews } from './Previews';
import { pageMarkdown, pages, read, type Page } from './registry';
import { Toc } from './Toc';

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

const categoriesOf = (group: string) => [...new Set(pages.filter((p) => p.group === group && p.category).map((p) => p.category!))];
const componentPages = pages.filter((p) => p.group === 'Components' && p.category);
const categories = categoriesOf('Components');
const slugOf = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** The first paragraph of a page, used as its description. */
const summary = (page: Page) =>
  (read(page.source).split('\n\n').find((block) => block && !/^(#|<|---)/.test(block)) ?? '')
    .split('. ')[0]!.replace(/`/g, '').replace(/\.?$/, '.');

const destinations = [
  { to: '/get-started/install', title: 'Install', text: 'Add the package and render your first component.', art: cardArt.install },
  { to: '/get-started/how-it-works', title: 'How it works', text: 'Three token tiers, two themes, one styling model.', art: cardArt.how },
  { to: '/get-started/for-agents', title: 'For agents', text: 'Skill files and a Markdown copy of every page.', art: cardArt.agents },
  { to: '/foundations/color', title: 'Foundations', text: 'The rules behind colour, type, space and motion.', art: cardArt.color },
];

/** Component cards, grouped by the job they do. */
function Gallery({ group }: { group: string }) {
  return (
    <>
      {categoriesOf(group).map((category) => (
        <section key={category}>
          <div className="prose"><h2 id={slugOf(category)}>{category}</h2></div>
          <div className="gallery">
            {pages.filter((p) => p.group === group && p.category === category).map((p) => (
              <div key={p.path} className="tile-card">
                <div className="preview" aria-hidden="true" inert>{previews[p.path.split('/').pop()!]}</div>
                <div className="destination-text">
                  <Link to={p.path} className="stretched ds-focusable">{p.title}</Link>
                  <span>{summary(p)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function Home() {
  return (
    <>
      <div className="prose"><h2 id="where-to-go">Where to go</h2></div>
      <div className="destinations">
        {destinations.map((d) => (
          <div key={d.to} className="tile-card destination">
            <div className="art" aria-hidden="true">{d.art}</div>
            <div className="destination-text">
              <Link to={d.to} className="stretched ds-focusable">{d.title}</Link>
              <span>{d.text}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="prose"><h2 id="components">Components by job</h2></div>
      <div className="index">
        {categories.map((category) => (
          <div key={category}>
            <h3>{category}</h3>
            {componentPages.filter((p) => p.category === category).map((p) => <Link key={p.path} to={p.path} className="ds-focusable">{p.title}</Link>)}
          </div>
        ))}
      </div>
      <Blueprint />
    </>
  );
}

function PageView({ page, theme }: { page: Page; theme: string }) {
  const copy = useCopy();
  const [title, ...rest] = read(page.source).replace(/^---[\s\S]*?\n---\n/, '').split('\n');
  let body = rest.join('\n').trimStart();
  const end = body.indexOf('\n\n');
  const lead = /^[A-Za-z`_]/.test(body) ? body.slice(0, end) : '';
  if (lead) body = body.slice(end);
  const home = page.path === '/';
  // The introduction draws its own link cards in place of the Markdown list.
  if (home) body = body.split('## Where to go')[0]!;
  // The patterns overview shows live thumbnails in place of the Markdown list.
  if (page.path === '/patterns') body = body.split('## All patterns')[0]!;
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const md = home ? '/index.md' : `${page.path}.md`;
  return (
    <article data-wide={page.group === 'Patterns' || undefined}>
      <header className="page-header">
        <p className="eyebrow">{page.category ?? page.group}</p>
        <h1>{title!.replace(/^#\s*/, '')}</h1>
        {lead && <div className="lead"><Markdown theme={theme} text={lead} /></div>}
        <div className="page-actions">
          <Button variant="secondary" size="sm" iconStart={<CopyIcon />} onClick={() => copy(pageMarkdown(page), 'Page')}>Copy page</Button>
          <Tooltip content="View as Markdown">
            <Button variant="secondary" size="sm" className="icon-button" aria-label="View as Markdown" nativeButton={false} render={<a href={md} />}><FileIcon /></Button>
          </Tooltip>
        </div>
      </header>
      {body.trim() && <Markdown theme={theme} text={body} />}
      {page.path === '/patterns' && <PatternGallery />}
      {page.path === '/components' && <Gallery group="Components" />}
      {page.path === '/mobile' && <Gallery group="Mobile" />}
      {home && <Home />}
      <nav className="pager" aria-label="Pages">
        {previous && (
          <Link className="ds-focusable previous" to={previous.path}><span>Previous</span><strong>{previous.title}</strong></Link>
        )}
        {next && (
          <Link className="ds-focusable next" to={next.path}><span>Next</span><strong>{next.title} <ArrowIcon /></strong></Link>
        )}
      </nav>
    </article>
  );
}

/** Words people type that the page itself may not use. */
const aliases: Record<string, string> = { Steps: 'stepper wizard progress', 'Image view': 'image preview gallery lightbox', 'Segmented control': 'toggle switcher', 'Top bar': 'navigation header app bar', Kbd: 'keyboard shortcut key', Command: 'command palette search' };

/** The docs search is the library's own Command, so the site and the library cannot drift apart. */
function Search({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const navigate = useNavigate();
  const groups = useMemo(() => [...new Set(pages.map((p) => p.group))].map((group) => ({
    label: group,
    items: pages.filter((p) => p.group === group).map((p) => ({
      id: p.path,
      label: p.title,
      icon: <FileIcon />,
      path: p.category ?? p.group,
      keywords: `${aliases[p.title] ?? ''} ${read(p.source)}`,
      onSelect: () => navigate(p.path),
    })),
  })), [navigate]);
  return (
    <Command
      title="Search the docs"
      placeholder="Search components, foundations and guides"
      groups={groups}
      open={open}
      onOpenChange={setOpen}
      empty="No pages match your search."
      trigger={
        <Button variant="secondary" size="sm" className="search-trigger" aria-label="Search docs ⌘K">
          <SearchIcon /><span>Search docs</span><kbd aria-hidden="true">⌘K</kbd>
        </Button>
      }
    />
  );
}

/** One collapsible group of links. It opens by itself when it holds the current page. */
function NavGroup({ title, items, pathname }: { title: string; items: Page[]; pathname: string }) {
  const current = items.some((p) => p.path === pathname);
  const [open, setOpen] = useState(current);
  useEffect(() => { if (current) setOpen(true); }, [current]);
  const id = `nav-${slugOf(title)}`;
  return (
    <li>
      <button type="button" className="nav-group ds-focusable" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <ChevronIcon />{title}<span className="nav-count" aria-hidden="true">{items.length}</span>
      </button>
      <ul className="nav-children" id={id} hidden={!open}>
        {items.map((p) => <li key={p.path}><NavLink to={p.path} end className="ds-focusable">{p.title}</NavLink></li>)}
      </ul>
    </li>
  );
}

function SidebarNav({ pathname }: { pathname: string }) {
  return [...new Set(pages.map((p) => p.group))].map((group) => {
    const inGroup = pages.filter((p) => p.group === group);
    const link = (p: Page) => <li key={p.path}><NavLink to={p.path} end className="ds-focusable">{p.title}</NavLink></li>;
    return (
      <div className="nav-section" key={group}>
        <p className="nav-label">{group === 'Reference' ? 'More' : group}</p>
        <ul>
          {group === 'Reference'
            ? <NavGroup title="Reference" items={inGroup} pathname={pathname} />
            : inGroup.filter((p) => !p.category).map(link)}
          {categoriesOf(group).map((category) => (
            <NavGroup key={`${group}-${category}`} title={category} items={inGroup.filter((p) => p.category === category)} pathname={pathname} />
          ))}
        </ul>
      </div>
    );
  });
}

export function App() {
  const [theme, setTheme] = useTheme();
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
    const page = pages.find((p) => p.path === pathname);
    document.title = page ? `${page.title} · Agentic Design System` : 'Agentic Design System';
    document.querySelector('.sidebar a.active')?.scrollIntoView({ block: 'nearest' });
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        // While the pointer is over a live demo with its own ⌘K, the shortcut belongs to the demo.
        const demo = document.querySelector<HTMLIFrameElement>('iframe:hover')?.contentWindow;
        if (demo && !demo.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, cancelable: true }))) {
          event.preventDefault();
          demo.focus();
          return;
        }
        event.preventDefault();
        setSearching(true);
      }
      if (event.key === 'Escape') setMenu(false);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const dark = theme === 'dark';

  return (
    <div className="layout">
      <header className="topbar">
        <Button variant="ghost" size="sm" className="icon-button menu-button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><MenuIcon /></Button>
        <Link to="/" className="brand ds-focusable"><Logo />Agentic<span>Design System</span></Link>
        <Search open={searching} setOpen={setSearching} />
        <Tooltip content="Source on GitHub" side="bottom">
          <Button variant="ghost" size="sm" className="icon-button" aria-label="Source on GitHub" nativeButton={false} render={<a href="https://github.com/ishaankalra153-creator/Agentic-design" />}><CodeIcon /></Button>
        </Tooltip>
        <Tooltip content={dark ? 'Light theme' : 'Dark theme'} side="bottom">
          <Button variant="ghost" size="sm" className="icon-button theme-toggle" aria-label="Dark theme" aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
            {dark ? <MoonIcon /> : <SunIcon />}
          </Button>
        </Tooltip>
      </header>
      <nav className="sidebar" data-open={menu || undefined} aria-label="Documentation">
        <SidebarNav pathname={pathname} />
      </nav>
      <main>
        <Routes>
          {pages.map((page) => (
            <Route key={page.path} path={page.path} element={<PageView key={page.path} page={page} theme={theme} />} />
          ))}
          <Route path="*" element={<article><h1>Page not found</h1><Link to="/">Go to the introduction</Link></article>} />
        </Routes>
      </main>
      <Toc path={pathname} />
    </div>
  );
}
