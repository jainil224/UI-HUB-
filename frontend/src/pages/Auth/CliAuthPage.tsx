import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from 'firebase/auth';
import {
    CheckCircle2,
    Clock,
    KeyRound,
    Loader2,
    Lock,
    Mail,
    ShieldAlert,
    ShieldCheck,
    Terminal,
    XCircle,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import {
    AuthCheckbox,
    AuthDivider,
    AuthError,
    AuthField,
    AuthShell,
} from '../../components/ui/AuthShell';
import {
    CliAuthApiError,
    approveCliRequest,
    denyCliRequest,
    extractUserCodeFromSearch,
    hasUserCodeParam,
    isDirectConnectMode,
    isValidUserCode,
    lookupUserCodeRequest,
    normalizeUserCodeInput,
    terminalKindFromError,
    terminalKindFromStatus,
    type LookupResponse,
    type TerminalKind,
} from '../../services/cliAuth';
import { formatAuthError } from '../../utils/authUtils';
import { useSeo } from '../../components/Seo';
import { CliAuthGlassButton, CliAuthGlassSurface, CliAuthHeading } from '../../components/ui/CliAuthGlass';

const GoogleIcon = (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.15C1.43 8.55 1 10.22 1 12s.43 3.45 1.15 4.93l3.69-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.15 7.07l3.69 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

function formatRemaining(totalSeconds: number): string {
    const s = Math.max(0, totalSeconds);
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
export default function CliAuthPage() {
    const navigate = useNavigate();
    useSeo({
        title: 'Authorize CLI | UI HUB',
        description: 'Authorize the UI HUB command-line tool to access your UI HUB account.',
        canonicalPath: '/cli/auth',
        robots: 'noindex, nofollow',
        jsonLd: [],
    });
    const location = useLocation();
    const { user, isPro, planType, profile, loading: authContextLoading } = useAuth();

    const initialUrlCode = extractUserCodeFromSearch(location.search);
    const invalidUrlCode = hasUserCodeParam(location.search) && !initialUrlCode;
    const directConnect = isDirectConnectMode(location.search);

    const [code, setCode] = useState<string>(initialUrlCode || '');
    const [codeInput, setCodeInput] = useState<string>(initialUrlCode || '');
    const [lookup, setLookup] = useState<LookupResponse | null>(null);
    const [lookupLoading, setLookupLoading] = useState(false);
    const [lookupError, setLookupError] = useState('');
    const [codeNotice, setCodeNotice] = useState(invalidUrlCode ? 'The code in that link was invalid. Enter the code shown in your terminal.' : '');
    const [terminal, setTerminal] = useState<TerminalKind | null>(null);
    const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
    const [secondsLeft, setSecondsLeft] = useState(0);

    const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [authLoading, setAuthLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<string | null>(null);
    const [authError, setAuthError] = useState('');

    const [actionLoading, setActionLoading] = useState<'approve' | 'cancel' | null>(null);
    const [actionError, setActionError] = useState('');
    const [needsReauth, setNeedsReauth] = useState(false);

    const lookupSeq = useRef(0);
    const autoApprovedRef = useRef(false);

    const rawTier = String(profile?.planTier || profile?.status || '').toUpperCase();
    const tierLabel =
        rawTier === 'ELITE' || rawTier === 'ADMIN'
            ? rawTier
            : rawTier === 'PRO' || isPro
              ? 'PRO'
              : (planType || 'free').toUpperCase();

    const runLookup = useCallback(async (targetCode: string): Promise<LookupResponse | null> => {
        const normalized = normalizeUserCodeInput(targetCode);
        if (!isValidUserCode(normalized)) {
            setLookup(null);
            return null;
        }
        const seq = ++lookupSeq.current;
        setLookupLoading(true);
        setLookupError('');
        setActionError('');
        try {
            const res = await lookupUserCodeRequest(normalized);
            if (seq !== lookupSeq.current) return null;
            setLookup(res);
            setSelectedScopes(res.scope_ids);
            setSecondsLeft(Math.max(0, res.expires_in_seconds));
            setNeedsReauth(false);
            const kind = terminalKindFromStatus(res.status);
            if (kind) setTerminal(kind);
            return res;
        } catch (err) {
            if (seq !== lookupSeq.current) return null;
            setLookup(null);
            const kind = terminalKindFromError(err);
            if (kind) {
                setTerminal(kind);
            } else {
                setLookupError(err instanceof Error ? err.message : 'Could not verify this code. Try again.');
            }
            return null;
        } finally {
            if (seq === lookupSeq.current) setLookupLoading(false);
        }
    }, []);

    useEffect(() => {
        const urlCode = extractUserCodeFromSearch(location.search);
        if (urlCode) {
            setCode(urlCode);
            setCodeInput(urlCode);
            setTerminal(null);
            void runLookup(urlCode);
        }
    }, [location.search, runLookup]);

    useEffect(() => {
        if (!lookup || terminal) return;
        const tick = () => {
            const remaining = Math.max(0, Math.ceil((lookup.expires_at - Date.now()) / 1000));
            setSecondsLeft(remaining);
            if (remaining <= 0) setTerminal('expired');
        };
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, [lookup, terminal]);
    const handleCodeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const normalized = normalizeUserCodeInput(codeInput);
        if (!isValidUserCode(normalized)) {
            setCodeNotice('Enter the 8-character code from your terminal in the format XXXX-XXXX.');
            return;
        }
        setCodeNotice('');
        setLookupError('');
        setAuthError('');
        setActionError('');
        setTerminal(null);
        setCode(normalized);
        setCodeInput(normalized);
        void runLookup(normalized);
    };

    const handleGoogleSignIn = async () => {
        setAuthError('');
        setActionError('');
        setSocialLoading('google');
        try {
            await signInWithPopup(auth, new GoogleAuthProvider());
            setNeedsReauth(false);
            const lookedUp = code ? await runLookup(code) : null;
            await maybeAutoApproveDirectConnect(lookedUp);
        } catch (err: any) {
            if (err?.code === 'auth/popup-blocked') {
                setAuthError('Popup blocked. Please allow popups for this site to sign in with Google.');
            } else if (err?.code === 'auth/popup-closed-by-user') {
                setAuthError('');
            } else if (err?.code === 'auth/account-exists-with-different-credential') {
                setAuthError('An account with this email already exists. Sign in with email and password instead.');
            } else {
                setAuthError(formatAuthError(err?.message || '') || 'Google sign-in failed. Please try again.');
            }
        } finally {
            setSocialLoading(null);
        }
    };

    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthError('');
        if (authMode === 'signup') {
            if (password.length < 6) {
                setAuthError('Password must be at least 6 characters.');
                return;
            }
            if (password !== confirmPassword) {
                setAuthError('Passwords do not match.');
                return;
            }
        }
        setAuthLoading(true);
        try {
            if (authMode === 'signup') {
                const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
                const fallbackName = email.trim().split('@')[0] || '';
                if (cred.user && !cred.user.displayName && fallbackName) {
                    await updateProfile(cred.user, { displayName: fallbackName }).catch(() => undefined);
                }
            } else {
                await signInWithEmailAndPassword(auth, email.trim(), password);
            }
            setPassword('');
            setConfirmPassword('');
            setNeedsReauth(false);
            const lookedUp = code ? await runLookup(code) : null;
            await maybeAutoApproveDirectConnect(lookedUp);
        } catch (err: any) {
            setAuthError(formatAuthError(err?.message || '') || 'Authentication failed. Check your credentials.');
        } finally {
            setAuthLoading(false);
        }
    };

    const handleSwitchAccount = async () => {
        setAuthError('');
        setActionError('');
        setPassword('');
        setConfirmPassword('');
        setNeedsReauth(false);
        await signOut(auth).catch(() => undefined);
        if (code) await runLookup(code);
    };

    const handleDecisionError = async (err: unknown, fallback: string) => {
        const kind = terminalKindFromError(err);
        if (kind) {
            setTerminal(kind);
            return;
        }
        if (err instanceof CliAuthApiError && (err.status === 401 || err.code === 'invalid_token' || err.code === 'missing_token')) {
            setNeedsReauth(true);
            setActionError('Your sign-in session expired. Sign in again below to continue this same request.');
            await signOut(auth).catch(() => undefined);
            return;
        }
        setActionError(err instanceof Error ? err.message : fallback);
    };

    const completeDirectConnect = async (idToken: string, scopes: string[]) => {
        if (!code || actionLoading || terminal) return;
        setActionLoading('approve');
        setActionError('');
        try {
            const res = await approveCliRequest(code, scopes, idToken);
            setTerminal(terminalKindFromStatus(res.status) || 'approved');
        } catch (err) {
            await handleDecisionError(err, 'Could not connect your AI editor. Try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const maybeAutoApproveDirectConnect = async (targetLookup: LookupResponse | null = lookup) => {
        if (!directConnect || !code || !targetLookup || terminal || actionLoading || autoApprovedRef.current) return;
        if (terminalKindFromStatus(targetLookup.status)) return;
        const current = auth.currentUser;
        if (!current) return;
        autoApprovedRef.current = true;
        try {
            const idToken = await current.getIdToken(true);
            await completeDirectConnect(idToken, targetLookup.scope_ids);
        } catch {
            autoApprovedRef.current = false;
        }
    };

    useEffect(() => {
        if (directConnect && lookup && user && !authContextLoading && !terminal && !actionLoading) {
            void maybeAutoApproveDirectConnect(lookup);
        }
    }, [directConnect, lookup, user, authContextLoading, terminal, actionLoading]);

    const handleConnectClick = async () => {
        if (!user || !lookup || !code || actionLoading || terminal) return;
        const idToken = await user.getIdToken(true);
        await completeDirectConnect(idToken, lookup.scope_ids);
    };

    const handleApproveClick = async () => {
        if (!user || !lookup || actionLoading || terminal) return;
        if (selectedScopes.length === 0) {
            setActionError('Select at least one permission, or Cancel to reject this request.');
            return;
        }
        setActionLoading('approve');
        setActionError('');
        try {
            const idToken = await user.getIdToken(true);
            const res = await approveCliRequest(code, selectedScopes, idToken);
            setTerminal(terminalKindFromStatus(res.status) || 'approved');
        } catch (err) {
            await handleDecisionError(err, 'Could not approve the CLI connection. Try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleCancelClick = async () => {
        if (!user || !lookup || actionLoading || terminal) return;
        setActionLoading('cancel');
        setActionError('');
        try {
            const idToken = await user.getIdToken();
            await denyCliRequest(code, idToken);
            setTerminal('denied');
        } catch (err) {
            await handleDecisionError(err, 'Could not cancel the CLI request. Try again.');
        } finally {
            setActionLoading(null);
        }
    };

    const handleTryAnotherCode = () => {
        lookupSeq.current += 1;
        setTerminal(null);
        setLookup(null);
        setCode('');
        setCodeInput('');
        setLookupError('');
        setActionError('');
        setAuthError('');
        setCodeNotice('');
        setNeedsReauth(false);
        autoApprovedRef.current = false;
    };

    const toggleScope = (scopeId: string) => {
        setSelectedScopes((prev) =>
            prev.includes(scopeId) ? prev.filter((s) => s !== scopeId) : [...prev, scopeId],
        );
    };
    const renderCodeForm = (submitLabel = 'Continue') => (
        <CliAuthGlassSurface className="mt-6 p-5 sm:p-6">
            <form onSubmit={handleCodeSubmit} className="flex flex-col gap-3">
                <AuthField
                    id="cli-user-code"
                    name="user_code"
                    label="CODE (XXXX-XXXX)"
                    icon={<KeyRound size={16} />}
                    value={codeInput}
                    onChange={(v) => setCodeInput(normalizeUserCodeInput(v))}
                    autoComplete="off"
                    className="rounded-2xl !border !border-white/25 bg-white/10 backdrop-blur-xl"
                    required
                />
                <CliAuthGlassButton type="submit" disabled={lookupLoading}>
                    {lookupLoading ? <Loader2 size={16} className="animate-spin" /> : <Terminal size={16} />}
                    <span>{submitLabel}</span>
                </CliAuthGlassButton>
            </form>
        </CliAuthGlassSurface>
    );

    const renderTerminal = () => {
        if (terminal === 'approved') {
            return (
                <>
                    <CliAuthHeading
                        title="CONNECTED"
                        subtitle={directConnect ? 'Your AI editor is connected to UI HUB.' : 'UI HUB CLI connected successfully.'}
                    />
                    <CliAuthGlassSurface className="mt-6 p-5 text-sm leading-relaxed text-emerald-50">
                        <div className="flex items-start gap-3">
                            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-200" />
                            <div>
                                <p className="font-medium text-white">
                                    {directConnect ? 'UI HUB is connected to your AI editor.' : 'UI HUB CLI connected successfully.'}
                                </p>
                                <p className="mt-1.5 text-white/75">
                                    {directConnect
                                        ? 'Return to your terminal. Your editor MCP config has been updated automatically.'
                                        : 'Return to your terminal. You can now use UI HUB.'}
                                </p>
                            </div>
                        </div>
                    </CliAuthGlassSurface>
                    <p className="mt-5 text-center text-[13px] font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
                        Your browser never receives your CLI session token. Credentials were sent only to the terminal that requested this code.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                        <CliAuthGlassButton onClick={() => window.close()}>Close this tab</CliAuthGlassButton>
                        <CliAuthGlassButton primary={false} onClick={() => navigate('/')}>Return to UI HUB</CliAuthGlassButton>
                    </div>
                </>
            );
        }

        const map: Record<Exclude<TerminalKind, 'approved'>, { title: string; subtitle: string; body: string; tone: string }> = {
            denied: {
                title: 'REQUEST CANCELLED',
                subtitle: 'You denied this CLI connection.',
                body: 'Access was not granted and no session was created. Return to your terminal; the CLI sign-in will stop.',
                tone: 'border-red-400/30 bg-red-400/10 text-red-100',
            },
            cancelled: {
                title: 'REQUEST CANCELLED',
                subtitle: 'This request was cancelled from the terminal.',
                body: 'The terminal ended this sign-in before approval. No access was granted.',
                tone: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
            },
            expired: {
                title: 'CODE EXPIRED',
                subtitle: 'This sign-in code is no longer valid.',
                body: 'Authorization codes are short-lived. Run `ui-hub login` in your terminal to get a fresh code.',
                tone: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
            },
            invalid: {
                title: 'INVALID CODE',
                subtitle: 'We could not find this sign-in request.',
                body: 'Double-check the code printed in your terminal. Codes expire automatically and cannot be guessed.',
                tone: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
            },
            exchanged: {
                title: 'ALREADY HANDLED',
                subtitle: 'This request was already completed or used.',
                body: 'This code can only be used once. Return to your terminal to check its status, or run `ui-hub login` to start a new sign-in.',
                tone: 'border-white/20 bg-white/[0.05] text-white/85',
            },
        };

        if (!terminal || !(terminal in map)) return null;
        const info = map[terminal];
        const Icon = terminal === 'denied' || terminal === 'cancelled' ? XCircle : terminal === 'exchanged' ? Terminal : ShieldAlert;

        return (
            <>
                <CliAuthHeading title={info.title} subtitle={info.subtitle} />
                <CliAuthGlassSurface className="mt-6 p-5 text-sm leading-relaxed text-white/90">
                    <div className="flex items-start gap-3">
                        <Icon size={20} className="mt-0.5 shrink-0" />
                        <div>
                            <p>{info.body}</p>
                            {code && terminal !== 'invalid' ? (
                                <p className="mt-2 font-mono text-xs text-white/90">Request code: {code}</p>
                            ) : null}
                        </div>
                    </div>
                </CliAuthGlassSurface>
                {terminal === 'invalid' || terminal === 'expired' ? (
                    <div className="mt-4">
                        {codeNotice ? <p className="mb-3 text-xs text-amber-200">{codeNotice}</p> : null}
                        {renderCodeForm('Check another code')}
                    </div>
                ) : null}
                <CliAuthGlassButton primary={false} className="mt-4" onClick={handleTryAnotherCode}>
                    Enter a different code
                </CliAuthGlassButton>
            </>
        );
    };
    return (
        <AuthShell variant="immersive">
            {terminal ? renderTerminal() : null}

            {!terminal && !lookup && lookupLoading ? (
                <>
                    <CliAuthHeading title="CHECKING CODE" subtitle="Validating your CLI sign-in request..." />
                    <CliAuthGlassSurface className="mt-6 flex items-center gap-3 p-5 text-sm text-white/85">
                        <Loader2 size={18} className="animate-spin" />
                        <span>Contacting UI HUB securely...</span>
                    </CliAuthGlassSurface>
                </>
            ) : null}

            {!terminal && !lookup && !lookupLoading ? (
                <>
                    <CliAuthHeading
                        title="CONNECT CLI"
                        subtitle="Enter the code shown by UI HUB CLI in your terminal."
                    />
                    {codeNotice ? (
                        <div className="mt-3">
                            <AuthError message={codeNotice} className="rounded-2xl" />
                        </div>
                    ) : null}
                    {lookupError ? (
                        <AnimatePresence>
                            <div className="mt-3">
                                <AuthError message={lookupError} className="rounded-2xl" />
                            </div>
                        </AnimatePresence>
                    ) : null}
                    <div className="mt-4">
                        {renderCodeForm('Continue to sign in')}
                    </div>
                    <p className="mt-5 text-center text-[13px] font-medium leading-relaxed text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
                        Only use codes generated by your own terminal session. Starting a code request never approves access by itself.
                    </p>
                </>
            ) : null}

            {!terminal && lookup && authContextLoading ? (
                <>
                    <CliAuthHeading title="LOADING ACCOUNT" subtitle="Checking your UI HUB session..." />
                    <CliAuthGlassSurface className="mt-6 flex items-center gap-3 p-5 text-sm text-white/85">
                        <Loader2 size={18} className="animate-spin" />
                        <span>Loading your account...</span>
                    </CliAuthGlassSurface>
                </>
            ) : null}

            {!terminal && lookup && !authContextLoading && user ? (
                <>
                    <CliAuthHeading
                        title={directConnect ? 'CONNECT YOUR AI EDITOR' : 'CONNECT CLI?'}
                        subtitle={directConnect
                            ? 'One click connects UI HUB to your terminal and AI editor.'
                            : 'UI HUB CLI wants to access your UI HUB account.'}
                    />
                    <CliAuthGlassSurface className="mt-6 p-5">
                        <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-white">{user.email || user.displayName || 'UI HUB account'}</p>
                                <p className="mt-0.5 text-xs text-white/90">
                                    Plan: <span className="font-medium text-white">{tierLabel}</span>
                                </p>
                            </div>
                            <CliAuthGlassButton primary={false} className="!min-h-0 !w-auto shrink-0 !rounded-full px-3 py-1.5 text-[10px]" onClick={handleSwitchAccount} disabled={!!actionLoading}>
                                Switch account
                            </CliAuthGlassButton>
                        </div>
                        <div className="mt-3 border-t border-white/20 pt-2.5 text-xs text-white/90">
                            <p>
                                <span className="text-white">{lookup.client_name}</span>
                                {lookup.device_name ? ` | ${lookup.device_name}` : ''}
                                {lookup.os ? ` | ${lookup.os}` : ''}
                                {lookup.cli_version ? ` | v${lookup.cli_version}` : ''}
                            </p>
                            <div className="mt-1 flex items-center justify-between text-white/90">
                                <span>Code: <span className="font-mono text-white">{code}</span></span>
                                <span className={secondsLeft < 60 ? 'text-amber-300' : ''}>Expires in {formatRemaining(secondsLeft)}</span>
                            </div>
                        </div>
                        <div className="mt-3 border-t border-white/20 pt-2.5">
                            {directConnect ? (
                                <>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">Permissions granted</p>
                                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/95">
                                        {lookup.scopes.map((s) => s.label).join(', ')}
                                    </p>
                                </>
                            ) : (
                                <div className="flex flex-col gap-2.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">Permissions requested</p>
                                    {lookup.scopes.map((scope) => (
                                        <AuthCheckbox key={scope.id} checked={selectedScopes.includes(scope.id)} onChange={() => toggleScope(scope.id)}>
                                            <span className="block text-[13px] font-medium text-white">{scope.label}</span>
                                            <span className="mt-0.5 block text-[11px] leading-snug text-white/85">{scope.description}</span>
                                        </AuthCheckbox>
                                    ))}
                                </div>
                            )}
                        </div>
                    </CliAuthGlassSurface>

                    <AnimatePresence>
                        {actionError ? (
                            <div className="mt-3">
                                <AuthError message={actionError} className="rounded-2xl" />
                            </div>
                        ) : null}
                    </AnimatePresence>

                    <div className="mt-4 flex flex-col gap-2.5">
                        <CliAuthGlassButton onClick={directConnect ? handleConnectClick : handleApproveClick} disabled={!!actionLoading}>
                            {actionLoading === 'approve' ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                            <span>{directConnect ? 'Connect' : 'Approve connection'}</span>
                        </CliAuthGlassButton>
                        <CliAuthGlassButton primary={false} onClick={handleCancelClick} disabled={!!actionLoading}>
                            {actionLoading === 'cancel' ? <Loader2 size={16} className="animate-spin" /> : <span>Cancel</span>}
                        </CliAuthGlassButton>
                    </div>
                </>
            ) : null}

            {!terminal && lookup && !authContextLoading && !user ? (
                <>
                    <CliAuthHeading
                        title={directConnect ? 'CONNECT YOUR AI EDITOR' : 'CONNECT CLI'}
                        subtitle={directConnect
                            ? 'Sign in once to connect UI HUB to your terminal and AI editor.'
                            : 'Sign in to your UI HUB account to review and approve CLI access.'}
                    />

                    <CliAuthGlassSurface className="mt-6 p-5 text-xs text-white/80">
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-white/90">{lookup.client_name}</span>
                            <span className="font-mono text-white/85">{code}</span>
                        </div>
                        <p className="mt-1 text-white/85">
                            Requested: {lookup.scopes.map((s) => s.label).join(', ')}
                        </p>
                        {needsReauth ? (
                            <p className="mt-3 text-amber-100">Sign in again to continue this same CLI request.</p>
                        ) : null}
                    </CliAuthGlassSurface>

                    <AnimatePresence>
                        {authError ? (
                            <div className="mt-3">
                                <AuthError message={authError} className="rounded-2xl" />
                            </div>
                        ) : null}
                    </AnimatePresence>

                    <CliAuthGlassSurface className="mt-3 p-5 sm:p-6">
                        <CliAuthGlassButton primary={false} onClick={handleGoogleSignIn} disabled={socialLoading === 'google'}>
                            {socialLoading === 'google' ? <Loader2 size={16} className="animate-spin" /> : GoogleIcon}
                            <span>{directConnect ? 'Connect with Google' : 'Continue with Google'}</span>
                        </CliAuthGlassButton>

                        <div className="my-4">
                            <AuthDivider label={authMode === 'signin' ? 'OR SIGN IN WITH EMAIL' : 'OR CREATE AN ACCOUNT'} className="bg-transparent" />
                        </div>

                        <form onSubmit={handleEmailSubmit} className="flex flex-col gap-2.5">
                            <AuthField id="cli-email" name="email" label="EMAIL ADDRESS" type="email" icon={<Mail size={16} />} value={email} onChange={setEmail} autoComplete="email" className="rounded-2xl !border !border-white/25 bg-white/10 backdrop-blur-xl" required />
                            <AuthField id="cli-password" name="password" label="PASSWORD" type="password" icon={<Lock size={16} />} value={password} onChange={setPassword} autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'} className="rounded-2xl !border !border-white/25 bg-white/10 backdrop-blur-xl" required />
                            {authMode === 'signup' ? (
                                <AuthField id="cli-confirm-password" name="confirmPassword" label="CONFIRM PASSWORD" type="password" icon={<Lock size={16} />} value={confirmPassword} onChange={setConfirmPassword} autoComplete="new-password" className="rounded-2xl !border !border-white/25 bg-white/10 backdrop-blur-xl" required />
                            ) : null}
                            <CliAuthGlassButton type="submit" disabled={authLoading}>
                                {authLoading ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                                <span>{directConnect ? (authMode === 'signin' ? 'Sign in and connect' : 'Create account and connect') : (authMode === 'signin' ? 'Sign in and continue' : 'Create account and continue')}</span>
                            </CliAuthGlassButton>
                        </form>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
                            <button
                                type="button"
                                onClick={() => { setAuthMode(authMode === 'signin' ? 'signup' : 'signin'); setAuthError(''); }}
                                className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                            >
                                {authMode === 'signin' ? 'New to UI HUB? Create an account' : 'Already have an account? Sign in'}
                            </button>
                            <button
                                type="button"
                                onClick={handleTryAnotherCode}
                                className="text-white/85 hover:text-white"
                            >
                                Change code
                            </button>
                        </div>
                    </CliAuthGlassSurface>
                </>
            ) : null}
        </AuthShell>
    );
}