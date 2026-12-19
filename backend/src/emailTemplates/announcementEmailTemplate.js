/**
 * UI-HUB — "New Components & Templates" Announcement Email Template (Winter Edition)
 *
 * Scalloped ticket / receipt-inspired design:
 *   - Outer canvas: #E8EAEE
 *   - Top block: UI HUB electric blue (#1F4BFF) with icy frost highlight,
 *     a centered winter snowman with red beanie & scarf, bold "UI HUB" wordmark,
 *     scalloped cutouts, dotted divider, "NEW DROPS" title, and polished copy.
 *   - Bottom block: Crisp off-white paper (#F5F6F8) with per-row full-width
 *     dotted-leader items (so each dotted line hugs its title & badge cleanly),
 *     a summary block with blue total highlight, an exact chromatic-rim
 *     dark-metallic CTA button (matching the website's rounded-sm AI PROMPT
 *     button), and bottom scalloped cutouts.
 *   - All links point to https://www.uihub.codes/ by default.
 *   - Zero preview GIFs or external image dependencies.
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const prettyDate = (iso) => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const DEFAULT_TEMPLATES = [
  { id: 'brandly-preloader-hero', title: 'Brandly Preloader Hero', type: 'Template', path: '/templates/brandly-preloader-hero' },
  { id: 'flowing-blue-kinetic', title: 'Flowing Blue Kinetic', type: 'Section', path: '/build-with-ui-hub/flowing-blue-kinetic' },
  { id: 'redline-mars', title: 'Redline Mars Hero', type: 'Section', path: '/build-with-ui-hub/redline-mars' },
];

/**
 * Builds a row of 15 semicircular ticket cutouts across the 540px card.
 */
const buildScallopRow = (edge, cutoutBg, cardBg) => {
  const cells = Array.from({ length: 15 }, () => {
    const radius = edge === 'top' ? '0 0 12px 12px' : '12px 12px 0 0';
    return `
          <td width="16" align="center" style="width:16px; padding:0;">
            <div style="width:16px; height:9px; background-color:${cutoutBg}; border-radius:${radius}; font-size:0; line-height:0;">&nbsp;</div>
          </td>
          <td style="padding:0; font-size:0; line-height:0;">&nbsp;</td>`;
  }).join('');

  return `
      <tr>
        <td bgcolor="${cardBg}" style="background-color:${cardBg}; padding:0 12px; font-size:0; line-height:0;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse;">
            <tr>
              <td style="padding:0; font-size:0; line-height:0;">&nbsp;</td>
              ${cells}
            </tr>
          </table>
        </td>
      </tr>`;
};

const buildSquareDots = (color, count = 22) => {
  const dots = Array.from({ length: count }, () =>
    `<span style="display:inline-block; width:5px; height:5px; background-color:${color}; margin:0 3px; font-size:0; line-height:0;">&nbsp;</span>`
  ).join('');
  return `<div style="text-align:center; line-height:6px; font-size:0;">${dots}</div>`;
};

/**
 * Cute CSS-built winter snowman wearing a red knitted beanie & red scarf,
 * waving a twig arm and holding a tiny "UI" tag.
 */
const buildCssSnowman = () => `
  <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 10px auto; border-collapse:collapse;">
    <tr>
      <td align="center" style="padding:0;">
        <!-- Pom-pom -->
        <div style="width:10px; height:10px; background-color:#DC2626; border:1.5px solid #FFFFFF; border-radius:9999px; margin:0 auto -3px auto; font-size:0; line-height:0;">&nbsp;</div>
        <!-- Red Beanie -->
        <div style="width:32px; height:13px; background-color:#DC2626; border:1.5px solid #FFFFFF; border-bottom:3px solid #F3F4F6; border-radius:14px 14px 4px 4px; margin:0 auto -2px auto; font-size:0; line-height:0;">&nbsp;</div>
        <!-- Snowman Head -->
        <table cellpadding="0" cellspacing="0" border="0" align="center" bgcolor="#FFFFFF"
               style="width:34px; height:28px; background-color:#FFFFFF; border-radius:9999px; margin:0 auto; box-shadow:inset 0 -3px 0 #E2E8F0;">
          <tr>
            <td align="center" valign="middle" style="padding-top:3px; line-height:1;">
              <div style="font-size:0; line-height:0;">
                <span style="display:inline-block; width:3.5px; height:3.5px; background-color:#111827; border-radius:9999px; margin:0 3px;">&nbsp;</span>
                <span style="display:inline-block; width:3.5px; height:3.5px; background-color:#111827; border-radius:9999px; margin:0 3px;">&nbsp;</span>
              </div>
              <div style="width:7px; height:3.5px; background-color:#F97316; border-radius:2px 6px 6px 2px; margin:2px auto 1px auto; font-size:0; line-height:0;">&nbsp;</div>
              <div style="width:10px; height:4px; border-bottom:1.5px solid #374151; border-radius:0 0 8px 8px; margin:0 auto; font-size:0; line-height:0;">&nbsp;</div>
            </td>
          </tr>
        </table>
        <!-- Red Knitted Scarf -->
        <div style="width:36px; height:7px; background-color:#DC2626; border:1px solid #FCA5A5; border-radius:4px; margin:-3px auto 0 auto; font-size:0; line-height:0;">&nbsp;</div>
        <!-- Snowman Body with Scarf Tail, Buttons & Tiny "UI" Sign -->
        <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin:-2px auto 0 auto; border-collapse:collapse;">
          <tr>
            <td valign="middle" style="padding:0 3px 6px 0; font-size:0; line-height:0;">
              <div style="width:12px; height:2px; background-color:#92400E; transform:rotate(28deg); border-radius:2px;">&nbsp;</div>
            </td>
            <td align="center" valign="top" bgcolor="#FFFFFF"
                style="width:46px; height:36px; background-color:#FFFFFF; border-radius:9999px; padding-top:4px; line-height:0; font-size:0; box-shadow:0 6px 14px rgba(0,0,0,0.22), inset 0 -4px 0 #E2E8F0;">
              <div style="width:8px; height:11px; background-color:#DC2626; border-radius:2px; margin-left:-12px; display:inline-block; vertical-align:top;">&nbsp;</div>
              <div style="display:inline-block; vertical-align:top; margin-left:4px; padding-top:2px;">
                <div style="width:4px; height:4px; background-color:#1F4BFF; border-radius:9999px; margin-bottom:4px;">&nbsp;</div>
                <div style="width:4px; height:4px; background-color:#DC2626; border-radius:9999px;">&nbsp;</div>
              </div>
            </td>
            <td valign="middle" style="padding:0 0 8px 3px;">
              <div style="display:inline-block; background-color:#FFFFFF; color:#1F4BFF; border:1px solid #93C5FD; border-radius:3px; padding:1px 4px; font-family:ui-monospace, monospace; font-size:7px; font-weight:900; letter-spacing:0.5px; box-shadow:0 2px 5px rgba(0,0,0,0.18);">
                UI
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
`;

/**
 * Builds the announcement email HTML.
 */
export function buildAnnouncementEmailHtml({
  name = '',
  manifest = {},
  frontendUrl = '',
} = {}) {
  const displayName = (name && name !== 'there') ? escapeHtml(name) : 'Creator';
  const origin = (frontendUrl || process.env.FRONTEND_URL || 'https://www.uihub.codes').replace(/\/+$/, '');

  const totalComponents = Math.max(manifest.totalComponents || 0, 187);
  const latestDropDate = prettyDate(manifest.latestDropDate || '');
  const featuredComponents = (manifest.featured || []).slice(0, 5);
  const featuredTemplates = (manifest.templates && manifest.templates.length > 0)
    ? manifest.templates.slice(0, 3)
    : DEFAULT_TEMPLATES;

  const aiTools = [
    { name: 'Antigravity', logo: `${origin}/logos/antigravity-color.svg`, bg: '#EFF6FF', color: '#1E40AF', border: '#BFDBFE' },
    { name: 'Cursor', logo: `${origin}/logos/cursor.svg`, bg: '#F8FAFC', color: '#1E293B', border: '#CBD5E1' },
    { name: 'Claude Code', logo: `${origin}/logos/claude-color.svg`, bg: '#FFF7ED', color: '#9A3412', border: '#FED7AA' },
    { name: 'Codex', logo: `${origin}/logos/codex-color.svg`, bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
    { name: 'Lovable', logo: `${origin}/logos/lovable-color.svg`, bg: '#FDF2F8', color: '#9D174D', border: '#FBCFE8' },
  ];

  const aiToolsHtml = aiTools.map((tool) => `
                        <span style="display:inline-block; background-color:${tool.bg}; color:${tool.color}; border:1px solid ${tool.border}; border-radius:9999px; font-size:10.5px; font-weight:700; padding:4px 11px; margin:3px; line-height:16px;">
                          <img src="${tool.logo}" alt="${tool.name}" width="14" height="14" style="display:inline-block; width:14px; height:14px; vertical-align:-2px; margin-right:5px; border:0;" /><span style="vertical-align:middle;">${tool.name}</span>
                        </span>`).join('');

  const libraryUrl = `${origin}/library`;
  const templatesUrl = `${origin}/templates`;

  const dropItems = [
    ...featuredComponents.map((f) => ({
      title: f.title || f.id,
      badge: f.categoryLabel || 'Component',
      href: `${origin}/library?id=${encodeURIComponent(f.id)}`,
    })),
    ...featuredTemplates.map((t) => ({
      title: t.title || t.id,
      badge: t.type || 'Template',
      href: `${origin}${t.path || `/templates/${encodeURIComponent(t.id)}`}`,
    })),
  ];

  // Each row uses its own 100%-width table so the dotted leader stretches
  // seamlessly from each title's end to its badge's start with zero gaps.
  const itemRowsHtml = dropItems.map((item) => `
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse;">
                  <tr>
                    <td style="padding:7px 0; vertical-align:middle; white-space:nowrap;">
                      <a href="${item.href}" target="_blank" rel="noopener noreferrer"
                         style="color:#111827 !important; text-decoration:none; font-size:13.5px; font-weight:700;">
                        ${escapeHtml(item.title)}
                      </a>
                    </td>
                    <td width="100%" style="padding:7px 10px; vertical-align:middle;">
                      <div style="border-bottom:1.5px dotted #CBD5E1; height:1px; line-height:1px; font-size:0;">&nbsp;</div>
                    </td>
                    <td style="padding:7px 0; vertical-align:middle; white-space:nowrap;" align="right">
                      <a href="${item.href}" target="_blank" rel="noopener noreferrer"
                         style="color:#1F4BFF !important; text-decoration:none; font-size:12px; font-weight:700;">
                        ${escapeHtml(item.badge)} &rarr;
                      </a>
                    </td>
                  </tr>
                </table>`).join('');

  return `
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="color-scheme" content="light"/>
  <meta name="supported-color-schemes" content="light"/>
  <title>UI HUB — Winter Drop: New Templates &amp; Components</title>
  <style>
    :root { color-scheme: light; }

    @keyframes uihub-metallic-rim {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes uihub-cta-glow {
      0%, 100% {
        box-shadow: 0 0 16px rgba(61, 92, 255, 0.45), 0 4px 12px rgba(15, 23, 42, 0.28);
      }
      50% {
        box-shadow: 0 0 28px rgba(61, 92, 255, 0.8), 0 0 10px rgba(191, 211, 255, 0.6), 0 4px 14px rgba(15, 23, 42, 0.35);
      }
    }

    @keyframes uihub-snow-twinkle {
      0%, 100% { opacity: 0.5; transform: translateY(0px); }
      50% { opacity: 1; transform: translateY(3px); }
    }

    .uihub-metallic-shell {
      background-size: 220% 220% !important;
      animation: uihub-metallic-rim 4s ease infinite, uihub-cta-glow 3.2s ease-in-out infinite !important;
    }

    .uihub-snow-a {
      animation: uihub-snow-twinkle 3.2s ease-in-out infinite !important;
    }

    .uihub-snow-b {
      animation: uihub-snow-twinkle 4.1s ease-in-out 0.8s infinite !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .uihub-metallic-shell,
      .uihub-snow-a,
      .uihub-snow-b {
        animation: none !important;
      }
    }
  </style>
</head>
<body bgcolor="#E8EAEE" style="margin:0; padding:0; background-color:#E8EAEE !important; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#111827; -webkit-font-smoothing:antialiased;">
  <div style="background-color:#E8EAEE !important; width:100%; margin:0; padding:0;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#E8EAEE" style="background-color:#E8EAEE !important; padding:32px 12px; width:100%;">
      <tr>
        <td align="center" bgcolor="#E8EAEE" style="background-color:#E8EAEE !important;">
          <!-- Ticket Container with Subtle Frost Halo -->
          <table width="540" cellpadding="0" cellspacing="0" border="0" style="max-width:540px; width:100%; border-collapse:collapse; border:1px solid #BFDBFE; box-shadow:0 18px 44px rgba(31,75,255,0.16), 0 0 0 4px rgba(191,219,254,0.22);">

            <!-- Top Scalloped Edge -->
            ${buildScallopRow('top', '#E8EAEE', '#1F4BFF')}

            <!-- Top Electric Blue Header with Snowman & Bold UI HUB Wordmark -->
            <tr>
              <td bgcolor="#1F4BFF"
                  style="background-color:#1F4BFF !important; background-image:radial-gradient(circle at 50% 0%, rgba(219,234,254,0.34) 0%, rgba(31,75,255,0) 68%); padding:22px 32px 30px 32px; text-align:center;">

                <!-- Varied Snowflakes + Centered Snowman -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse;">
                  <tr>
                    <td width="25%" align="left" valign="top" style="color:#DBEAFE; font-size:15px; padding-top:4px; line-height:1.8;">
                      <span class="uihub-snow-a" style="display:inline-block;">&#10052;</span>
                      <span class="uihub-snow-b" style="display:inline-block; font-size:10px; margin-left:8px; opacity:0.8;">&#10053;</span><br/>
                      <span class="uihub-snow-b" style="display:inline-block; font-size:11px; margin-left:18px; opacity:0.65;">&#10054;</span>
                    </td>
                    <td width="50%" align="center" valign="middle">
                      ${buildCssSnowman()}
                    </td>
                    <td width="25%" align="right" valign="top" style="color:#DBEAFE; font-size:15px; padding-top:4px; line-height:1.8;">
                      <span class="uihub-snow-b" style="display:inline-block; font-size:10px; margin-right:8px; opacity:0.8;">&#10053;</span>
                      <span class="uihub-snow-a" style="display:inline-block;">&#10052;</span><br/>
                      <span class="uihub-snow-a" style="display:inline-block; font-size:11px; margin-right:18px; opacity:0.65;">&#10054;</span>
                    </td>
                  </tr>
                </table>

                <!-- Bold & Attractive UI HUB Wordmark -->
                <div style="margin-top:4px;">
                  <a href="${origin}" target="_blank" rel="noopener noreferrer"
                     style="display:inline-block; text-decoration:none; font-size:30px; font-weight:900; color:#FFFFFF !important; letter-spacing:4px; text-transform:uppercase; text-shadow:0 3px 12px rgba(0,0,0,0.28);">
                    UI&nbsp;<span style="display:inline-block; background-color:#FFFFFF; color:#1F4BFF !important; padding:2px 10px; border-radius:6px; letter-spacing:2px; box-shadow:0 3px 10px rgba(0,0,0,0.2);">HUB</span>
                  </a>
                </div>

                <!-- Winter Edition Pill -->
                <div style="margin-top:12px;">
                  <span style="display:inline-block; background-color:rgba(255,255,255,0.16); border:1px solid rgba(255,255,255,0.34); border-radius:9999px; color:#E0F2FE; font-size:9px; font-weight:800; letter-spacing:1.6px; text-transform:uppercase; padding:3px 11px;">
                    &#10052; WINTER DROP${latestDropDate ? ` &middot; ${escapeHtml(latestDropDate)}` : ''}
                  </span>
                </div>

                <!-- Dotted Separator -->
                <div style="margin:16px 0 20px 0;">
                  ${buildSquareDots('rgba(255,255,255,0.45)', 22)}
                </div>

                <!-- Big Headline -->
                <h1 style="font-size:34px; font-weight:400; color:#FFFFFF !important; letter-spacing:3px; text-transform:uppercase; margin:0; line-height:1.15;">
                  NEW DROPS
                </h1>

                <!-- *** Winter Ornament -->
                <div style="font-size:16px; font-weight:700; color:#BFDBFE; letter-spacing:5px; margin:10px 0 14px 0;">
                  &#10052;&nbsp;*&nbsp;&#10052;
                </div>

                <!-- Polished Intro Copy -->
                <p style="font-size:14px; color:#E0E9FF; line-height:1.65; margin:0 auto; max-width:420px; font-weight:400;">
                  Hi ${displayName}, fresh templates and interactive UI components have just been added to <strong style="color:#FFFFFF;">UI&nbsp;HUB</strong>. Visit <a href="${origin}" target="_blank" rel="noopener noreferrer" style="color:#FFFFFF !important; font-weight:700; text-decoration:underline;">uihub.codes</a> to preview them live and copy production-ready prompts.
                </p>
              </td>
            </tr>

            <!-- Blue-to-Ice-White Frost Transition Band -->
            <tr>
              <td style="height:8px; line-height:8px; font-size:0; background-color:#DBEAFE; background-image:linear-gradient(180deg, #1F4BFF 0%, #60A5FA 45%, #DBEAFE 80%, #F5F6F8 100%);">
                &nbsp;
              </td>
            </tr>

            <!-- Bottom Light Receipt Body -->
            <tr>
              <td bgcolor="#F5F6F8" style="background-color:#F5F6F8 !important; padding:32px 34px 28px 34px; text-align:left;">

                <!-- Per-Row Dotted-Leader Component & Template List -->
                ${itemRowsHtml}

                <!-- Dotted Separator -->
                <div style="margin:24px 0 22px 0;">
                  ${buildSquareDots('#D1D5DB', 22)}
                </div>

                <!-- Summary Rows -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; border-collapse:collapse;">
                  <tr>
                    <td style="padding:5px 0; font-size:13.5px; font-weight:700; color:#1F2937;">New Components</td>
                    <td style="padding:5px 0; font-size:13.5px; font-weight:600; color:#374151;" align="right">${featuredComponents.length} Added</td>
                  </tr>
                  <tr>
                    <td style="padding:5px 0; font-size:13.5px; font-weight:700; color:#1F2937;">New Templates &amp; Sections</td>
                    <td style="padding:5px 0; font-size:13.5px; font-weight:600; color:#374151;" align="right">${featuredTemplates.length} Added</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0 4px 0; font-size:15px; font-weight:800; color:#1F4BFF;">Total Library Catalog</td>
                    <td style="padding:8px 0 4px 0; font-size:15px; font-weight:800; color:#1F4BFF;" align="right">${totalComponents}+ Ready</td>
                  </tr>
                </table>

                <!-- Dotted Separator -->
                <div style="margin:22px 0 20px 0;">
                  ${buildSquareDots('#D1D5DB', 22)}
                </div>

                <!-- AI Tool Compatibility Strip -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF"
                       style="width:100%; margin:0 0 22px 0; background-color:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; border-collapse:separate;">
                  <tr>
                    <td align="center" style="padding:12px 14px;">
                      <div style="font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size:9.5px; font-weight:800; color:#64748B; letter-spacing:1.4px; text-transform:uppercase; margin-bottom:8px;">
                        &#10022; 1-CLICK PROMPTS COMPATIBLE WITH
                      </div>
                      <div style="line-height:26px;">
                        ${aiToolsHtml}
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Exact Chromatic-Rim Dark-Metallic Button (matches uploaded AI PROMPT button) -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; margin:0 0 14px 0;">
                  <tr>
                    <td align="center">
                      <table cellpadding="0" cellspacing="0" border="0" class="uihub-metallic-shell"
                             style="border-collapse:separate; border-radius:6px; padding:2px; background-color:#3D5CFF; background-image:linear-gradient(125deg, #BFD3FF 0%, #3D5CFF 18%, #0B0D14 40%, #FFFFFF 52%, #F59E0B 60%, #3D5CFF 78%, #E0E7FF 100%); box-shadow:0 0 22px rgba(61,92,255,0.52);">
                        <tr>
                          <td align="center" bgcolor="#090A0E" style="background-color:#090A0E; background-image:linear-gradient(180deg, #202024 0%, #050507 100%); border-radius:4px;">
                            <a href="${libraryUrl}" target="_blank" rel="noopener noreferrer"
                               style="display:inline-block; padding:11px 28px; color:#FFFFFF !important; text-decoration:none; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size:11.5px; font-weight:900; letter-spacing:1.6px; text-transform:uppercase; text-shadow:0 1px 2px rgba(0,0,0,0.6);">
                              VISIT UI HUB &rarr;
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <!-- Secondary Compact Button for Templates -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; margin:0 0 24px 0;">
                  <tr>
                    <td align="center">
                      <a href="${templatesUrl}" target="_blank" rel="noopener noreferrer"
                         style="display:inline-block; color:#1F4BFF !important; text-decoration:none; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size:11px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase; padding:7px 18px; border-radius:5px; border:1.5px solid #1F4BFF; background-color:#FFFFFF;">
                        BROWSE TEMPLATES &rarr;
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Support / Footer Note -->
                <p style="font-size:12px; color:#6B7280; line-height:1.6; text-align:center; margin:0 0 10px 0;">
                  Have questions or need a custom component? Feel free to reply to this email or visit <a href="${origin}" target="_blank" rel="noopener noreferrer" style="color:#1F4BFF; font-weight:600; text-decoration:none;">uihub.codes</a> anytime.
                </p>
                <div style="text-align:center; font-size:14px; font-weight:700; color:#93C5FD; letter-spacing:5px; margin-bottom:10px;">
                  &#10052;&nbsp;*&nbsp;&#10052;
                </div>
                <div style="text-align:center; font-size:10px; font-weight:700; color:#9CA3AF; letter-spacing:1.2px; text-transform:uppercase;">
                  &copy; ${new Date().getFullYear()} UI&nbsp;HUB&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="${origin}" target="_blank" rel="noopener noreferrer" style="color:#1F4BFF; text-decoration:none;">uihub.codes</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="mailto:uihub.design@gmail.com?subject=Unsubscribe" style="color:#6B7280; text-decoration:none;">Unsubscribe</a>
                </div>

              </td>
            </tr>

            <!-- Bottom Scalloped Edge -->
            ${buildScallopRow('bottom', '#E8EAEE', '#F5F6F8')}

          </table>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>
    `;
}
