/** Exact "Works in" provider palette from frontend/src/data/mcpAgents.ts. */
export interface ProviderTheme {
  color: string;
  logo: string;
  palette: readonly [string, string, string, string, string];
}

export const PROVIDER_THEMES: Record<string, ProviderTheme> = {
  antigravity: {
    color: '#3D5CFF',
    logo: '/logos/antigravity-color.svg',
    palette: ['#000000', '#031738', '#3D5CFF', '#8CA4FF', '#FFFFFF'],
  },
  claude: {
    color: '#E07A57',
    logo: '/logos/claude-color.svg',
    palette: ['#000000', '#2A1009', '#E07A57', '#F7B79A', '#FFFFFF'],
  },
  cursor: {
    color: '#F5F2EE',
    logo: '/logos/cursor.svg',
    palette: ['#000000', '#16171C', '#8E95A8', '#F5F2EE', '#FFFFFF'],
  },
  codex: {
    color: '#34D399',
    logo: '/logos/codex-color.svg',
    palette: ['#000000', '#03231B', '#34D399', '#93F0CB', '#FFFFFF'],
  },
  lovable: {
    color: '#FF3B30',
    logo: '/logos/lovable-color.svg',
    palette: ['#000000', '#2B0508', '#FF3B30', '#FF9A8B', '#FFFFFF'],
  },
  advance: {
    color: '#FFC700',
    logo: '/favicon.svg',
    palette: ['#000000', '#291D00', '#FFC700', '#FFE680', '#FFFFFF'],
  },
};

/** Default Liquid Glass Control Center background (CliConnectBrandPanel DIRECT_CONNECT_COLORS). */
export const DEFAULT_PROVIDER_THEME: ProviderTheme = PROVIDER_THEMES.antigravity!;

export const SETUP_PAGE_CSP = [
  "default-src 'self'",
  "script-src 'self' https://www.gstatic.com https://*.googleapis.com",
  "style-src 'self'",
  "connect-src 'self' https://*.googleapis.com https://securetoken.googleapis.com",
  "img-src 'self' data:",
  "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ');

function escapeAttr(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;');
}

export interface SetupPageMeta {
  userCode: string | null;
  mode: 'automatic' | 'manual' | null;
  editor: string | null;
  editorLabel?: string | null;
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
  } | null;
}

/** Server-rendered Apple liquid glass shell; all state is rendered safely by setup.js via textContent. */
export function renderSetupHtml(meta: SetupPageMeta): string {
  const fb = meta.firebase;
  const theme = (meta.editor && PROVIDER_THEMES[meta.editor]) || DEFAULT_PROVIDER_THEME;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>Connect UI HUB MCP</title>
  <link rel="icon" href="/favicon.svg">
  <link rel="stylesheet" href="/api/cli/auth/setup.css">
  <script src="/api/cli/auth/setup.js" defer></script>
</head>
<body
  data-user-code="${escapeAttr(meta.userCode)}"
  data-mode="${escapeAttr(meta.mode)}"
  data-editor="${escapeAttr(meta.editor)}"
  data-editor-label="${escapeAttr(meta.editorLabel)}"
  data-provider-color="${escapeAttr(theme.color)}"
  data-provider-logo="${escapeAttr(theme.logo)}"
  data-provider-palette="${escapeAttr(JSON.stringify(theme.palette))}"
  data-firebase-api-key="${escapeAttr(fb?.apiKey)}"
  data-firebase-auth-domain="${escapeAttr(fb?.authDomain)}"
  data-firebase-project-id="${escapeAttr(fb?.projectId)}"
>
  <canvas id="flow" class="flow-canvas" aria-hidden="true"></canvas>
  <main class="cc" id="app" aria-live="polite">
    <header class="cc-status">
      <div class="cc-status-left"><span class="cc-status-dot"></span><span class="cc-status-brand">UI HUB</span><span class="cc-status-sub">MCP Control Center</span></div>
      <div class="cc-status-right"><span class="cc-code-chip" id="code-chip"></span><span class="cc-status-pill">MCP</span></div>
    </header>
    <div class="cc-stage" id="content"></div>
    <footer class="cc-footer"><span>Liquid Glass · UI HUB MCP</span><a class="cc-link" href="https://www.uihub.codes/dashboard/mcp" rel="noreferrer">Manage or revoke access</a></footer>
  </main>
</body>
</html>
`;
}

export const SETUP_PAGE_CSS = `
:root { color-scheme: dark; --accent: #3D5CFF; --text: #F8FAFC; --muted: rgba(232,240,255,.74); --line: rgba(255,255,255,.20); }
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; background: #000; color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Inter, sans-serif; -webkit-font-smoothing: antialiased; }
.flow-canvas { position: fixed; inset: 0; width: 100%; height: 100%; display: block; z-index: 0; background: radial-gradient(900px 620px at 22% 18%, rgba(61,92,255,.5), transparent 65%), radial-gradient(800px 600px at 80% 85%, rgba(140,164,255,.3), transparent 62%), #000; }
.cc { position: relative; z-index: 1; min-height: 100vh; width: min(680px, 100%); margin: 0 auto; padding: 24px 20px 28px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; }
.cc-status { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13px; font-weight: 620; letter-spacing: .01em; text-shadow: 0 1px 8px rgba(0,0,0,.35); }
.cc-status-left, .cc-status-right { display: flex; align-items: center; gap: 10px; }
.cc-status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px var(--accent); }
.cc-status-sub { color: var(--muted); font-weight: 500; }
.cc-status-pill, .cc-code-chip { display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid var(--line); background: rgba(255,255,255,.13); backdrop-filter: blur(22px) saturate(180%); -webkit-backdrop-filter: blur(22px) saturate(180%); box-shadow: inset 0 1px 0 rgba(255,255,255,.30); }
.cc-status-pill { padding: 5px 11px; font-size: 11px; letter-spacing: .12em; }
.cc-code-chip { padding: 6px 13px; font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .12em; }
.cc-stage { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 18px; }
.cc-main { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 18px; min-width: 0; }

/* Round Apple liquid glass surface: frosted lens, specular rim, pointer-following sheen. */
.cc-glass { position: relative; width: 100%; border-radius: 32px; padding: 28px 30px; display: flex; flex-direction: column; gap: 18px; background: linear-gradient(155deg, rgba(255,255,255,.17), rgba(255,255,255,.05) 52%, rgba(255,255,255,.10)); border: 1px solid rgba(255,255,255,.28); box-shadow: 0 30px 80px rgba(0,0,0,.46), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(255,255,255,.08), inset 0 0 30px rgba(255,255,255,.05); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); overflow: hidden; }
.cc-glass::before { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,.22), transparent 62%); opacity: .9; }
.cc-glass::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; border: 1px solid rgba(255,255,255,.12); mask-image: linear-gradient(180deg, #000, transparent 55%); -webkit-mask-image: linear-gradient(180deg, #000, transparent 55%); }
.cc-glass > * { position: relative; z-index: 1; margin: 0; }
.cc-label { font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.cc-title { font-size: clamp(22px, 3.2vw, 30px); font-weight: 680; letter-spacing: -.025em; line-height: 1.18; }
.cc-sub { color: var(--muted); font-size: 14px; line-height: 1.6; }
.cc-eyebrow { display: inline-flex; align-items: center; gap: 8px; align-self: center; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.10); font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.cc-step { display: inline-flex; align-items: center; gap: 9px; align-self: flex-start; font-size: 12px; font-weight: 620; color: var(--muted); letter-spacing: .04em; text-transform: uppercase; }
.cc-step b { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(255,255,255,.18); color: #fff; font-size: 11px; border: 1px solid rgba(255,255,255,.28); box-shadow: inset 0 1px 0 rgba(255,255,255,.45); }

/* Round liquid-glass segmented pill (inspired by Lightswind Segmented Control look only). */
.cc-segmented { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 999px; border: 1px solid rgba(255,255,255,.24); background: rgba(255,255,255,.08); box-shadow: inset 0 1px 3px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.18); }
.cc-seg { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 52px; padding: 10px 14px; border: 1px solid transparent; border-radius: 999px; cursor: pointer; color: var(--muted); background: transparent; text-align: center; transition: background .18s, color .18s, box-shadow .18s; }
.cc-seg:hover { color: var(--text); background: rgba(255,255,255,.08); }
.cc-seg.active { color: #fff; border-color: rgba(255,255,255,.30); background: linear-gradient(155deg, rgba(255,255,255,.28), rgba(255,255,255,.10)); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -1px 0 rgba(255,255,255,.10), 0 8px 22px rgba(0,0,0,.22), 0 0 22px color-mix(in srgb, var(--accent) 35%, transparent); }
.cc-seg-title { font-size: 14px; font-weight: 680; line-height: 1.2; }
.cc-seg-desc { font-size: 11px; line-height: 1.35; color: var(--muted); }

.cc-divider { height: 1px; width: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent); }
.cc-providers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.cc-provider { display: flex; flex-direction: column; align-items: center; gap: 11px; cursor: pointer; border: 1px solid rgba(255,255,255,.18); border-radius: 24px; padding: 18px 10px; color: var(--text); background: rgba(255,255,255,.08); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: inset 0 1px 0 rgba(255,255,255,.24); transition: transform .18s, border-color .18s, background .18s, box-shadow .18s; }
.cc-provider:hover { transform: translateY(-2px); background: rgba(255,255,255,.15); border-color: var(--provider-color, var(--accent)); }
.cc-provider.active { border-color: var(--provider-color, var(--accent)); background: rgba(255,255,255,.16); box-shadow: 0 0 24px color-mix(in srgb, var(--provider-color, var(--accent)) 40%, transparent), inset 0 1px 0 rgba(255,255,255,.4); }
.cc-provider-disc { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.28); box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 8px 18px rgba(0,0,0,.18); }
.cc-provider-disc img { width: 30px; height: 30px; object-fit: contain; }
.cc-provider-name { font-size: 13px; font-weight: 650; line-height: 1.25; text-align: center; }

.cc-hero { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; }
.cc-hero-logo { width: 74px; height: 74px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.30); box-shadow: 0 0 34px color-mix(in srgb, var(--accent) 45%, transparent), inset 0 1px 0 rgba(255,255,255,.5); }
.cc-hero-logo img { width: 38px; height: 38px; object-fit: contain; }
.cc-hero-copy { display: flex; flex-direction: column; align-items: center; gap: 8px; }

.cc-options { display: grid; gap: 12px; }
.cc-option { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; width: 100%; text-align: left; cursor: pointer; border-radius: 22px; padding: 17px 20px; color: var(--text); background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.20); box-shadow: inset 0 1px 0 rgba(255,255,255,.22); transition: background .18s, border-color .18s, transform .18s; }
.cc-option:hover { background: rgba(255,255,255,.17); border-color: var(--accent); transform: translateY(-1px); }
.cc-option-title { font-size: 15px; font-weight: 680; line-height: 1.3; }
.cc-option-desc { font-size: 12.5px; line-height: 1.5; color: var(--muted); }

.cc-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.cc-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; cursor: pointer; font: 640 14px/1.2 inherit; border-radius: 999px; padding: 12px 22px; border: 1px solid rgba(255,255,255,.26); color: #fff; white-space: nowrap; box-shadow: inset 0 1px 0 rgba(255,255,255,.30); transition: transform .15s, filter .15s, box-shadow .15s; }
.cc-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }
.cc-btn:disabled { opacity: .55; cursor: not-allowed; transform: none; }
.cc-btn.primary { background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #ffffff)); box-shadow: 0 12px 28px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(255,255,255,.45); border-color: transparent; }
.cc-btn.secondary { background: rgba(255,255,255,.12); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); }
.cc-btn.small { min-height: 38px; padding: 9px 16px; font-size: 12.5px; }
.cc-btn.centered { align-self: center; }
.cc-err { color: #FFC4C4; font-size: 13px; line-height: 1.5; padding: 12px 16px; border-radius: 18px; background: rgba(255,80,80,.14); border: 1px solid rgba(255,140,140,.30); }
.cc-ok { color: #B6F5D6; font-weight: 600; font-size: 13px; line-height: 1.55; }
.cc-steps { display: flex; flex-direction: column; gap: 10px; color: var(--muted); font-size: 13px; line-height: 1.55; }
pre.cc-pre { margin: 0; padding: 16px 18px; white-space: pre-wrap; word-break: break-word; background: rgba(0,0,0,.44); border: 1px solid rgba(255,255,255,.16); border-radius: 18px; font: 11.5px/1.65 ui-monospace, SFMono-Regular, Menlo, monospace; color: #E2ECFF; max-height: 240px; overflow: auto; }
.cc-session { align-self: center; display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.09); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); font-size: 12px; color: var(--muted); }
.cc-session img { width: 20px; height: 20px; object-fit: contain; }
.cc-footer { width: 100%; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 0 6px; font-size: 11px; color: var(--muted); }
.cc-link { color: var(--text); text-decoration: none; opacity: .85; }
.cc-link:hover { text-decoration: underline; }
@media (max-width: 560px) { .cc { padding: 18px 12px 24px; gap: 16px; } .cc-glass { padding: 22px 18px; border-radius: 28px; gap: 16px; } .cc-providers { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cc-actions .cc-btn { flex: 1 1 auto; } .cc-status-sub { display: none; } }
@media (prefers-reduced-motion: reduce) { .cc-seg, .cc-provider, .cc-option, .cc-btn { transition: none; } }
`;
export const SETUP_PAGE_JS = `
(function () {
  'use strict';
  var API = '/api/cli/auth';
  var body = document.body;
  var root = document.getElementById('content');
  var chip = document.getElementById('code-chip');
  var canvas = document.getElementById('flow');
  var CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var DEFAULT_PALETTE = ['#000000', '#031738', '#3D5CFF', '#8CA4FF', '#FFFFFF'];
  var PROVIDER_LOGOS = {
    antigravity: '/logos/antigravity-color.svg',
    claude: '/logos/claude-color.svg',
    cursor: '/logos/cursor.svg',
    codex: '/logos/codex-color.svg',
    lovable: '/logos/lovable-color.svg',
    advance: '/favicon.svg'
  };
  var PROVIDER_PALETTES = {
    antigravity: ['#000000', '#031738', '#3D5CFF', '#8CA4FF', '#FFFFFF'],
    claude: ['#000000', '#2A1009', '#E07A57', '#F7B79A', '#FFFFFF'],
    cursor: ['#000000', '#16171C', '#8E95A8', '#F5F2EE', '#FFFFFF'],
    codex: ['#000000', '#03231B', '#34D399', '#93F0CB', '#FFFFFF'],
    lovable: ['#000000', '#2B0508', '#FF3B30', '#FF9A8B', '#FFFFFF'],
    advance: ['#000000', '#291D00', '#FFC700', '#FFE680', '#FFFFFF']
  };
  var state = {
    mode: null, editor: null, dedicated: false, userCode: null,
    csrf: null, idToken: null, email: null, status: null,
    editors: [], firebase: null, mcpCreated: false, generated: null,
    busy: false, error: null, notice: null, connected: false
  };
  window.__flowColors = [];

  function applyTheme(palette, color) {
    if (color) document.documentElement.style.setProperty('--accent', color);
    var stops = Array.isArray(palette) && palette.length === 5 ? palette : DEFAULT_PALETTE;
    for (var i = 0; i < 5; i++) {
      var c = stops[i].replace('#', '');
      window.__flowColors[i] = [
        parseInt(c.slice(0, 2), 16) / 255,
        parseInt(c.slice(2, 4), 16) / 255,
        parseInt(c.slice(4, 6), 16) / 255
      ];
    }
  }
  try { applyTheme(JSON.parse(body.dataset.providerPalette || 'null'), body.dataset.providerColor); } catch (e) { applyTheme(null, body.dataset.providerColor); }

  function normalizeCode(raw) {
    if (!raw) return null;
    var compact = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (compact.length !== 8) return null;
    for (var i = 0; i < 8; i++) if (CODE_ALPHABET.indexOf(compact[i]) === -1) return null;
    return compact.slice(0, 4) + '-' + compact.slice(4);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function button(label, className, onClick, disabled) {
    var b = el('button', className, label);
    b.type = 'button';
    if (disabled) b.disabled = true;
    b.addEventListener('click', onClick);
    return b;
  }

  function moduleBox() { return el('section', 'cc-glass'); }

  function bindSpecular(box) {
    box.addEventListener('pointermove', function (ev) {
      var r = box.getBoundingClientRect();
      var x = Math.round(((ev.clientX - r.left) / (r.width || 1)) * 100);
      var y = Math.round(((ev.clientY - r.top) / (r.height || 1)) * 100);
      box.style.setProperty('--mx', Math.max(0, Math.min(100, x)) + '%');
      box.style.setProperty('--my', Math.max(0, Math.min(100, y)) + '%');
    });
  }

  function providerLogo(editor) {
    var img = el('img');
    img.src = PROVIDER_LOGOS[editor.id] || body.dataset.providerLogo || '/favicon.svg';
    img.alt = '';
    return img;
  }

  function moduleUrl() {
    var params = new URLSearchParams();
    if (state.userCode) params.set('user_code', state.userCode);
    if (state.mode) params.set('mode', state.mode);
    if (state.editor) params.set('editor', state.editor);
    return API + '/setup' + (state.dedicated && state.editor ? '/' + encodeURIComponent(state.editor) : '') + (params.toString() ? '?' + params.toString() : '');
  }

  function updateUrl() { window.history.replaceState(null, '', moduleUrl()); }

  function editorById(id) {
    for (var i = 0; i < state.editors.length; i++) if (state.editors[i].id === id) return state.editors[i];
    return null;
  }

  function redactCredential(text) { return String(text).replace(/uh_cli_[A-Za-z0-9._-]+/g, 'uh_cli_........'); }

  function showError(msg) { state.error = msg; state.notice = null; render(); }
  function showNotice(msg) { state.notice = msg; state.error = null; render(); }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Could not load sign-in library.')); };
      document.head.appendChild(s);
    });
  }

  async function ensureSignIn() {
    if (state.idToken) return state.idToken;
    var fb = state.firebase;
    if (!fb || !fb.apiKey) {
      var cfgRes = await fetch('/api/v1/config/firebase', { credentials: 'same-origin' });
      if (cfgRes.ok) {
        var cfg = await cfgRes.json();
        if (cfg && cfg.apiKey && cfg.authDomain && cfg.projectId) {
          state.firebase = { apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId };
          fb = state.firebase;
        }
      }
    }
    if (!fb || !fb.apiKey) throw new Error('Browser sign-in is not configured on this server.');
    if (!window.firebase) {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
      window.firebase.initializeApp({ apiKey: fb.apiKey, authDomain: fb.authDomain, projectId: fb.projectId });
    }
    var provider = new window.firebase.auth.GoogleAuthProvider();
    var cred = await window.firebase.auth().signInWithPopup(provider);
    state.idToken = await cred.user.getIdToken();
    state.email = cred.user.email || '';
    return state.idToken;
  }

  async function apiPost(path, payload, requireAuth) {
    if (!state.csrf) {
      var csrfRes = await fetch(API + '/csrf', { credentials: 'same-origin' });
      if (!csrfRes.ok) throw new Error('Could not start a secure browser session. Refresh the page.');
      state.csrf = (await csrfRes.json()).csrfToken;
    }
    var headers = { 'Content-Type': 'application/json', 'x-csrf-token': state.csrf };
    if (requireAuth) {
      var token = await ensureSignIn();
      headers.Authorization = 'Bearer ' + token;
    }
    var res = await fetch(API + path, {
      method: 'POST', credentials: 'same-origin', headers: headers, body: JSON.stringify(payload)
    });
    var data = {};
    try { data = await res.json(); } catch (e) { data = {}; }
    if (!res.ok) {
      if (data.error === 'csrf_rejected') state.csrf = null;
      throw new Error(data.message || 'Request failed (' + res.status + ').');
    }
    return data;
  }

  async function autoConnect() {
    if (!state.userCode) return showError('Open this page from your terminal to get a one-time code.');
    state.busy = true; state.error = null; render();
    try {
      await apiPost('/approve', { user_code: state.userCode }, true);
      state.status = 'approved'; state.connected = true;
    } catch (err) {
      state.error = err.message || 'Could not complete automatic connection.';
    } finally { state.busy = false; render(); }
  }

  async function generateMcp() {
    if (!state.userCode) return showError('Open this page from your terminal to get a one-time code.');
    if (!state.editor) return showError('Select your AI editor first.');
    state.busy = true; state.error = null; render();
    try {
      var data = await apiPost('/manual-config', { user_code: state.userCode, editor: state.editor }, true);
      state.generated = data; state.status = 'exchanged';
    } catch (err) {
      state.error = err.message || 'Could not generate MCP setup.';
    } finally { state.busy = false; render(); }
  }

  async function copyText(text, message) {
    try { await navigator.clipboard.writeText(text); showNotice(message); }
    catch (e) { showError('Clipboard access blocked. Select and copy the text manually.'); }
  }

  function stepPill(n, label) {
    var s = el('div', 'cc-step');
    s.appendChild(el('b', '', String(n)));
    s.appendChild(el('span', '', label));
    return s;
  }

  function renderModeToggles() {
    var box = moduleBox();
    bindSpecular(box);
    var heading = el('div', 'cc-hero-copy');
    heading.appendChild(el('h1', 'cc-title', 'Connect UI HUB MCP'));
    heading.appendChild(el('p', 'cc-sub', 'Choose how you want to set up your MCP connection.'));
    box.appendChild(heading);
    box.appendChild(el('div', 'cc-label', 'Layer 1 · Setup mode'));
    var seg = el('div', 'cc-segmented');
    seg.setAttribute('role', 'radiogroup');
    seg.setAttribute('aria-label', 'Setup mode');
    var auto = button('', 'cc-seg' + (state.mode === 'automatic' ? ' active' : ''), function () {
      state.mode = 'automatic'; state.dedicated = false; state.error = null; updateUrl(); render();
    });
    auto.setAttribute('role', 'radio');
    auto.setAttribute('aria-checked', state.mode === 'automatic' ? 'true' : 'false');
    auto.appendChild(el('span', 'cc-seg-title', 'Automatic'));
    auto.appendChild(el('span', 'cc-seg-desc', 'One confirmation · no copy or paste'));
    var manual = button('', 'cc-seg' + (state.mode === 'manual' ? ' active' : ''), function () {
      state.mode = 'manual'; state.dedicated = false; state.mcpCreated = false; state.generated = null; state.error = null; updateUrl(); render();
    });
    manual.setAttribute('role', 'radio');
    manual.setAttribute('aria-checked', state.mode === 'manual' ? 'true' : 'false');
    manual.appendChild(el('span', 'cc-seg-title', 'Manual'));
    manual.appendChild(el('span', 'cc-seg-desc', 'Choose your AI · generate MCP key'));
    seg.appendChild(auto); seg.appendChild(manual);
    box.appendChild(seg);
    return box;
  }

  function renderProviderGrid(redirectOnSelect) {
    var box = moduleBox();
    bindSpecular(box);
    box.appendChild(el('div', 'cc-label', redirectOnSelect ? 'Layer 2 · Choose your AI (opens its own page)' : 'Layer 2 · Choose your AI'));
    var grid = el('div', 'cc-providers');
    state.editors.forEach(function (ed) {
      var tile = button('', 'cc-provider' + (state.editor === ed.id ? ' active' : ''), function () {
        state.editor = ed.id; state.mcpCreated = false; state.generated = null; state.error = null;
        updateUrl();
        applyTheme(PROVIDER_PALETTES[ed.id] || null, ed.color || 'var(--accent)');
        if (redirectOnSelect) { state.dedicated = true; window.location.assign(moduleUrl()); return; }
        render();
      });
      tile.style.setProperty('--provider-color', ed.color || 'var(--accent)');
      var disc = el('div', 'cc-provider-disc');
      disc.appendChild(providerLogo(ed));
      tile.appendChild(disc);
      tile.appendChild(el('span', 'cc-provider-name', ed.label));
      grid.appendChild(tile);
    });
    box.appendChild(grid);
    return box;
  }

  function renderAutomatic(editor) {
    var box = moduleBox();
    bindSpecular(box);
    box.appendChild(stepPill(3, 'Connect ' + editor.label));
    if (state.connected) {
      box.appendChild(el('h2', 'cc-title', 'Connected to UI HUB'));
      box.appendChild(el('p', 'cc-sub', 'UI HUB MCP is approved for ' + editor.label + '. Your terminal is finishing the connection now.'));
      box.appendChild(el('p', 'cc-ok', 'Restart ' + editor.restartHint + ' to activate the connection.'));
    } else {
      box.appendChild(el('h2', 'cc-title', 'Connect UI HUB MCP to ' + editor.label));
      box.appendChild(el('p', 'cc-sub', 'One confirmation signs you in, authorizes this terminal, and writes the MCP config for ' + editor.label + '.'));
      var actions = el('div', 'cc-actions');
      actions.appendChild(button(state.busy ? 'Connecting...' : 'Confirm & Connect', 'cc-btn primary', autoConnect, state.busy));
      actions.appendChild(button('Change AI', 'cc-btn secondary', function () { state.editor = null; updateUrl(); render(); }, state.busy));
      box.appendChild(actions);
    }
    return box;
  }

  function renderProviderPage(editor) {
    var box = moduleBox();
    bindSpecular(box);
    var hero = el('div', 'cc-hero');
    var art = el('div', 'cc-hero-logo');
    art.appendChild(providerLogo(editor));
    hero.appendChild(art);
    var copy = el('div', 'cc-hero-copy');
    copy.appendChild(el('div', 'cc-eyebrow', 'AI-specific MCP setup'));
    copy.appendChild(el('h1', 'cc-title', 'Connect UI HUB MCP to ' + editor.label));
    copy.appendChild(el('p', 'cc-sub', editor.description + ' Target: ' + editor.configHint + '.'));
    hero.appendChild(copy);
    box.appendChild(hero);

    box.appendChild(button('← Back to Control Center', 'cc-btn secondary small centered', function () {
      state.dedicated = false; state.mode = 'manual'; state.editor = null;
      state.mcpCreated = false; state.generated = null; state.error = null;
      updateUrl(); render();
    }));
    box.appendChild(el('div', 'cc-divider'));

    if (state.status === 'exchanged' && !state.generated && !state.connected) {
      box.appendChild(el('p', 'cc-sub', 'This setup code was already used. Restart ui-hub mcp init in your terminal to get a new code.'));
      return box;
    }
    if (state.status === 'expired' || state.status === 'denied' || state.status === 'cancelled') {
      box.appendChild(el('p', 'cc-sub', 'This setup code is ' + state.status + '. Restart ui-hub mcp init in your terminal.'));
      return box;
    }
    if (!state.generated) {
      box.appendChild(stepPill(1, 'Create MCP key for ' + editor.label));
      if (!state.mcpCreated) {
        box.appendChild(button('Create MCP key', 'cc-btn primary centered', function () { state.mcpCreated = true; render(); }));
        box.appendChild(el('p', 'cc-sub', 'Choose how you want to create your MCP key for ' + editor.label + '.'));
      } else {
        var choices = el('div', 'cc-options');
        var autoOpt = button('', 'cc-option', function () { void autoConnect(); });
        autoOpt.appendChild(el('div', 'cc-option-title', '1) Automatic'));
        autoOpt.appendChild(el('div', 'cc-option-desc', 'Sign in once and let your terminal finish the connection. No copy or paste.'));
        var manualOpt = button('', 'cc-option', function () { void generateMcp(); });
        manualOpt.appendChild(el('div', 'cc-option-title', '2) Manual MCP key'));
        manualOpt.appendChild(el('div', 'cc-option-desc', 'Sign in, create a one-time revocable MCP key, then copy and paste it into your terminal.'));
        choices.appendChild(autoOpt); choices.appendChild(manualOpt);
        box.appendChild(choices);
        box.appendChild(el('div', 'cc-divider'));
        box.appendChild(el('p', 'cc-label', 'Example ' + editor.configHint));
        box.appendChild(el('pre', 'cc-pre', redactCredential(editor.placeholderConfig)));
      }
      return box;
    }

    var gen = state.generated;
    box.appendChild(stepPill(2, 'Copy MCP and paste into terminal'));
    var steps = el('div', 'cc-steps');
    steps.appendChild(el('div', '', '1) Copy MCP'));
    steps.appendChild(el('div', '', '2) Paste into your terminal and press Enter'));
    steps.appendChild(el('div', '', '3) Restart ' + (gen.restart_hint || editor.restartHint)));
    box.appendChild(steps);
    var previewText = typeof gen.config === 'string' ? gen.config : JSON.stringify(gen.config, null, 2);
    box.appendChild(el('pre', 'cc-pre', redactCredential(previewText)));
    var actions2 = el('div', 'cc-actions');
    actions2.appendChild(button('Copy MCP', 'cc-btn primary', function () {
      copyText(gen.apply_command, 'Copied! Paste into your terminal and press Enter to connect ' + editor.label + '.');
    }));
    actions2.appendChild(button('Copy config', 'cc-btn secondary', function () {
      copyText(typeof gen.config === 'string' ? gen.config : JSON.stringify(gen.config, null, 2), 'Copied ' + editor.configHint + ' config.');
    }));
    box.appendChild(actions2);
    return box;
  }

  function renderSessionStrip() {
    var editor = editorById(state.editor);
    var strip = el('div', 'cc-session');
    if (editor) strip.appendChild(providerLogo(editor));
    var status = state.connected ? 'Connected · MCP active'
      : state.generated ? 'MCP key ready · copy & paste'
      : state.userCode ? 'Code ' + state.userCode
      : 'Waiting for terminal code';
    strip.appendChild(el('span', '', (editor ? editor.label + ' · ' : '') + status));
    return strip;
  }

  function render() {
    root.textContent = '';
    chip.textContent = state.userCode ? 'Code ' + state.userCode : 'Ready';
    var main = el('div', 'cc-main');
    var editor = editorById(state.editor);
    if (state.dedicated && editor) {
      main.appendChild(renderProviderPage(editor));
    } else {
      if (state.error) main.appendChild(el('p', 'cc-err', state.error));
      if (state.notice) main.appendChild(el('p', 'cc-ok', state.notice));
      main.appendChild(renderModeToggles());
      if (state.mode === 'manual') main.appendChild(renderProviderGrid(true));
      else if (state.mode === 'automatic') {
        main.appendChild(renderProviderGrid(false));
        if (editor) main.appendChild(renderAutomatic(editor));
      }
      if (state.email) main.appendChild(el('div', 'cc-footer', 'Signed in as ' + state.email));
    }
    root.appendChild(main);
    root.appendChild(renderSessionStrip());
  }

  async function init() {
    var query = new URLSearchParams(window.location.search);
    state.userCode = normalizeCode(query.get('user_code')) || normalizeCode(body.dataset.userCode);
    var parts = window.location.pathname.split('/');
    var pathEditor = parts.length >= 6 && parts[1] === 'api' && parts[2] === 'cli' && parts[3] === 'auth' && parts[4] === 'setup' ? parts[5] : null;
    var qMode = query.get('mode');
    state.mode = qMode === 'manual' || qMode === 'automatic' ? qMode : (pathEditor ? 'manual' : (body.dataset.mode === 'manual' || body.dataset.mode === 'automatic' ? body.dataset.mode : null));
    state.editor = pathEditor || query.get('editor') || body.dataset.editor || null;
    state.dedicated = Boolean(pathEditor || (state.mode === 'manual' && state.editor));
    try {
      var metaRes = await fetch(API + '/setup/meta' + (state.userCode ? '?user_code=' + encodeURIComponent(state.userCode) : ''), { credentials: 'same-origin' });
      if (metaRes.ok) {
        var meta = await metaRes.json();
        state.editors = meta.editors || [];
        state.firebase = meta.firebase || null;
        state.status = meta.status || null;
        if (meta.user_code) state.userCode = meta.user_code;
      }
    } catch (e) { state.error = 'Could not load editor options. Refresh the page.'; }
    if (!editorById(state.editor)) { state.editor = null; state.dedicated = false; }
    var active = editorById(state.editor);
    if (active) applyTheme(PROVIDER_PALETTES[active.id] || null, active.color || body.dataset.providerColor);
    else try { applyTheme(JSON.parse(body.dataset.providerPalette || 'null'), body.dataset.providerColor); } catch (e) { /* default palette */ }
    updateUrl();
    render();
  }

  /* Exact AnimatedFlow WebGL shader from lightswind/animated-flow.tsx (Liquid Glass Control Center background). */
  startFlow();
  init();

  function startFlow() {
    if (!canvas) return;
    var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;
    var VERT = 'attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }';
    var FRAG = [
      'precision highp float;',
      'uniform vec2 u_resolution; uniform float u_time; uniform vec2 u_mouse;',
      'uniform float u_scale; uniform float u_warp; uniform float u_contrast;',
      'uniform float u_grain; uniform float u_vignette; uniform float u_angle;',
      'uniform vec3 u_color1; uniform vec3 u_color2; uniform vec3 u_color3; uniform vec3 u_color4; uniform vec3 u_color5;',
      'vec2 wp_hash2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453) * 2.0 - 1.0; }',
      'float wp_hash1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
      'float wp_noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
      'return mix(mix(dot(wp_hash2(i), f), dot(wp_hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),',
      'mix(dot(wp_hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(wp_hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y); }',
      'float wp_fbm(vec2 p) { float a = 0.55; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * wp_noise(p); p *= 2.05; a *= 0.45; } return s; }',
      'vec3 wp_pal(float t, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4) { t = clamp(t, 0.0, 1.0);',
      'vec3 c = mix(c0, c1, smoothstep(0.00, 0.35, t)); c = mix(c, c2, smoothstep(0.30, 0.65, t));',
      'c = mix(c, c3, smoothstep(0.60, 0.88, t)); c = mix(c, c4, smoothstep(0.85, 1.00, t)); return c; }',
      'void main() {',
      'vec2 res = max(u_resolution, vec2(1.0)); vec2 fc = vec2(gl_FragCoord.x, gl_FragCoord.y); vec2 uv = (fc - 0.5 * res) / res.y;',
      'float rad = u_angle * (3.14159265 / 180.0); mat2 rot = mat2(cos(rad), -sin(rad), sin(rad), cos(rad)); uv = rot * uv;',
      'float sc = u_scale * 0.82; float wa = u_warp * 0.75;',
      'vec2 mouseUV = (u_mouse - vec2(0.5, 0.5)) * vec2(res.x / res.y, 1.0); mouseUV = rot * mouseUV;',
      'float mouseDist = length(uv - mouseUV); float mouseInfluence = smoothstep(0.85, 0.0, mouseDist);',
      'vec2 mouseWarp = (uv - mouseUV) * mouseInfluence * 0.45;',
      'vec2 uvw = uv + mouseWarp + (u_mouse - vec2(0.5, 0.5)) * 0.4;',
      'float ts = u_time * 0.45;',
      'uvw += 0.07 * vec2(sin(ts + uv.y * 3.8 + uv.x * 2.1), cos(ts * 0.8 + uv.x * 3.8 - uv.y * 2.1));',
      'vec2 p = uvw * sc + vec2(15.4, 11.2);',
      'vec2 q = vec2(wp_fbm(p + vec2(0.0, 0.0)), wp_fbm(p + vec2(5.2, 1.3)));',
      'vec2 r = vec2(wp_fbm(p + wa * q + vec2(1.7, 9.2)), wp_fbm(p + wa * q + vec2(8.3, 2.8)));',
      'float f = wp_fbm(p + wa * r);',
      'float t = 0.42 + f * u_contrast * 1.85; float k = t - 0.78; if (k > 0.0) { t = 0.78 + k / (1.0 + k * 1.6); }',
      't = pow(clamp(t, 0.0, 1.0), 1.15);',
      'vec3 col = wp_pal(t, u_color1, u_color2, u_color3, u_color4, u_color5);',
      'float d = length(uv * vec2(0.78, 0.52));',
      'col *= mix(1.0, 1.0 - smoothstep(0.1, 1.25, d), clamp(u_vignette, 0.0, 1.0));',
      'float gs = 1500.0 / res.y; float g = wp_hash1(floor(fc * gs) + 37.0);',
      'col += (g - 0.5) * clamp(u_grain, 0.0, 1.0) * 0.34 * (0.22 + dot(col, vec3(0.333)));',
      'gl_FragColor = vec4(max(col, vec3(0.0)), 1.0); }'
    ].join(' ');
    function compile(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
      return s;
    }
    var vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    var pos = gl.getAttribLocation(prog, 'position'); gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    var u = {};
    ['resolution','time','mouse','scale','warp','contrast','grain','vignette','angle','color1','color2','color3','color4','color5'].forEach(function (k) { u[k] = gl.getUniformLocation(prog, 'u_' + k); });
    var mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    var rect = canvas.getBoundingClientRect();
    var start = performance.now();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      var w = Math.floor(canvas.clientWidth * dpr), h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
      rect = canvas.getBoundingClientRect();
    }
    function pointer(ev) {
      var cx = ev.touches ? (ev.touches[0] ? ev.touches[0].clientX : 0) : ev.clientX;
      var cy = ev.touches ? (ev.touches[0] ? ev.touches[0].clientY : 0) : ev.clientY;
      mouse.tx = Math.max(0, Math.min(1, (cx - rect.left) / (rect.width || 1)));
      mouse.ty = Math.max(0, Math.min(1, 1 - (cy - rect.top) / (rect.height || 1)));
    }
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', pointer, { passive: true });
    window.addEventListener('touchmove', pointer, { passive: true });
    resize();
    function frame(now) {
      var t = reduce ? 0 : (now - start) * 0.001 * 0.85;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      gl.uniform2f(u.resolution, canvas.width, canvas.height);
      gl.uniform1f(u.time, t);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.scale, 1.15); gl.uniform1f(u.warp, 2.6); gl.uniform1f(u.contrast, 1.35);
      gl.uniform1f(u.grain, 0.35); gl.uniform1f(u.vignette, 0.45); gl.uniform1f(u.angle, 12);
      var c = window.__flowColors.length === 5 ? window.__flowColors : DEFAULT_PALETTE.map(function (hex) {
        var n = parseInt(hex.slice(1), 16);
        return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
      });
      for (var i = 0; i < 5; i++) gl.uniform3f(u['color' + (i + 1)], c[i][0], c[i][1], c[i][2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
`;