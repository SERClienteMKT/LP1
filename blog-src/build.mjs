#!/usr/bin/env node
// Gerador do blog S.E.R. Cliente — zero dependências.
// Lê artigos em Markdown com frontmatter e gera HTML estático no padrão visual da home.
//
// Uso:
//   node blog-src/build.mjs --out <pasta>            só artigos com status "publicado"
//   node blog-src/build.mjs --out <pasta> --drafts   inclui rascunhos (prévia)
//   node blog-src/build.mjs --out <pasta> --drafts --demo   + cards "em produção" do calendário
//   --src <pasta>  (padrão: blog-redacao/artigos) — cada artigo em <slug>/artigo.md ou <slug>.md
//
// Saída: <out>/blog/index.html, <out>/blog/<slug>/index.html, <out>/blog/assets/blog.css
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const OUT = path.resolve(opt('--out', ROOT));
const SRC = path.resolve(ROOT, opt('--src', 'blog-redacao/artigos'));
const DRAFTS = args.includes('--drafts');
const DEMO = args.includes('--demo');
const SITE = 'https://www.sercliente.com';

const CATS = {
  ouvidoria: { label: 'Ouvidoria', cls: '' },
  metricas: { label: 'Métricas de CX', cls: 'c-metricas' },
  saude: { label: 'Saúde', cls: 'c-saude' },
  rodovias: { label: 'Rodovias', cls: '' },
  educacao: { label: 'Educação', cls: 'c-metricas' },
  ia: { label: 'IA em CX', cls: 'c-metricas' },
  lideranca: { label: 'Liderança em CX', cls: 'c-lideranca' },
};
const AUTHORS = {
  'Daniela Fantinati': { img: '/fotos/dani-headshot.jpg', role: 'Fundadora e CEO da S.E.R. Cliente',
    bio: 'Mais de 20 anos conectando estratégia, cultura e resultados em Experiência do Cliente. Primeira brasileira reconhecida como CX Professional of the Year pela Centricity World Series.' },
  'Equipe S.E.R. Cliente': { img: '/fotos/logo-nav.svg', brand: true, role: 'Conteúdo S.E.R. Cliente',
    bio: 'A S.E.R. Cliente é uma plataforma brasileira de gestão de feedbacks e ouvidoria com IA, fundada por Daniela Fantinati.' },
};

// ───────── utilidades ─────────
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const fmtDate = d => { if (!d) return ''; const [y, m, dd] = String(d).split('-').map(Number); return `${dd} de ${MESES[m - 1]} de ${y}`; };
const icon = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  in: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.79h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42z"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 1 1 4.2 4.2l-2 2a1 1 0 0 1-1.4-1.4l2-2a1 1 0 1 0-1.4-1.4l-3.5 3.5a1 1 0 0 1-1.4 0zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 1 1-4.2-4.2l2-2a1 1 0 0 1 1.4 1.4l-2 2a1 1 0 1 0 1.4 1.4l3.5-3.5a1 1 0 0 1 1.4 0z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>',
};

// ───────── frontmatter ─────────
function parseDoc(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = {};
  if (!m) return { fm, body: raw };
  // YAML simples, cobrindo o que o Decap CMS grava: aspas simples/duplas, linhas dobradas,
  // blocos | e >, listas "- item" e listas [a, b].
  const unq = v => {
    if (/^".*"$/.test(v)) { try { return JSON.parse(v); } catch { return v.slice(1, -1); } }
    if (/^'.*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
    return v;
  };
  const lines = m[1].replace(/\r/g, '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const k = lines[i].match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (!k) continue;
    let v = k[2].trim();
    const cont = []; while (i + 1 < lines.length && /^(\s+|- )/.test(lines[i + 1])) cont.push(lines[++i]);
    if (/^[|>][-+]?$/.test(v)) v = cont.map(s => s.trim()).join(v[0] === '|' ? '\n' : ' ');
    else if (!v && cont.length && cont.every(s => /^\s*- /.test(s))) v = cont.map(s => unq(s.replace(/^\s*- /, '').trim()));
    else if (!v && cont.length && /^\s+[a-zA-Z_]+:/.test(cont[0])) {
      // objeto de um nível (ex.: o grupo "seo" do CMS): achata no frontmatter, sem sobrescrever campos de topo
      const sub = parseDoc(`---\n${cont.map(s => s.replace(/^\s{2}/, '')).join('\n')}\n---\n`).fm;
      for (const [sk, sv] of Object.entries(sub)) if (sv !== '' && fm[sk] === undefined) fm[sk] = sv;
      continue;
    }
    else if (v.startsWith('[')) { try { v = JSON.parse(v); } catch { v = v.slice(1, -1).split(',').map(s => unq(s.trim())); } }
    else {
      if (!/^["']/.test(v)) v = v.replace(/\s+#.*$/, '');
      if (cont.length) v = [v, ...cont.map(s => s.trim())].join(' ');
      v = unq(v.trim());
    }
    fm[k[1]] = v;
  }
  if (fm.publicado_em) fm.publicado_em = String(fm.publicado_em).slice(0, 10);
  if (fm.atualizado_em) fm.atualizado_em = String(fm.atualizado_em).slice(0, 10);
  return { fm, body: m[2] };
}

// ───────── inline markdown ─────────
function inline(s) {
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => {
    const ext = /^https?:\/\//.test(url) && !url.includes('sercliente.com');
    return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ''}>${txt}</a>`;
  });
  t = t.replace(/\*\*(.+?)\*\*(?!\*)/g, '<strong>$1</strong>').replace(/__([^_]+)__/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>').replace(/(^|[\s(])_([^_\s][^_]*?)_(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');
  return t.replace(/\\([\\`*_{}[\]()#+\-.!>|])/g, '$1');
}

// ───────── blocos ─────────
function toBlocks(md) {
  // o editor do CMS escapa colchetes e asteriscos em alguns casos: desfaz só nos marcadores que o gerador usa
  const lines = md.replace(/\r/g, '').replace(/^\\\[IMAGEM:(.*)\\\]$/gm, '[IMAGEM:$1]').replace(/^\*(\s)/gm, '-$1').replace(/^\+(\s)/gm, '-$1').split('\n');
  const blocks = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^<!--\s*CTA:\s*(.*?)\s*-->$/))) { const [tipo, texto, url] = m[1].split('|').map(s => s.trim()); blocks.push({ t: 'cta', tipo, texto, url }); i++; continue; }
    if (l.startsWith('<!--')) { while (i < lines.length && !lines[i].includes('-->')) i++; i++; continue; }
    if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { blocks.push({ t: 'h', n: m[1].length, text: m[2] }); i++; continue; }
    if (/^---+$/.test(l.trim())) { blocks.push({ t: 'hr' }); i++; continue; }
    if ((m = l.match(/^\[IMAGEM:\s*(.*)\]$/))) {
      const p = (m[1].match(/((?:fotos|lp\/assets)\/[^\s|]+\.(?:png|jpe?g|webp|svg))/) || [])[1];
      const alt = (m[1].match(/alt:\s*"([^"]+)"/) || [])[1] || '';
      blocks.push({ t: 'img', src: p ? '/' + p : '', alt }); i++; continue;
    }
    if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/))) { blocks.push({ t: 'img', src: m[2], alt: m[1] || m[3] || '' }); i++; continue; }
    if (l.startsWith('>')) { const q = []; while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^>\s?/, '')); blocks.push({ t: 'quote', text: q.join(' ') }); continue; }
    if (l.startsWith('|')) { const rows = []; while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]); blocks.push({ t: 'table', rows: rows.filter(r => !/^\|[\s:|-]+\|$/.test(r)).map(r => r.slice(1, -1).split('|').map(c => c.trim())) }); continue; }
    if (/^(\d+\.|-)\s/.test(l)) {
      const ord = /^\d+\./.test(l); const items = [];
      while (i < lines.length && /^(\d+\.|-)\s/.test(lines[i])) items.push(lines[i++].replace(/^(\d+\.|-)\s+/, ''));
      blocks.push({ t: 'list', ord, items }); continue;
    }
    const p = []; while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\||---|<!--|\[IMAGEM:|!\[|(\d+\.|-)\s)/.test(lines[i])) p.push(lines[i++]);
    if (!p.length) { i++; continue; }
    blocks.push({ t: 'p', text: p.join(' ') });
  }
  return blocks;
}

function render(blocks, fm) {
  const out = []; const toc = []; let title = fm.titulo || '';
  let lede = true, inFaq = false, faqOpen = false, cta = null, endBox = null, orgNote = '', updated = '';
  const closeFaq = () => { if (faqOpen) { out.push('</div></details>'); faqOpen = false; } if (inFaq) { out.push('</div>'); inFaq = false; } };
  const push = h => (endBox ? endBox.push(h) : out.push(h));
  for (const b of blocks) {
    if (b.t === 'h' && b.n === 1) { if (!title) title = b.text; continue; }
    if (b.t === 'cta') {
      if (b.tipo === 'cta-fim') { closeFaq(); endBox = []; endBox.url = b.url; continue; }
      cta = b; continue;
    }
    if (endBox && (b.t === 'hr')) { out.push(`<div class="cta-end rv">${endBox.join('\n')}</div>`); endBox = null; continue; }
    if (b.t === 'h' && b.n === 2) {
      closeFaq();
      if (endBox) { push(`<h2>${inline(b.text)}</h2>`); continue; }
      const id = slugify(b.text); toc.push({ id, text: b.text.replace(/\*\*/g, '') });
      out.push(`<h2 id="${id}">${inline(b.text)}</h2>`);
      if (/perguntas frequentes/i.test(b.text)) { out.push('<div class="faq">'); inFaq = true; }
      continue;
    }
    if (b.t === 'h' && b.n >= 3) {
      if (inFaq) { if (faqOpen) out.push('</div></details>'); out.push(`<details><summary>${inline(b.text)}</summary><div>`); faqOpen = true; continue; }
      push(`<h3 id="${slugify(b.text)}">${inline(b.text)}</h3>`); continue;
    }
    if (b.t === 'quote') {
      if (/^\*\*Resposta rápida:?\*\*/i.test(b.text)) { out.push(`<div class="quick"><p>${inline(b.text).replace(/<strong>Resposta rápida:?<\/strong>\s*/i, '<strong>Resposta rápida</strong>')}</p></div>`); continue; }
      if (cta) {
        const label = b.text.match(/\[([^\]]+)\]\([^)]+\)/);
        let txt = b.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '').replace(/\s*→\s*$/, '').trim();
        const btn = (label ? label[1] : 'Agendar demo').replace(/\s*→\s*$/, '');
        // link no meio da frase ("... numa [demonstração gratuita →](url)"): mantém o texto do link na frase
        if (label && txt && !/[.?!:…)]$/.test(txt.replace(/\*+$/, ''))) txt = b.text.replace(/\[([^\]]+)\]\([^)]+\)/g, (_, t) => t.replace(/\s*→\s*$/, '')).trim() + '.';
        const isQ = /\?\s*$/.test(txt) || txt.length < 70;
        out.push(`<div class="cta-inline${cta.tipo === 'cta-topo' ? ' dark' : ''} rv"><p>${inline(txt || cta.texto)}</p><a class="btn btn-sm" href="${esc(cta.url)}">${esc(isQ && label ? btn : 'Agendar demo gratuita')} ${icon.arrow}</a></div>`);
        cta = null; continue;
      }
      push(`<blockquote>${inline(b.text)}</blockquote>`); continue;
    }
    if (b.t === 'p') {
      if (/^\*Sobre a /.test(b.text)) { orgNote = b.text.replace(/^\*Sobre a S\.E\.R\. Cliente:\*\s*/, '').replace(/^./, c => c.toUpperCase()); continue; }
      if (/^\*Atualizado em/.test(b.text)) { updated = b.text.replace(/^\*|\*$/g, ''); continue; }
      if (inFaq && faqOpen) { out.push(`<p>${inline(b.text)}</p>`); continue; }
      const whole = b.text.match(/^\*\*((?:(?!\*\*).)+)\*\*$/);
      const btn = whole && whole[1].match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (btn) { push(`<p><a class="btn" href="${esc(btn[2])}">${esc(btn[1].replace(/\s*→\s*$/, ''))} ${icon.arrow}</a></p>`); continue; }
      if (whole) { push(`<p class="def">${inline(whole[1])}</p>`); continue; }
      if (/^\*[^*].*\*$/.test(b.text)) { push(`<p class="note">${inline(b.text.slice(1, -1))}</p>`); continue; }
      push(`<p${lede ? ' class="lede"' : ''}>${inline(b.text)}</p>`); lede = false; continue;
    }
    if (b.t === 'list') { const tag = b.ord ? 'ol' : 'ul'; const chk = !b.ord && b.items.every(it => /^\[[ xX]\]\s/.test(it)); push(`<${tag}${chk ? ' class="checklist"' : ''}>${b.items.map(it => `<li>${inline(chk ? it.replace(/^\[[ xX]\]\s+/, '') : it)}</li>`).join('')}</${tag}>`); continue; }
    if (b.t === 'table') {
      const [head, ...rows] = b.rows;
      push(`<div class="table rv"><table${/S\.E\.R\./.test(head[head.length - 1]) ? ' class="vs"' : ''}><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue;
    }
    if (b.t === 'img') { if (b.src) push(`<figure class="rv"><img src="${esc(b.src)}" alt="${esc(b.alt)}" loading="lazy"><figcaption>${esc(b.alt)}</figcaption></figure>`); continue; }
    if (b.t === 'hr') { closeFaq(); continue; }
  }
  closeFaq();
  if (endBox) out.push(`<div class="cta-end rv">${endBox.join('\n')}</div>`);
  return { html: out.join('\n'), toc, title, orgNote, updated };
}

// ───────── layout ─────────
const NAV = active => `<div class="progress" aria-hidden="true"></div>
<nav class="nav" aria-label="Principal">
  <a href="/" class="nav-logo" aria-label="S.E.R. Cliente — início"><img src="/fotos/Logo%20branco.png" alt="S.E.R. Cliente" height="44"></a>
  <div class="nav-links">
    <a href="/#sobre">Sobre</a><a href="/#metodo">Método</a><a href="/#diferenciais">Diferenciais</a><a href="/#plataforma">Plataforma</a><a href="/blog/"${active ? ' class="active"' : ''}>Blog</a>
  </div>
  <a href="/?utm_source=blog&amp;utm_medium=nav#contato" class="nav-cta">Agendar Demo Gratuita</a>
  <button class="nav-burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav-mobile"><span></span><span></span><span></span></button>
</nav>
<div class="nav-mobile" id="nav-mobile">
  <a href="/#sobre">Sobre</a><a href="/#metodo">Método</a><a href="/#diferenciais">Diferenciais</a><a href="/#plataforma">Plataforma</a><a href="/blog/">Blog</a>
  <a href="/?utm_source=blog&amp;utm_medium=nav#contato" class="nav-cta">Agendar Demo Gratuita</a>
</div>`;

const CTA_BANNER = camp => {
  const u = (p, c) => `${p}?utm_source=blog&amp;utm_medium=artigo&amp;utm_campaign=${camp}&amp;utm_content=${c}`;
  return `<section class="cta-banner"><div class="wrap rv">
  <span class="pill"><i>${icon.check}</i>Demonstração gratuita</span>
  <h2>Transforme a voz do cliente em <span class="g">gestão inteligente.</span></h2>
  <p>Veja na prática como a S.E.R. Cliente organiza manifestações, prazos e indicadores — da escuta à resolução.</p>
  <a class="btn" href="${u('/', 'banner')}#contato">Agendar Demo Gratuita ${icon.arrow}</a>
  <div class="segs"><a href="${u('/lp/saude/', 'banner')}">Ouvidoria em saúde</a><a href="${u('/lp/rodovias/', 'banner')}">Ouvidoria em rodovias</a><a href="${u('/lp/universidades/', 'banner')}">Ouvidoria em universidades</a></div>
</div></section>`;
};

const FOOTER = `<footer>
  <div class="footer-left">
    <img src="/fotos/logo_footer-preto.png" alt="S.E.R. Cliente" class="footer-logo" loading="lazy">
    <div class="footer-links"><a href="/politicas.html#privacidade">Políticas de privacidade</a><a href="/politicas.html#cookies">Política de cookies</a><a href="/politicas.html#termos">Termos de uso</a></div>
    <div class="footer-links"><a href="/lp/saude/">Ouvidoria para saúde</a><a href="/lp/rodovias/">Ouvidoria para rodovias</a><a href="/lp/universidades/">Ouvidoria para universidades</a><a href="/blog/">Blog</a></div>
  </div>
  <div class="footer-right">
    <div class="footer-social">
      <a href="https://www.instagram.com/ser.cliente" target="_blank" rel="noopener" aria-label="Instagram">${icon.ig}</a>
      <a href="https://www.facebook.com/profile.php?id=61566722090289" target="_blank" rel="noopener" aria-label="Facebook">${icon.fb}</a>
      <a href="https://www.linkedin.com/company/sercliente/" target="_blank" rel="noopener" aria-label="LinkedIn">${icon.in}</a>
    </div>
    <div class="footer-copy">© ${new Date().getFullYear()} S.E.R. Cliente. Todos os direitos reservados.</div>
  </div>
</footer>`;

const SCRIPT = `<script>
(()=>{const d=document,b=d.querySelector('.nav-burger'),m=d.getElementById('nav-mobile');
b&&b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)});
const pr=d.querySelector('.progress'),art=d.querySelector('.prose');
addEventListener('scroll',()=>{const el=art||d.body,r=el.getBoundingClientRect(),h=el.offsetHeight-innerHeight*.6;pr.style.setProperty('--p',Math.min(1,Math.max(0,-r.top/(h||1))))},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('.rv').forEach(el=>io.observe(el));
const links=[...d.querySelectorAll('.toc a')];
if(links.length){const hs=links.map(a=>d.getElementById(a.hash.slice(1)));
const t=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-20% 0px -70% 0px'});hs.forEach(h=>h&&t.observe(h))}
d.querySelectorAll('[data-copy]').forEach(x=>x.addEventListener('click',()=>{try{navigator.clipboard.writeText(location.href);x.title='Link copiado!'}catch(e){}}));
const fs=d.querySelectorAll('.filters button');fs.forEach(f=>f.addEventListener('click',()=>{fs.forEach(x=>x.setAttribute('aria-pressed',x===f));const c=f.dataset.cat;
d.querySelectorAll('[data-cat]').forEach(el=>{if(el.tagName!=='BUTTON')el.hidden=!(c==='all'||el.dataset.cat===c)})}));
})();
</script>`;

const head = ({ title, desc, url, schema, image, type = 'website', robots }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${robots ? `<meta name="robots" content="${robots}">\n` : ''}<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image || '/fotos/logo-ser-completo.png'}">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/fotos/logo-nav.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog/assets/blog.css">
${schema ? `<script type="application/ld+json">${schema}</script>` : ''}
</head>`;

const cover = (p, big) => `<div class="cover ${CATS[p.cat]?.cls || ''}">${p.capa ? `<img src="${esc(p.capa)}" alt="" loading="lazy">` : `<span class="glyph">S.E.R.</span>`}<b>${esc(CATS[p.cat]?.label || p.cat)}</b></div>`;
const cardHTML = p => p.soon
  ? `<div class="card soon rv" data-cat="${p.cat}">${cover(p)}<div class="card-body"><h3>${esc(p.title)}</h3><span class="more">Em produção</span></div></div>`
  : `<a class="card rv" data-cat="${p.cat}" href="/blog/${p.slug}/">${cover(p)}<div class="card-body"><h3>${esc(p.title)}</h3><p>${esc(p.resumo)}</p><div class="meta"><span>${fmtDate(p.date)}</span><span>${p.mins} min de leitura</span></div></div></a>`;

// ───────── carregar artigos ─────────
function loadPosts() {
  if (!fs.existsSync(SRC)) return [];
  const files = [];
  for (const e of fs.readdirSync(SRC, { withFileTypes: true })) {
    if (e.isDirectory() && fs.existsSync(path.join(SRC, e.name, 'artigo.md'))) files.push(path.join(SRC, e.name, 'artigo.md'));
    else if (e.isFile() && e.name.endsWith('.md')) files.push(path.join(SRC, e.name));
  }
  return files.map(f => {
    const { fm, body } = parseDoc(fs.readFileSync(f, 'utf8'));
    const words = body.split(/\s+/).length;
    const schemaFile = path.basename(f) === 'artigo.md' ? path.join(path.dirname(f), 'schema.json') : f.replace(/\.md$/, '.schema.json');
    return {
      file: f, fm, body, slug: fm.slug || slugify(path.basename(f) === 'artigo.md' ? path.basename(path.dirname(f)) : path.basename(f, '.md')),
      title: fm.titulo, resumo: fm.resumo || fm.meta_description, cat: fm.pilar || 'ouvidoria',
      date: fm.publicado_em || fm.atualizado_em, updated: fm.atualizado_em, author: fm.autor || 'Equipe S.E.R. Cliente',
      capa: fm.capa, status: fm.status, mins: Math.max(1, Math.round(words / 200)),
      schema: fs.existsSync(schemaFile) ? fs.readFileSync(schemaFile, 'utf8') : null,
    };
  }).filter(p => DRAFTS || p.status === 'publicado').sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function demoCards(existing) {
  const cal = path.join(ROOT, 'blog-redacao/calendario.md');
  if (!fs.existsSync(cal)) return [];
  const guess = t => /métrica|cx/i.test(t) ? 'metricas' : /saúde|hospitalar/i.test(t) ? 'saude' : /consultoria gratuita|board/i.test(t) ? 'lideranca' : 'ouvidoria';
  return [...fs.readFileSync(cal, 'utf8').matchAll(/^\| \d+ \| [A-Z]\d+ — (.+?) \|/gm)].map(m => m[1])
    .filter(t => !existing.some(p => p.title.toLowerCase().startsWith(t.toLowerCase().slice(0, 18))))
    .map(t => ({ soon: true, title: t, cat: guess(t) }));
}

// JSON-LD automático para artigos criados no CMS (sem schema.json próprio): BlogPosting + FAQPage
function autoSchema(p, url) {
  const strip = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '');
  const faq = []; let on = false, cur = null;
  for (const b of toBlocks(p.body)) {
    if (b.t === 'h' && b.n === 2) { on = /perguntas frequentes/i.test(b.text); continue; }
    if (!on) continue;
    if (b.t === 'h' && b.n >= 3) { cur = { q: strip(b.text), a: [] }; faq.push(cur); }
    else if (b.t === 'p' && cur) cur.a.push(strip(b.text));
    else if (b.t === 'hr' || b.t === 'cta') on = false;
  }
  const org = { '@type': 'Organization', name: 'S.E.R. Cliente', url: SITE + '/', logo: SITE + '/lp/assets/brand/ser-cliente-logo.png' };
  const graph = [{ '@type': 'BlogPosting', headline: p.title, description: p.resumo, inLanguage: 'pt-BR', mainEntityOfPage: url,
    datePublished: p.fm.publicado_em || p.updated, dateModified: p.updated || p.fm.publicado_em,
    author: p.author === 'Daniela Fantinati' ? { '@type': 'Person', name: 'Daniela Fantinati', jobTitle: 'Fundadora e CEO', worksFor: org } : org,
    publisher: org, ...(p.capa ? { image: SITE + p.capa } : {}) }];
  if (faq.length) graph.push({ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// ───────── páginas ─────────
function articlePage(p, all) {
  const r = render(toBlocks(p.body), p.fm);
  const a = AUTHORS[p.author] || AUTHORS['Equipe S.E.R. Cliente'];
  const url = `${SITE}/blog/${p.slug}/`;
  const share = encodeURIComponent(url);
  const camp = p.slug;
  let schema = p.schema;
  if (schema) schema = schema.replace(/"PREENCHER_NA_PUBLICACAO"/, JSON.stringify(p.fm.publicado_em || p.updated || ''));
  else schema = autoSchema(p, url);
  const related = all.filter(x => x !== p).slice(0, 3);
  const cat = CATS[p.cat]?.label || p.cat;
  return `${head({ title: p.fm.title_seo || `${p.title} | S.E.R. Cliente`, desc: p.fm.meta_description || p.resumo, url, schema, image: p.capa, type: 'article', robots: p.status === 'publicado' ? '' : 'noindex' })}
<body>
${NAV(true)}
<header class="hero art-hero on-dark"><div class="wrap">
  <nav aria-label="Você está em" class="fade"><ol class="crumbs"><li><a href="/">Início</a></li><li><a href="/blog/">Blog</a></li><li>${esc(cat)}</li></ol></nav>
  <h1 class="fade d1">${esc(r.title)}</h1>
  <p class="hero-sub fade d2">${esc(p.resumo)}</p>
  <div class="byline fade d3"><img src="${a.img}" alt=""${a.brand ? ' class="brand"' : ''}><div><div class="who">${esc(p.author)}</div><div class="meta"><span>${p.fm.publicado_em ? 'Publicado em ' + fmtDate(p.fm.publicado_em) : 'Atualizado em ' + fmtDate(p.updated)}</span><span>${p.mins} min de leitura</span></div></div></div>
</div></header>
<main class="art"><div class="wrap art-grid">
  <article class="prose">
${r.html}
    <div class="author rv"><img src="${a.img}" alt="${esc(p.author)}" loading="lazy"${a.brand ? ' class="brand"' : ''}><div><b>${esc(p.author)}</b><span>${esc(a.role)}</span><p>${r.orgNote ? inline(r.orgNote) : esc(a.bio)}</p></div></div>
    ${r.updated ? `<p class="note">${esc(r.updated)}</p>` : ''}
  </article>
  <aside class="side">
    <div class="toc"><h4>Neste artigo</h4><ol>${r.toc.map(t => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol></div>
    <div class="side-cta"><b>Veja a S.E.R. Cliente funcionando</b><p>SLA com alertas, causa-raiz e relatório de conformidade em 1 clique.</p><a class="btn btn-sm" href="/?utm_source=blog&amp;utm_medium=artigo&amp;utm_campaign=${camp}&amp;utm_content=sidebar#contato">Agendar demo ${icon.arrow}</a></div>
    <div class="share">Compartilhar
      <a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" target="_blank" rel="noopener" aria-label="Compartilhar no LinkedIn">${icon.in}</a>
      <a href="https://wa.me/?text=${share}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp">${icon.wa}</a>
      <button data-copy aria-label="Copiar link">${icon.link}</button>
    </div>
  </aside>
</div></main>
${related.length ? `<section class="related"><div class="wrap"><div class="sec-title"><h2>Continue <span class="l">lendo</span></h2><a class="btn btn-line btn-sm" href="/blog/">Ver todos os artigos</a></div><div class="grid">${related.map(cardHTML).join('')}</div></div></section>` : ''}
${CTA_BANNER(camp)}
${FOOTER}
${SCRIPT}
</body></html>`;
}

function indexPage(posts, extra) {
  const [feat, ...rest] = posts;
  const cats = [...new Set([...posts, ...extra].map(p => p.cat))];
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog S.E.R. Cliente', url: `${SITE}/blog/`, inLanguage: 'pt-BR',
    publisher: { '@type': 'Organization', name: 'S.E.R. Cliente', url: SITE + '/' },
    blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}/`, datePublished: p.date })) });
  return `${head({ title: 'Blog S.E.R. Cliente | Ouvidoria, CX e gestão de feedbacks', desc: 'Guias, comparativos e tendências sobre ouvidoria, métricas de experiência do cliente e gestão de feedbacks, por quem viveu a operação por dentro.', url: `${SITE}/blog/`, schema })}
<body>
${NAV(true)}
<header class="hero on-dark"><div class="wrap">
  <span class="pill fade"><i>${icon.check}</i>Blog S.E.R. Cliente</span>
  <h1 class="fade d1">Ouvidoria, CX e <span class="g">gestão de feedbacks</span> <span class="l">na prática.</span></h1>
  <p class="hero-sub fade d2">Guias, comparativos e tendências para quem transforma a voz do cliente em decisão — escritos por quem viveu a operação por dentro.</p>
  <div class="filters fade d3" role="group" aria-label="Filtrar por tema"><button data-cat="all" aria-pressed="true">Todos</button>${cats.map(c => `<button data-cat="${c}" aria-pressed="false">${esc(CATS[c]?.label || c)}</button>`).join('')}</div>
</div></header>
<main class="list"><div class="wrap">
${feat ? `<a class="feat rv" data-cat="${feat.cat}" href="/blog/${feat.slug}/">${cover(feat, true)}<div class="feat-body"><span class="tag">Destaque · ${esc(CATS[feat.cat]?.label || feat.cat)}</span><h2>${esc(feat.title)}</h2><p>${esc(feat.resumo)}</p><div class="meta"><span>${esc(feat.author)}</span><span>${fmtDate(feat.date)}</span><span>${feat.mins} min de leitura</span></div><span class="more">Ler artigo ${icon.arrow}</span></div></a>` : '<p class="empty">Os primeiros artigos chegam em breve.</p>'}
<div class="sec-title"><h2>Últimos <span class="l">artigos</span></h2></div>
<div class="grid">${[...rest, ...extra].map(cardHTML).join('') || '<p class="empty">Novos artigos toda semana.</p>'}</div>
</div></main>
${CTA_BANNER('blog-home')}
${FOOTER}
${SCRIPT}
</body></html>`;
}

// ───────── build ─────────
const posts = loadPosts();
const extra = DEMO ? demoCards(posts) : [];
const blogDir = path.join(OUT, 'blog');
fs.mkdirSync(path.join(blogDir, 'assets'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'blog-src/blog.css'), path.join(blogDir, 'assets/blog.css'));
// imagens enviadas pelo CMS (media_folder content/blog/imagens → /blog/imagens)
const media = path.join(SRC, 'imagens');
if (fs.existsSync(media)) fs.cpSync(media, path.join(blogDir, 'imagens'), { recursive: true });
// sem artigo publicado, a página /blog/ não é criada: o site continua igual até o primeiro post
if (!posts.length && !DEMO) { console.log('Nenhum artigo publicado: /blog/ não foi gerado (só o CSS do painel).'); process.exit(0); }
fs.writeFileSync(path.join(blogDir, 'index.html'), indexPage(posts, extra));
for (const p of posts) {
  fs.mkdirSync(path.join(blogDir, p.slug), { recursive: true });
  fs.writeFileSync(path.join(blogDir, p.slug, 'index.html'), articlePage(p, posts.concat(extra.slice(0, 3))));
}
console.log(`Blog gerado em ${blogDir}: ${posts.length} artigo(s)${extra.length ? ` + ${extra.length} card(s) de prévia` : ''}.`);
