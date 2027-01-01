import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { expand } from './expand.mjs';
import pages from './pages.json' with { type: 'json' };

/** Serves every page as Markdown, plus llms.txt and llms-full.txt. */
export function agentFiles(root: string): Plugin {
  const read = (path: string) => readFileSync(join(root, path), 'utf8');
  const file = (page: (typeof pages)[number]) => (page.path === '/' ? 'index.md' : `${page.path.slice(1)}.md`);
  const render = (page: (typeof pages)[number]) => expand(read(page.source), read, page.path === '/' ? pages : undefined);
  const all = () => {
    const files = new Map(pages.map((p) => [file(p), render(p)]));
    files.set('llms.txt', '# Agentic Design System\n\n' + pages.map((p) => `- [${p.group}: ${p.title}](/${file(p)})`).join('\n') + '\n');
    files.set('llms-full.txt', pages.map(render).join('\n\n---\n\n'));
    return files;
  };
  return {
    name: 'agent-files',
    generateBundle() {
      for (const [fileName, source] of all()) this.emitFile({ type: 'asset', fileName, source });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const body = all().get((req.url ?? '').split('?')[0]!.slice(1));
        if (body === undefined) return next();
        res.setHeader('content-type', 'text/plain; charset=utf-8');
        res.end(body);
      });
    },
  };
}
