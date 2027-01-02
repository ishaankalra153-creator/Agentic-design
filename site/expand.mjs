/**
 * Turns a docs source into standalone Markdown: example and token markers are replaced
 * with their content. Shared by the site ("Copy page") and the build (.md endpoints).
 */
export function tokenRows(json) {
  const rows = [];
  const walk = (node, path) => {
    if ('$value' in node) rows.push([`--ds-${path.join('-')}`, String(node.$value).replace(/^\{(.*)\}$/, '$1')]);
    else for (const [key, child] of Object.entries(node)) if (!key.startsWith('$')) walk(child, [...path, key]);
  };
  walk(json, []);
  return rows;
}

export function expand(text, read, pages) {
  let out = text
    .replace(/<!-- (?:playground|demo): [\w-]+ -->\n*/g, '')
    .replace(/<!-- example: ([\w/-]+) -->/g, (_, id) => {
      const code = read(`site/examples/${id}.tsx`).replace(/'\.\.\/\.\.\/\.\.\/src'/g, "'agentic-design'");
      return '```tsx\n' + code.trimEnd() + '\n```';
    })
    .replace(/<!-- screen: ([\w-]+) \w+ -->/g, (_, slug) => `Live preview: /preview/${slug}`)
    .replace(/<!-- uses: ([\w-]+) -->/g, (_, slug) => (read(`site/examples/patterns/${slug}.tsx`).match(/import \{([^}]+)\} from '\.\.\/\.\.\/\.\.\/src';/)?.[1] ?? '')
      .split(',').map((n) => n.trim()).filter((n) => n && !/Icon$|^use|^type /.test(n)).map((n) => `- \`${n}\``).join('\n'))
    .replace(/<!-- source: ([\w-]+) -->/g, (_, slug) => {
      const files = [`${slug}.tsx`, `${slug}.css`];
      if (read(`site/examples/patterns/${slug}.tsx`).includes("'./shared/scenes'")) files.push('shared/scenes.tsx');
      return files.map((file) => {
        const code = read(`site/examples/patterns/${file}`).replace(/'(\.\.\/)+src'/g, "'agentic-design'").trimEnd();
        return `\`${file}\`\n\n\`\`\`${file.split('.').pop()}\n${code}\n\`\`\``;
      }).join('\n\n');
    })
    .replace(/<!-- tokens: ([\w-]+) -->/g, (_, name) => {
      const rows = tokenRows(JSON.parse(read(`tokens/component/${name}.json`)));
      return '| Variable | Points to |\n| --- | --- |\n' + rows.map(([n, v]) => `| \`${n}\` | \`${v}\` |`).join('\n');
    });
  if (pages) out += '\n## Components\n\n' + pages.filter((p) => p.category).map((p) => `- [${p.title}](${p.path}.md)`).join('\n') + '\n';
  return out;
}
