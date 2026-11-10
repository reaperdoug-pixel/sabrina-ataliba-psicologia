// Junta os módulos de css/ em um único style.css (um pedido de rede em vez de 20).
// Uso: node scripts/build-css.mjs
// Edite sempre os arquivos em css/ e rode este script; style.css é gerado.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const main = readFileSync(join(root, 'css/main.css'), 'utf8');

const layerOrder = main.match(/@layer\s+[^;{]+;/);
if (!layerOrder) throw new Error('Declaração @layer não encontrada em css/main.css');

const imports = [...main.matchAll(/@import\s+url\(['"]?\.\/([^'")]+)['"]?\);/g)].map((m) => m[1]);
if (imports.length === 0) throw new Error('Nenhum @import encontrado em css/main.css');

const parts = imports.map((file) => {
  const css = readFileSync(join(root, 'css', file), 'utf8').replace(/\r\n/g, '\n').trim();
  if (/@import\s/.test(css)) throw new Error(`@import aninhado não suportado: css/${file}`);
  return `/* --- css/${file} --- */\n${css}`;
});

const header = [
  '/* ARQUIVO GERADO - não edite aqui.',
  '   Fonte: css/main.css e os módulos em css/.',
  '   Para atualizar: node scripts/build-css.mjs */',
].join('\n');

writeFileSync(join(root, 'style.css'), `${header}\n\n${layerOrder[0]}\n\n${parts.join('\n\n')}\n`);
console.log(`style.css gerado a partir de ${imports.length} módulos.`);
