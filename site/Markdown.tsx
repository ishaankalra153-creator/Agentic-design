import { useEffect, useId, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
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

export function Markdown({ text, theme }: { text: string; theme: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href = '', children }) => {
            if (href.startsWith('http')) return <a href={href}>{children}</a>;
            const route = routeFor(href);
            return route ? <Link to={route}>{children}</Link> : <span>{children}</span>;
          },
          table: ({ children }) => (
            <div className="table-scroll" tabIndex={0}>
              <table>{children}</table>
            </div>
          ),
          pre: ({ children, node }) => {
            const code = node?.children[0];
            if (code?.type === 'element' && String(code.properties.className).includes('language-mermaid')) {
              const chart = code.children[0]?.type === 'text' ? code.children[0].value : '';
              return <Mermaid chart={chart} theme={theme} />;
            }
            return <pre tabIndex={0}>{children}</pre>;
          },
        }}
      >
        {text.replace(/^---[\s\S]*?\n---\n/, '')}
      </ReactMarkdown>
    </div>
  );
}
