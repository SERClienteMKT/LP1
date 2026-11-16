// Login do painel do blog (Decap CMS) via GitHub OAuth — passo 1: redireciona para o GitHub.
// Variáveis na Vercel: GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET, CMS_SITE_URL (ex.: https://www.sercliente.com)
import crypto from 'node:crypto';

export default function handler(req, res) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) return res.status(500).send('Painel do blog não configurado: defina GITHUB_OAUTH_CLIENT_ID na Vercel.');

  const site = process.env.CMS_SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
  const state = crypto.randomBytes(16).toString('hex');
  res.setHeader('Set-Cookie', `cms_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);

  const url = new URL('https://github.com/login/oauth/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', `${site}/api/cms-callback`);
  url.searchParams.set('scope', process.env.GITHUB_OAUTH_SCOPE || 'repo');
  url.searchParams.set('state', state);
  res.writeHead(302, { Location: url.toString() });
  res.end();
}
