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
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
  } | null;
}

/** Server-rendered Apple liquid glass shell; all state is rendered safely by setup.js via textContent. */
export function renderSetupHtml(meta: SetupPageMeta): string {
  const fb = meta.firebase;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>Connect UI HUB MCP</title>
  <link rel="stylesheet" href="/api/cli/auth/setup.css">
  <script src="/api/cli/auth/setup.js" defer></script>
</head>
<body
  data-user-code="${escapeAttr(meta.userCode)}"
  data-mode="${escapeAttr(meta.mode)}"
  data-editor="${escapeAttr(meta.editor)}"
  data-firebase-api-key="${escapeAttr(fb?.apiKey)}"
  data-firebase-auth-domain="${escapeAttr(fb?.authDomain)}"
  data-firebase-project-id="${escapeAttr(fb?.projectId)}"
>
  <main class="scene" id="app" aria-live="polite">
    <div class="glass">
      <div class="brand">UI HUB</div>
      <h1>Connect your AI editor</h1>
      <p class="subtitle">Choose how to connect UI HUB MCP to your editor.</p>
      <div id="content"></div>
    </div>
  </main>
</body>
</html>
`;
}

export const SETUP_PAGE_CSS = `
:root { color-scheme: dark; --glass: rgba(22, 30, 58, 0.58); --line: rgba(255,255,255,0.14); --blue: #3D5CFF; --cyan: #38BDF8; --green: #34D399; --text: #F8FAFC; --muted: #A5B4CF; }
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; background: #070B1A; color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif; }
.scene { min-height: 100vh; display: grid; place-items: center; padding: 32px 18px; background: radial-gradient(1100px 700px at 18% 12%, rgba(61,92,255,.42), transparent 60%), radial-gradient(900px 650px at 85% 88%, rgba(56,189,248,.26), transparent 62%), #070B1A; }
.glass { width: min(760px, 100%); padding: 34px 32px; border-radius: 28px; background: var(--glass); border: 1px solid var(--line); box-shadow: 0 24px 80px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.16); backdrop-filter: blur(28px) saturate(160%); -webkit-backdrop-filter: blur(28px) saturate(160%); }
.brand { font-size: 12px; letter-spacing: .18em; font-weight: 700; color: var(--cyan); margin-bottom: 10px; }
h1 { margin: 0 0 8px; font-size: clamp(24px, 4vw, 34px); letter-spacing: -.02em; font-weight: 650; }
.subtitle { margin: 0 0 24px; color: var(--muted); font-size: 15px; }
.code-chip { display: inline-block; font: 600 13px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .12em; padding: 6px 12px; border-radius: 999px; background: rgba(56,189,248,.14); border: 1px solid rgba(56,189,248,.32); color: var(--cyan); margin-bottom: 20px; }
.options { display: grid; gap: 10px; margin: 0 0 22px; }
.option, .tile { text-align: left; cursor: pointer; color: var(--text); background: rgba(255,255,255,.06); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; transition: background .18s, border-color .18s, transform .18s; }
.option:hover, .tile:hover { background: rgba(255,255,255,.12); border-color: rgba(56,189,248,.5); transform: translateY(-1px); }
.option.active, .tile.active { background: rgba(61,92,255,.24); border-color: rgba(56,189,248,.65); }
.option-title { font-size: 15px; font-weight: 650; margin-bottom: 4px; }
.option-desc { font-size: 13px; color: var(--muted); }
.section-label { font-size: 12px; font-weight: 650; letter-spacing: .12em; text-transform: uppercase; color: var(--cyan); margin: 0 0 12px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-bottom: 22px; }
.tile-title { font-size: 14px; font-weight: 620; }
.tile-hint { font-size: 12px; color: var(--muted); margin-top: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
.card { background: rgba(255,255,255,.06); border: 1px solid var(--line); border-radius: 18px; padding: 18px; margin: 14px 0; }
.card h2 { margin: 0 0 8px; font-size: 17px; }
.card p { margin: 0 0 12px; color: var(--muted); font-size: 14px; line-height: 1.5; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
button.primary, button.secondary { cursor: pointer; font: 600 14px/1 inherit; border-radius: 999px; padding: 12px 20px; border: 1px solid transparent; transition: transform .15s, filter .15s; }
button.primary { color: #fff; background: linear-gradient(135deg, var(--blue), #2563EB); box-shadow: 0 8px 24px rgba(61,92,255,.38); }
button.secondary { color: var(--text); background: rgba(255,255,255,.08); border-color: var(--line); }
button.primary:hover, button.secondary:hover { filter: brightness(1.12); transform: translateY(-1px); }
button:disabled { opacity: .55; cursor: not-allowed; transform: none; }
pre { white-space: pre-wrap; word-break: break-word; background: rgba(3,7,18,.62); border: 1px solid var(--line); border-radius: 12px; padding: 14px; font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; color: #D8E6FF; overflow-x: auto; }
.meta { font-size: 12px; color: var(--muted); margin-top: 10px; }
.ok { color: var(--green); font-weight: 620; }
.err { color: #FCA5A5; font-size: 14px; margin: 10px 0; }
.link { color: var(--cyan); text-decoration: none; }
.link:hover { text-decoration: underline; }
.step { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); margin-right: 14px; }
.step b { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: rgba(56,189,248,.18); color: var(--cyan); font-size: 11px; }
@media (max-width: 520px) { .glass { padding: 24px 18px; border-radius: 22px; } }
`;
export const SETUP_PAGE_JS = `
(function () {
  'use strict';
  var API = '/api/cli/auth';
  var body = document.body;
  var root = document.getElementById('content');
  var CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var state = {
    mode: null,
    editor: null,
    userCode: null,
    csrf: null,
    idToken: null,
    email: null,
    status: null,
    editors: [],
    firebase: null,
    mcpCreated: false,
    generated: null,
    busy: false,
    error: null,
    notice: null,
    connected: false
  };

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

  function updateUrl() {
    var params = new URLSearchParams();
    if (state.userCode) params.set('user_code', state.userCode);
    if (state.mode) params.set('mode', state.mode);
    if (state.editor) params.set('editor', state.editor);
    var q = params.toString();
    window.history.replaceState(null, '', API + '/setup' + (q ? '?' + q : ''));
  }

  function editorById(id) {
    for (var i = 0; i < state.editors.length; i++) if (state.editors[i].id === id) return state.editors[i];
    return null;
  }

  function redactCredential(text) {
    return String(text).replace(/uh_cli_[A-Za-z0-9._-]+/g, 'uh_cli_........');
  }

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
      method: 'POST',
      credentials: 'same-origin',
      headers: headers,
      body: JSON.stringify(payload)
    });
    var data = {};
    try { data = await res.json(); } catch (e) { data = {}; }
    if (!res.ok) {
      if (data.error === 'csrf_rejected') { state.csrf = null; }
      throw new Error(data.message || 'Request failed (' + res.status + ').');
    }
    return data;
  }

  async function autoConnect() {
    if (!state.userCode) return showError('Open this page from your terminal to get a one-time code.');
    state.busy = true; state.error = null; render();
    try {
      await apiPost('/approve', { user_code: state.userCode }, true);
      state.status = 'approved';
      state.connected = true;
    } catch (err) {
      state.error = err.message || 'Could not complete automatic connection.';
    } finally {
      state.busy = false;
      render();
    }
  }

  async function generateMcp() {
    if (!state.userCode) return showError('Open this page from your terminal to get a one-time code.');
    if (!state.editor) return showError('Select your AI editor first.');
    state.busy = true; state.error = null; render();
    try {
      var data = await apiPost('/manual-config', { user_code: state.userCode, editor: state.editor }, true);
      state.generated = data;
      state.status = 'exchanged';
    } catch (err) {
      state.error = err.message || 'Could not generate MCP setup.';
    } finally {
      state.busy = false;
      render();
    }
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      showNotice(message);
    } catch (e) {
      showError('Clipboard access blocked. Select and copy the text manually.');
    }
  }

  function renderOptionButtons() {
    var wrap = el('div', 'options');
    wrap.appendChild(el('div', 'section-label', 'Choose setup mode'));
    var automatic = el('div', 'option' + (state.mode === 'automatic' ? ' active' : ''));
    automatic.appendChild(el('div', 'option-title', '1) Automatic'));
    automatic.appendChild(el('div', 'option-desc', 'Select your AI editor, confirm once, and connect automatically.'));
    automatic.addEventListener('click', function () { state.mode = 'automatic'; state.error = null; updateUrl(); render(); });
    var manual = el('div', 'option' + (state.mode === 'manual' ? ' active' : ''));
    manual.appendChild(el('div', 'option-title', '2) Manual'));
    manual.appendChild(el('div', 'option-desc', 'Select your AI editor, generate MCP here, then copy and paste into your terminal.'));
    manual.addEventListener('click', function () { state.mode = 'manual'; state.error = null; updateUrl(); render(); });
    wrap.appendChild(automatic);
    wrap.appendChild(manual);
    return wrap;
  }

  function renderEditorGrid() {
    var wrap = el('div');
    wrap.appendChild(el('div', 'section-label', 'Select your AI editor'));
    var grid = el('div', 'grid');
    state.editors.forEach(function (ed) {
      var tile = el('div', 'tile' + (state.editor === ed.id ? ' active' : ''));
      tile.appendChild(el('div', 'tile-title', ed.label));
      tile.appendChild(el('div', 'tile-hint', ed.configHint));
      tile.addEventListener('click', function () {
        state.editor = ed.id;
        state.mcpCreated = false;
        state.generated = null;
        state.error = null;
        updateUrl();
        render();
      });
      grid.appendChild(tile);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  function renderAutomatic(editor) {
    var card = el('div', 'card');
    if (state.connected) {
      card.appendChild(el('h2', '', 'Connected to UI HUB'));
      card.appendChild(el('p', '', 'UI HUB MCP is approved for ' + editor.label + '. Your terminal is finishing the connection now.'));
      card.appendChild(el('p', 'ok', 'Restart ' + editor.restartHint + ' to activate the connection.'));
    } else {
      card.appendChild(el('h2', '', 'Connect UI HUB MCP to ' + editor.label + ' automatically?'));
      card.appendChild(el('p', '', 'One confirmation signs you in, authorizes this terminal, and writes the MCP config for ' + editor.label + '.'));
      var actions = el('div', 'actions');
      actions.appendChild(button(state.busy ? 'Connecting...' : 'Confirm & Connect', 'primary', autoConnect, state.busy));
      actions.appendChild(button('Change editor', 'secondary', function () { state.editor = null; updateUrl(); render(); }, state.busy));
      card.appendChild(actions);
    }
    return card;
  }

  function renderManual(editor) {
    var card = el('div', 'card');
    card.appendChild(el('h2', '', 'Connect UI HUB MCP to ' + editor.label));
    card.appendChild(el('p', '', editor.description + ' Target: ' + editor.configHint + '.'));

    if (!state.generated) {
      var steps = el('div');
      steps.appendChild(el('span', 'step', 'Step 1 \u00b7 Create MCP key for ' + editor.label));
      card.appendChild(steps);
      if (!state.mcpCreated) {
        card.appendChild(button('Create MCP key', 'primary', function () { state.mcpCreated = true; render(); }));
        card.appendChild(el('div', 'meta', 'Click to choose how you want to create your MCP key.'));
      } else {
        var choices = el('div', 'options');
        var autoOpt = el('div', 'option');
        autoOpt.appendChild(el('div', 'option-title', '1) Automatic'));
        autoOpt.appendChild(el('div', 'option-desc', 'Sign in once and let your terminal finish the connection. No copy or paste.'));
        autoOpt.addEventListener('click', function () { void autoConnect(); });
        var manualOpt = el('div', 'option');
        manualOpt.appendChild(el('div', 'option-title', '2) Manual MCP key'));
        manualOpt.appendChild(el('div', 'option-desc', 'Sign in, create a one-time revocable MCP key, then copy and paste it into your terminal.'));
        manualOpt.addEventListener('click', function () { void generateMcp(); });
        choices.appendChild(autoOpt);
        choices.appendChild(manualOpt);
        card.appendChild(choices);
        var actions = el('div', 'actions');
        actions.appendChild(button('Change editor', 'secondary', function () { state.editor = null; state.mcpCreated = false; updateUrl(); render(); }, state.busy));
        card.appendChild(actions);
        var preview = el('pre', '', redactCredential(editor.placeholderConfig));
        card.appendChild(preview);
      }
      return card;
    }

    var gen = state.generated;
    card.appendChild(el('h2', '', 'MCP key ready for ' + editor.label));
    card.appendChild(el('p', 'ok', '1) Copy MCP  2) Paste into your terminal and press Enter  3) Restart ' + (gen.restart_hint || editor.restartHint)));
    var previewText = typeof gen.config === 'string' ? gen.config : JSON.stringify(gen.config, null, 2);
    card.appendChild(el('pre', '', redactCredential(previewText)));
    var actions2 = el('div', 'actions');
    actions2.appendChild(button('Copy MCP', 'primary', function () {
      copyText(gen.apply_command, 'Copied! Paste into your terminal and press Enter to connect ' + editor.label + '.');
    }));
    actions2.appendChild(button('Copy config', 'secondary', function () {
      copyText(typeof gen.config === 'string' ? gen.config : JSON.stringify(gen.config, null, 2), 'Copied ' + editor.configHint + ' config.');
    }));
    card.appendChild(actions2);
    card.appendChild(el('div', 'meta', 'Manage or revoke access: https://www.uihub.codes/dashboard/mcp'));
    return card;
  }

  function render() {
    root.textContent = '';
    if (state.userCode) root.appendChild(el('div', 'code-chip', 'Terminal code: ' + state.userCode));
    if (state.error) root.appendChild(el('p', 'err', state.error));
    if (state.notice) root.appendChild(el('p', 'ok', state.notice));
    if (state.status === 'exchanged' && !state.generated && !state.connected) {
      root.appendChild(el('div', 'card', 'This setup code was already used. Restart ui-hub mcp init in your terminal to get a new code.'));
      return;
    }
    if (state.status === 'expired' || state.status === 'denied' || state.status === 'cancelled') {
      root.appendChild(el('div', 'card', 'This setup code is ' + state.status + '. Restart ui-hub mcp init in your terminal.'));
      return;
    }
    root.appendChild(renderOptionButtons());
    if (!state.mode) return;
    root.appendChild(renderEditorGrid());
    var editor = editorById(state.editor);
    if (!editor) return;
    root.appendChild(state.mode === 'manual' ? renderManual(editor) : renderAutomatic(editor));
    if (state.email) root.appendChild(el('div', 'meta', 'Signed in as ' + state.email));
  }

  async function init() {
    var query = new URLSearchParams(window.location.search);
    state.userCode = normalizeCode(query.get('user_code')) || normalizeCode(body.dataset.userCode);
    state.mode = query.get('mode') === 'manual' || query.get('mode') === 'automatic' ? query.get('mode') : null;
    state.editor = query.get('editor') || body.dataset.editor || null;
    try {
      var metaRes = await fetch(API + '/setup/meta' + (state.userCode ? '?user_code=' + encodeURIComponent(state.userCode) : ''), { credentials: 'same-origin' });
      if (metaRes.ok) {
        var meta = await metaRes.json();
        state.editors = meta.editors || [];
        state.firebase = meta.firebase || null;
        state.status = meta.status || null;
        if (meta.user_code) state.userCode = meta.user_code;
      }
    } catch (e) {
      state.error = 'Could not load editor options. Refresh the page.';
    }
    if (!editorById(state.editor)) state.editor = null;
    updateUrl();
    render();
  }

  init();
})();
`;