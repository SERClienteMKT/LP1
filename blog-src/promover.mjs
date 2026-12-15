#!/usr/bin/env node
// Leva um artigo aprovado da redação (blog-redacao/artigos/<slug>/) para a pasta do CMS (content/blog/).
// O frontmatter é convertido para os campos do painel (grupo "seo") e o H1 sai do corpo (o título vem do campo "titulo").
//
// Uso:
//   node blog-src/promover.mjs <slug> [<slug> ...]                 entra no CMS como rascunho (não aparece no site)
//   node blog-src/promover.mjs <slug> --publicar 2026-11-20        entra como publicado, com essa data
//   node blog-src/promover.mjs --todos                             todos com status "pronto" ou "revisado"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'blog-redacao/artigos');
const DEST = path.join(ROOT, 'content/blog');
const args = process.argv.slice(2);
const pi = args.indexOf('--publicar');
const dataPub = pi >= 0 ? args[pi + 1] : '';
if (pi >= 0 && !/^\d{4}-\d{2}-\d{2}$/.test(dataPub || '')) { console.error('Use --publicar AAAA-MM-DD'); process.exit(1); }

let slugs = args.filter((a, i) => !a.startsWith('--') && (pi < 0 || i !== pi + 1));
if (args.includes('--todos')) slugs = fs.readdirSync(SRC).filter(s => {
  const f = path.join(SRC, s, 'artigo.md');
  return fs.existsSync(f) && /^status:\s*(pronto|revisado)\s*$/m.test(fs.readFileSync(f, 'utf8'));
});
if (!slugs.length) { console.error('Informe o slug do artigo (ou --todos).'); process.exit(1); }

const SEO = ['title_seo', 'meta_description', 'palavra_chave'];
const q = v => JSON.stringify(String(v ?? ''));
fs.mkdirSync(DEST, { recursive: true });

for (const slug of slugs) {
  const src = path.join(SRC, slug, 'artigo.md');
  if (!fs.existsSync(src)) { console.error(`✗ ${slug}: não achei ${src}`); continue; }
  const raw = fs.readFileSync(src, 'utf8').replace(/\r/g, '');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) { console.error(`✗ ${slug}: sem frontmatter`); continue; }

  const fm = {};
  for (const line of m[1].split('\n')) {
    const k = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (k) fm[k[1]] = k[2].replace(/^("[^"]*")\s+#.*$/, '$1').trim().replace(/^"(.*)"$/, '$1').trim();
  }
  const out = [
    `titulo: ${q(fm.titulo)}`,
    `resumo: ${q(fm.resumo)}`,
    `pilar: ${({ 'metricas-cx': 'metricas', universidades: 'educacao' })[fm.pilar] || fm.pilar || 'ouvidoria'}`,
    `autor: ${q(fm.autor || 'Equipe S.E.R. Cliente')}`,
    `capa: ${q(fm.capa)}`,
    `publicado_em: ${q(dataPub || fm.publicado_em || '')}`,
    `atualizado_em: ${q(fm.atualizado_em || '')}`,
    `status: ${dataPub ? 'publicado' : 'rascunho'}`,
    'seo:',
    ...SEO.map(k => `  ${k}: ${q(fm[k])}`),
  ];
  // corpo sem o H1 (o painel usa o campo "titulo")
  const body = m[2].replace(/^# .*\n+/m, '');
  fs.writeFileSync(path.join(DEST, `${slug}.md`), `---\n${out.join('\n')}\n---\n\n${body.replace(/^\n+/, '')}`);
  const schema = path.join(SRC, slug, 'schema.json');
  if (fs.existsSync(schema)) fs.copyFileSync(schema, path.join(DEST, `${slug}.schema.json`));
  console.log(`✓ ${slug} → content/blog/${slug}.md (${dataPub ? 'publicado em ' + dataPub : 'rascunho'})`);
}
