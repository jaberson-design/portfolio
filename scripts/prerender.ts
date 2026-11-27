import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { projects, projectPath, projectTitle } from '../src/projects.ts';

const output = new URL('../dist/', import.meta.url);
const indexFile = new URL('index.html', output);
const shell = await readFile(indexFile, 'utf8');
const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
});

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

try {
  const { renderHomepage } = await vite.ssrLoadModule('/src/prerender.tsx');
  const homepage = shell.replace('<div id="root"></div>', () => `<div id="root">${renderHomepage()}</div>`);
  await writeFile(indexFile, homepage);
  await Promise.all(projects.map(async (project) => {
    const directory = new URL(projectPath(project).slice(1), output);
    const html = homepage
      .replace(/<title>.*?<\/title>/, () => `<title>${escape(projectTitle(project))}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(project.title));

    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), html);
  }));
} finally {
  await vite.close();
}
