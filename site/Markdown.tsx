import { useEffect, useId, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { Source, Example, TokenTable } from './blocks';
import { Screen } from './Screen';
import { Uses } from './Patterns';
import { Code } from './Code';
import { demos } from './pages/Foundations';
import { tokenDemos } from './pages/Tokens';
import { Playground } from './playgrounds';
import { routeFor } from './registry';

function Mermaid({ chart, theme }: { chart: string; theme: string }) {
  const id = useId().replace(/\W/g, '');
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let live = true;
    void import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: theme === 'dark' ? 'dark' : 'neutral', securityLevel: 'strict' });
      const result = await mermaid.render(`m${id}`, chart);
      if (live) setSvg(result.svg);
    });
    return () => {
      live = false;
    };
  }, [chart, theme, id]);
  return <div className="diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
}

const slug = (children: ReactNode) =>
  String(Array.isArray(children) ? children.join('') : children).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Text({ text, theme }: { text: string; theme: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href = '', children }) => {
          if (href.startsWith('http')) return <a href={href}>{children}</a>;
          const route = routeFor(href);
          return route ? <Link to={route}>{children}</Link> : <span>{children}</span>;
        },
        h2: ({ children }) => {
          const step = typeof children === 'string' ? /^Step (\d+)\. (.*)/.exec(children) : null;
          return (
            <h2 id={slug(children)} className={step ? 'step' : undefined}>
              {step ? <><span className="step-number">{step[1]}</span>{step[2]}</> : children}
            </h2>
          );
        },
        h3: ({ children }) => <h3 id={slug(children)}>{children}</h3>,
        table: ({ children }) => (
          <div className="table-scroll" tabIndex={0}>
            <table>{children}</table>
          </div>
        ),
        pre: ({ node }) => {
          const code = node?.children[0];
          if (code?.type !== 'element') return null;
          const source = code.children[0]?.type === 'text' ? code.children[0].value : '';
          return String(code.properties.className).includes('language-mermaid')
            ? <Mermaid chart={source} theme={theme} />
            : <Code code={source} language={String(code.properties.className ?? '').replace('language-', '') || undefined} />;
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

const MARKER = /<!-- (playground|example|tokens|demo|screen|source|uses): ([\w/-]+(?: desktop| phone| both)?) -->/g;

/** Markdown with live blocks where the source has markers. */
export function Markdown({ text, theme }: { text: string; theme: string }) {
  const parts = text.replace(/^---[\s\S]*?\n---\n/, '').split(MARKER);
  const out: ReactNode[] = [];
  let usage: ReactNode[] | undefined;
  for (let i = 0; i < parts.length; i += 3) {
    // Numbered steps are grouped so each one can carry its own rail.
    for (const [n, chunk] of parts[i]!.split(/^(?=## )/m).entries()) {
      const text = <Text key={`${i}-${n}`} text={chunk} theme={theme} />;
      // These sections get their own presentation: paired cards and do / don't tables.
      const kind = /^## When to use/.test(chunk) ? 'use' : /^## When not to use/.test(chunk) ? 'avoid' : /\| Do \| Don't \|/.test(chunk) ? 'dodont' : undefined;
      const node = /^## Step \d/.test(chunk)
        ? <section key={`s${i}-${n}`} className="step-section">{text}</section>
        : kind ? <section key={`g${i}-${n}`} className={`guide ${kind}`}>{text}</section> : text;
      if (kind === 'use') usage = [node];
      else if (kind === 'avoid' && usage) { out.push(<div key={`u${i}-${n}`} className="usage">{usage}{node}</div>); usage = undefined; }
      else out.push(node);
    }
    const kind = parts[i + 1];
    const id = parts[i + 2]!;
    const Demo = kind === 'demo' ? { ...demos, ...tokenDemos }[id] : undefined;
    if (Demo) out.push(<Demo key={id} />);
    if (kind === 'playground') out.push(<Playground key={id} name={id} />);
    if (kind === 'example') out.push(<Example key={id} id={id} />);
    if (kind === 'tokens') out.push(<TokenTable key={`t-${id}`} name={id} />);
    if (kind === 'screen') {
      const [slug, device] = id.split(' ') as [string, 'desktop' | 'phone' | 'both'];
      out.push(<Screen key={slug} slug={slug} device={device} />);
    }
    if (kind === 'uses') out.push(<Uses key={`b-${id}`} slug={id} />);
    if (kind === 'source') out.push(<Source key={`c-${id}`} slug={id} />);
  }
  return <div className="prose">{out}</div>;
}
