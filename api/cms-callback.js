// Login do painel do blog (Decap CMS) via GitHub OAuth — passo 2: troca o código pelo token
// e devolve para a janela do painel no formato que o Decap espera (postMessage).
export default async function handler(req, res) {
  const site = process.env.CMS_SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
  const { code, state } = req.query || {};
  const saved = ((req.headers.cookie || '').match(/(?:^|;\s*)cms_state=([a-f0-9]+)/) || [])[1];

  let status = 'error';
  let content = { message: 'Não foi possível entrar. Feche esta janela e tente de novo.' };

  if (!code || !state || !saved || saved !== state) {
    content = { message: 'Sessão de login expirada ou inválida. Tente entrar de novo.' };
  } else {
    try {
      const r = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
          client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
          code,
          redirect_uri: `${site}/api/cms-callback`,
        }),
      });
      const data = await r.json();
      if (data.access_token) { status = 'success'; content = { token: data.access_token, provider: 'github' }; }
      else content = { message: data.error_description || 'O GitHub recusou o login.' };
    } catch {
      content = { message: 'Falha ao falar com o GitHub. Tente novamente.' };
    }
  }

  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const js = v => JSON.stringify(v).replace(/</g, '\\u003c');
  res.setHeader('Set-Cookie', 'cms_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(`<!doctype html><meta charset="utf-8"><title>Entrando…</title><p style="font-family:sans-serif">Entrando no painel do blog…</p>
<script>
(function () {
  var origin = ${js(site)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(${js(message)}, origin);
    window.removeEventListener('message', receive);
  }
  window.addEventListener('message', receive);
  if (window.opener) window.opener.postMessage('authorizing:github', origin);
})();
</script>`);
}
