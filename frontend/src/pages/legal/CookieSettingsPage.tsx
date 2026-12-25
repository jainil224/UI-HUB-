import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LegalPage, { LegalContent, type LegalSection } from './LegalPage';
import { useCookieConsent } from '../../context/CookieConsentContext';
import type { CookiePreferences } from '../../utils/cookieUtils';
import { ALLOW_ALL, ESSENTIAL_ONLY } from '../../utils/cookieUtils';
import {
  Cookie, RotateCcw, Check, ShieldCheck, BarChart3, SlidersHorizontal,
  Ban, ExternalLink, Link2, Settings2,
} from 'lucide-react';

interface ToggleProps {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: () => void;
}

const Toggle: React.FC<ToggleProps> = ({ checked, disabled, label, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-label={label}
    aria-checked={checked}
    aria-disabled={disabled}
    disabled={disabled}
    onClick={onChange}
    className={`relative flex items-center w-16 h-8 border-2 border-black rounded-full transition-all ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-0.5'} ${checked ? 'bg-brand-blue brutal-shadow-white' : 'bg-brand-surface-alt brutal-shadow-black'}`}
  >
    <span
      className={`flex items-center justify-center w-6 h-6 rounded-full border-2 border-black text-white text-[9px] font-black transition-all duration-200 ${
        checked ? 'translate-x-8 bg-white' : 'translate-x-0.5 bg-neutral-500'
      }`}
    >
      {checked ? <Check size={12} className="text-black" strokeWidth={4} /> : ''}
    </span>
  </button>
);

interface CategoryCardProps {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  dot: string;
  title: string;
  description: string;
  checked: boolean;
  locked?: boolean;
  unavailable?: boolean;
  onToggle: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  icon: Icon, dot, title, description, checked, locked, unavailable, onToggle,
}) => (
  <div className={`bg-brand-surface border-2 border-white rounded-lg p-5 sm:p-6 brutal-shadow-black ${unavailable ? 'opacity-90' : ''}`}>
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5">
          <span className={`flex items-center justify-center w-8 h-8 shrink-0 border-2 border-black rounded ${checked ? 'bg-brand-blue text-white' : 'bg-brand-surface-alt text-neutral-400'}`}>
            <Icon size={16} strokeWidth={2.5} />
          </span>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${dot} border border-black`} />
            <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">{title}</h3>
          </div>
        </div>
        <p className="mt-2 text-xs sm:text-sm text-neutral-400 font-medium leading-relaxed">{description}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
        <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${unavailable ? 'text-neutral-500' : checked ? 'text-[#00FF88]' : 'text-neutral-500'}`}>
          {unavailable ? 'Unavailable' : locked ? 'Always Active' : checked ? 'Enabled' : 'Disabled'}
        </span>
        <Toggle
          checked={checked}
          disabled={locked || unavailable}
          label={title}
          onChange={onToggle}
        />
      </div>
    </div>
  </div>
);

interface InventoryRow {
  name: string;
  type: 'Cookie' | 'localStorage' | 'sessionStorage' | 'SDK-managed storage';
  category: string;
  purpose: string;
  provider: string;
  retention: string;
  requirement: string;
}

const INVENTORY: InventoryRow[] = [
  {
    name: 'ui_hub_cookie_consent',
    type: 'Cookie',
    category: 'Essential',
    purpose: 'Records the consent status (accepted, essential, or custom).',
    provider: 'UI HUB (first-party)',
    retention: '365 days (SameSite=Lax)',
    requirement: 'Required to remember your choice',
  },
  {
    name: 'ui_hub_cookie_prefs',
    type: 'Cookie',
    category: 'Essential',
    purpose: 'Stores the JSON preference flags for functional and analytics consent.',
    provider: 'UI HUB (first-party)',
    retention: '365 days (SameSite=Lax)',
    requirement: 'Required to remember your choice',
  },
  {
    name: 'ui_hub_consent_status',
    type: 'localStorage',
    category: 'Essential',
    purpose: 'Durable mirror of the consent status when cookies are blocked or capped.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared by reset or browser data deletion',
    requirement: 'Required (consent fallback)',
  },
  {
    name: 'ui_hub_consent_prefs',
    type: 'localStorage',
    category: 'Essential',
    purpose: 'Durable mirror of the saved preference flags.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared by reset or browser data deletion',
    requirement: 'Required (consent fallback)',
  },
  {
    name: 'theme',
    type: 'localStorage',
    category: 'Functional',
    purpose: 'Remembers your light or dark theme selection.',
    provider: 'UI HUB (first-party)',
    retention: 'While functional consent is granted, until cleared or replaced',
    requirement: 'Optional (functional consent)',
  },
  {
    name: 'ui_hub_guest_favorites',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Saves favorite components for visitors who are not signed in.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared or browser data deletion',
    requirement: 'Required for guest favorites',
  },
  {
    name: 'ui-hub-free-prompt-copies',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Tracks the 5 free prompt copies per UTC day for signed-out visitors.',
    provider: 'UI HUB (first-party)',
    retention: 'Resets on the next UTC day',
    requirement: 'Required for anonymous prompt limits',
  },
  {
    name: 'ui-hub-ai-trials-remaining / ui-hub-ai-trial-expires',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Local mirror of AI trial credits and their expiry timestamp.',
    provider: 'UI HUB (first-party)',
    retention: 'Until the trial expiry timestamp or cleared',
    requirement: 'Required for AI trial UI state',
  },
  {
    name: 'ui-hub-pro / ui-hub-elite / ui-hub-plan-type / ui-hub-selected-categories / ui-hub-purchased-components',
    type: 'localStorage',
    category: 'Essential',
    purpose: 'Caches account plan and entitlement state for the signed-in UI.',
    provider: 'UI HUB (first-party)',
    retention: 'Until updated on account/plan change or cleared',
    requirement: 'Required for account UI',
  },
  {
    name: 'ui-hub-components-synced-ts',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Timestamp of the last component catalog synchronization.',
    provider: 'UI HUB (first-party)',
    retention: 'Until replaced on the next sync or cleared',
    requirement: 'Required for catalog sync',
  },
  {
    name: 'uihub_view_viewer_id',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Stable per-browser identifier used to deduplicate template and component view counts.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared or browser data deletion',
    requirement: 'Required for view counting',
  },
  {
    name: 'uihub_view_session_id',
    type: 'sessionStorage',
    category: 'Essential to feature',
    purpose: 'Per-tab session identifier used for view counting and fallback deduplication.',
    provider: 'UI HUB (first-party)',
    retention: 'Current browser tab/session',
    requirement: 'Required for view counting',
  },
  {
    name: 'uihub:play-origin',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Stores the last recognized play origin for Scan to Open.',
    provider: 'UI HUB (first-party)',
    retention: 'Until changed or cleared',
    requirement: 'Required for Scan to Open',
  },
  {
    name: 'ui-hub-push-prompt-<uid>',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Remembers that a signed-in user dismissed or answered the push opt-in card.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared or browser data deletion',
    requirement: 'Required to avoid repeat prompts',
  },
  {
    name: 'ui-hub-welcomed-<uid>',
    type: 'localStorage',
    category: 'Essential to feature',
    purpose: 'Remembers that a user has already seen the one-time welcome notification.',
    provider: 'UI HUB (first-party)',
    retention: 'Until cleared or browser data deletion',
    requirement: 'Required to avoid repeat welcomes',
  },
  {
    name: 'ui-hub-show-welcome',
    type: 'sessionStorage',
    category: 'Essential to feature',
    purpose: 'Carries the one-time welcome flag across the sign-in redirect.',
    provider: 'UI HUB (first-party)',
    retention: 'Current browser tab/session',
    requirement: 'Required for sign-in redirect',
  },
  {
    name: 'Firebase Authentication local persistence',
    type: 'SDK-managed storage',
    category: 'Essential',
    purpose: 'Maintains the signed-in session using browserLocalPersistence.',
    provider: 'Firebase (Google)',
    retention: 'Managed by Firebase SDK until sign-out or browser data deletion',
    requirement: 'Required for authentication',
  },
  {
    name: '_ga, _ga_*',
    type: 'Cookie',
    category: 'Analytics',
    purpose: 'Google Analytics 4 measurement and session distinction.',
    provider: 'Google',
    retention: 'Set and managed by Google; no fixed duration set by UI HUB',
    requirement: 'Optional (analytics consent, default denied)',
  },
];

const InventoryTable: React.FC = () => (
  <div className="overflow-x-auto border-2 border-neutral-800 rounded-lg">
    <table className="w-full min-w-[820px] text-left border-collapse">
      <thead>
        <tr className="bg-brand-surface-alt border-b-2 border-neutral-800">
          {['Name', 'Type', 'Category', 'Purpose', 'Provider', 'Expiration / retention', 'Required / optional'].map((h) => (
            <th key={h} className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {INVENTORY.map((row) => (
          <tr key={row.name} className="border-b border-neutral-800 last:border-b-0 hover:bg-brand-surface-alt/60 align-top">
            <td className="px-3 py-3 text-[11px] font-mono text-white break-words max-w-[240px]">{row.name}</td>
            <td className="px-3 py-3 text-[11px] font-bold text-brand-blue whitespace-nowrap">{row.type}</td>
            <td className="px-3 py-3 text-[11px] font-bold text-neutral-300 whitespace-nowrap">{row.category}</td>
            <td className="px-3 py-3 text-[11px] text-neutral-400 leading-relaxed min-w-[220px]">{row.purpose}</td>
            <td className="px-3 py-3 text-[11px] text-neutral-400 whitespace-nowrap">{row.provider}</td>
            <td className="px-3 py-3 text-[11px] text-neutral-400 leading-relaxed min-w-[160px]">{row.retention}</td>
            <td className="px-3 py-3 text-[11px] text-neutral-300 leading-relaxed min-w-[140px]">{row.requirement}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
const CookieSettingsPage: React.FC = () => {
  const { status, prefs, acceptAll, rejectNonEssential, savePreference, resetPreference } = useCookieConsent();
  const location = useLocation();
  const [draft, setDraft] = useState<CookiePreferences>({ ...prefs });
  const [customizing, setCustomizing] = useState(false);
  const [saved, setSaved] = useState(false);
  const savedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setDraft({ ...prefs });
  }, [prefs]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('customize') === '1' || location.hash === '#consent-preference-controls') {
      setCustomizing(true);
      document.getElementById('manage-preferences')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.search, location.hash]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current !== null) {
        clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  const hasChanges =
    draft.analytics !== prefs.analytics ||
    draft.functional !== prefs.functional ||
    draft.thirdParty !== prefs.thirdParty;

  const statusLabel =
    status === 'accepted'
      ? 'Accepted all: functional and analytics are enabled. Advertising remains unavailable.'
      : status === 'custom'
          ? 'Custom preferences are active.'
          : status === 'essential'
              ? 'Essential storage only: optional functional and analytics are off.'
              : 'No choice saved yet. The consent banner is active until you choose.';

  const showSaved = () => {
    setSaved(true);
    if (savedTimerRef.current !== null) {
      clearTimeout(savedTimerRef.current);
    }
    savedTimerRef.current = window.setTimeout(() => setSaved(false), 2000);
  };

  const handleAcceptAll = () => {
    setDraft({ ...ALLOW_ALL });
    acceptAll();
    setCustomizing(false);
    showSaved();
  };

  const handleRejectOptional = () => {
    setDraft({ ...ESSENTIAL_ONLY });
    rejectNonEssential();
    setCustomizing(false);
    showSaved();
  };

  const handleSave = () => {
    savePreference(draft);
    showSaved();
  };

  const handleReset = () => {
    setDraft({ ...ESSENTIAL_ONLY });
    setCustomizing(false);
    setSaved(false);
    resetPreference();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dashboard = (
    <div className="flex flex-col gap-5">
      <div className="bg-brand-surface-alt/60 border-2 border-neutral-800 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-yellow mb-1">
            Current consent state
          </p>
          <p className="text-sm text-white font-bold leading-relaxed">{statusLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[10px] font-mono font-bold uppercase tracking-wider">
            <span className="px-2 py-1 rounded border border-neutral-700 text-neutral-300">Essential: Always Active</span>
            <span className={`px-2 py-1 rounded border ${prefs.functional ? 'border-[#00FF88] text-[#00FF88]' : 'border-neutral-700 text-neutral-500'}`}>
              Functional: {prefs.functional ? 'On' : 'Off'}
            </span>
            <span className={`px-2 py-1 rounded border ${prefs.analytics ? 'border-[#00FF88] text-[#00FF88]' : 'border-neutral-700 text-neutral-500'}`}>
              Analytics: {prefs.analytics ? 'On' : 'Off'}
            </span>
            <span className="px-2 py-1 rounded border border-neutral-700 text-neutral-500">Advertising: Unavailable</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-blue text-white border-2 border-black text-[11px] font-black uppercase tracking-widest brutal-shadow-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
        >
          <Check size={13} strokeWidth={3} />
          Accept All
        </button>
        <button
          type="button"
          onClick={handleRejectOptional}
          className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-surface text-white border-2 border-white text-[11px] font-black uppercase tracking-widest brutal-shadow-black hover:-translate-y-0.5 transition-all"
        >
          <ShieldCheck size={13} />
          Reject Optional
        </button>
        <button
          type="button"
          onClick={() => { setCustomizing((v) => !v); setSaved(false); }}
          aria-expanded={customizing}
          aria-controls="consent-preference-controls"
          className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-surface text-white border-2 border-white text-[11px] font-black uppercase tracking-widest brutal-shadow-black hover:-translate-y-0.5 transition-all"
        >
          <Settings2 size={13} />
          Customize Preferences
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-surface-alt text-white border-2 border-white text-[11px] font-black uppercase tracking-widest brutal-shadow-black hover:-translate-y-0.5 transition-all"
        >
          <RotateCcw size={13} className="group-hover:-rotate-90 transition-transform" />
          Reset Preferences
        </button>
      </div>

      {saved && (
        <p role="status" className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#00FF88]">
          Consent preference saved and applied.
        </p>
      )}

      {customizing && (
        <div id="consent-preference-controls" className="flex flex-col gap-4 pt-2">
          <CategoryCard
            icon={ShieldCheck}
            dot="bg-brand-blue"
            title="Essential"
            description="Required for signing in, security, and remembering your consent choice. Always active where necessary and cannot be disabled."
            checked={true}
            locked
            onToggle={() => {}}
          />
          <CategoryCard
            icon={SlidersHorizontal}
            dot="bg-brand-yellow"
            title="Functional"
            description="Controls optional theme preference persistence (localStorage 'theme'). Turning this off clears the stored theme choice; core features that need local storage remain available."
            checked={draft.functional}
            onToggle={() => setDraft({ ...draft, functional: !draft.functional })}
          />
          <CategoryCard
            icon={BarChart3}
            dot="bg-[#00FF88]"
            title="Analytics"
            description="Optional Google Analytics 4, GTM measurement, and desktop Firebase Analytics. Consent Mode defaults to denied and is only upgraded after you allow analytics."
            checked={draft.analytics}
            onToggle={() => setDraft({ ...draft, analytics: !draft.analytics })}
          />
          <CategoryCard
            icon={Ban}
            dot="bg-brand-red"
            title="Advertising"
            description="No advertising script or ad integration is active. Advertising Consent Mode signals stay denied, so there are no ad targeting controls to enable."
            checked={false}
            unavailable
            onToggle={() => {}}
          />
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSave}
              disabled={!hasChanges}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[11px] font-black uppercase tracking-widest transition-all ${
                hasChanges
                  ? 'bg-[#00FF88] text-black border-2 border-black brutal-shadow-black hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none cursor-pointer'
                  : 'bg-neutral-800 text-neutral-500 border-2 border-neutral-700 cursor-not-allowed'
              }`}
            >
              {saved ? <Check size={13} strokeWidth={3} /> : <SlidersHorizontal size={13} />}
              {saved ? 'Saved!' : 'Save Preferences'}
            </button>
            {hasChanges && (
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                Changes apply when you click Save Preferences.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const sections: LegalSection[] = [
    {
      id: 'overview',
      heading: 'Cookie Settings Overview',
      body: [
        'This Consent Center explains what browser cookies and local storage UI HUB uses, which items are required for the Service to work, and which optional categories you can control. Your choices are stored in both a cookie and a localStorage mirror, and they apply consistently to the consent banner and this page.',
        'Essential authentication and security functionality may require browser storage. Optional analytics is separate from essential functionality and is off until you allow it. Advertising is not active on UI HUB.',
      ],
    },
    {
      id: 'manage-preferences',
      heading: 'Manage Your Preferences',
      body: [
        'Choose Accept All to allow optional functional and analytics storage, Reject Optional to keep essential storage only, Customize Preferences to set each optional category individually, or Reset Preferences to withdraw your consent and reopen the banner.',
      ],
      extra: dashboard,
    },
    {
      id: 'types-of-storage',
      heading: 'Types of Cookies and Browser Storage',
      body: [
        'Cookies are small text files stored by your browser and sent with requests to the same site. UI HUB writes its consent records as first-party cookies with SameSite=Lax and a 365-day expiration. Google Analytics may set first-party _ga and _ga_* cookies only after analytics consent is granted.',
        'Local storage (localStorage) holds data in your browser until it is cleared by the site or by you; it is not automatically sent with every request. UI HUB uses it to mirror your consent decision and to keep local feature state such as plan caches, guest favorites, and prompt limits. Session storage (sessionStorage) lasts only for the current browser tab. Firebase Authentication also manages its own local persistence so you stay signed in.',
        'If cookies are disabled or capped, the localStorage mirror preserves your consent choice; if all browser storage is blocked, consent still works for the current page but may need to be chosen again on a later visit.',
      ],
    },
    {
      id: 'essential-cookies',
      heading: 'Essential Cookies',
      body: [
        'ui_hub_cookie_consent (365 days) records whether your choice is accepted, essential, or custom. ui_hub_cookie_prefs (365 days) stores the corresponding preference flags. Both are first-party cookies set with SameSite=Lax.',
        'These are mirrored in localStorage as ui_hub_consent_status and ui_hub_consent_prefs so your decision survives cookie loss, third-party iframe restrictions, and browser cookie caps. Firebase Authentication local persistence is essential for keeping you signed in. None of these can be switched off without breaking sign-in or consent memory.',
      ],
    },
    {
      id: 'functional-storage',
      heading: 'Functional Storage',
      body: [
        'Functional consent controls optional theme preference persistence in localStorage under the key theme. When functional consent is granted, your light or dark theme choice is saved; when it is off or withdrawn, the stored theme key is cleared and future visits use the default dark theme.',
        'Other localStorage and sessionStorage items support core features rather than personalization: guest favorites, the anonymous prompt copy counter (ui-hub-free-prompt-copies), AI trial state, plan and entitlement caches, catalog sync timestamps, view-count identifiers, push prompt and welcome flags, and Scan to Open origin. These remain available so browsing, sign-in, and limits continue to work; they are documented in the inventory below.',
      ],
    },
    {
      id: 'analytics',
      heading: 'Analytics and Measurement',
      body: [
        'With your analytics consent, UI HUB uses Google Analytics 4 (measurement ID G-QS3XBQBLW8) and Google Tag Manager (G-PY4YZGL7T3, container GT-K525T2H9) to understand page views and enhanced measurement events. Firebase Analytics is additionally initialized only on non-mobile browsers after analytics consent is granted.',
        'Google Consent Mode v2 starts with all signals denied in the page head. Granting analytics sends analytics_storage=granted via gtag("consent", "update", ...) and enables Firebase Analytics; rejecting or withdrawing sends analytics_storage=denied and disables Firebase Analytics collection. Google manages the _ga and _ga_* cookie lifetimes; UI HUB does not set a fixed expiration for them.',
      ],
    },
    {
      id: 'advertising-status',
      heading: 'Advertising and Tracking Status',
      body: [
        'UI HUB does not currently load an advertising script (such as adsbygoogle.js) and does not serve Google AdSense advertisements or personalized ads. The google-adsense-account verification meta tag and Google ad-domain preconnects in the page head are retained only as account verification metadata; they are not active advertising.',
        'Because no advertising integration is active, the Advertising category is unavailable and the Google Consent Mode ad signals (ad_storage, ad_user_data, ad_personalization) remain denied, including when you accept all optional categories. No advertising cookies are used for cross-site profiling.',
      ],
    },
    {
      id: 'third-party-tech',
      heading: 'Third-Party Technologies',
      body: [
        'Google provides Analytics 4, Tag Manager, and Firebase Authentication (and consent-dependent Firebase Analytics on desktop). These are the third-party technologies that may process measurement data or set browser storage as described above.',
        'Razorpay handles payment checkout and may set its own provider-managed cookies during a purchase; those are governed by Razorpay\'s privacy policy at https://razorpay.com/privacy. Other infrastructure providers such as Brevo, Vercel, Render, MongoDB Atlas, Cloudinary, and Upstash support email, hosting, data storage, media, and rate limiting; they are service providers, not necessarily browser cookie providers, and no cookie names or expirations are attributed to them here.',
      ],
    },
    {
      id: 'inventory',
      heading: 'Cookie and Storage Inventory',
      body: [
        'The table below lists verified browser storage names used by the frontend. Expiration or retention is stated only where it is set or defined by UI HUB; where a provider manages the lifetime, this is noted explicitly.',
      ],
      extra: <InventoryTable />,
    },
    {
      id: 'browser-controls',
      heading: 'Managing Cookies in Your Browser',
      body: [
        'You can view, block, or delete cookies and site data through your browser settings. Consult your browser\'s help documentation for the exact steps. Deleting site data clears the consent cookies and localStorage mirrors, so the consent banner will appear again on your next visit.',
        'Blocking all cookies or site storage can prevent staying signed in between visits and may affect features that rely on local state. To opt out of Google Analytics specifically, you can install the Google Analytics Opt-out Browser Add-on at https://tools.google.com/dlpage/gaoptout.',
      ],
    },
    {
      id: 'withdrawal',
      heading: 'Consent Withdrawal and Updates',
      body: [
        'You can withdraw or change your consent at any time using Reset Preferences above or the preference controls. Resetting deletes ui_hub_cookie_consent, ui_hub_cookie_prefs, ui_hub_consent_status, and ui_hub_consent_prefs, sets Google Consent Mode signals back to denied, disables Firebase Analytics, clears the stored theme preference, and reopens the consent banner.',
        'Under India\'s DPDP Act 2023 and the DPDP Rules 2025 (as applicable based on their commencement), consent must be freely given, specific, informed, and withdrawable as easily as it is given. Material changes to these practices are reflected by the "Last updated" date at the top of this page.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact and Privacy Information',
      body: [
        'For how personal data is collected and handled, read our Privacy Policy linked below. For questions about cookies or consent, contact Jainil Patel, the operator of UI HUB, through https://github.com/jainil224/UI-HUB- or the contact channels in the site footer.',
      ],
      extra: (
        <Link
          to="/privacy"
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white border-2 border-black text-[11px] font-black uppercase tracking-widest brutal-shadow-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
        >
          <Link2 size={13} />
          Read the Privacy Policy
          <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      ),
    },
  ];

  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Settings"
      subtitle="Understand browser cookies and storage, manage optional consent, and withdraw your choices at any time."
      updatedLabel="Last updated"
      updatedDate="December 26, 2026"
    >
      <LegalContent sections={sections} />
    </LegalPage>
  );
};

export default CookieSettingsPage;