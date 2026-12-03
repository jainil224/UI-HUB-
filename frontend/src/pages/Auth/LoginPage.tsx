import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { formatAuthError } from '../../utils/authUtils';
import { useAuth } from '../../context/AuthContext';
import {
    AuthShell,
    AuthHeader,
    AuthError,
    AuthDivider,
    AuthSocialButton,
    AuthField,
    AuthCheckbox,
    AuthSubmit,
    AuthSwitchLink,
} from '../../components/ui/AuthShell';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState<string | null>(null);
    const navigate = useNavigate();
    const { user } = useAuth();

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleGoogleSignIn = async () => {
        setError('');
        setSocialLoading('google');

        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            if (result.user) {
                navigate('/');
            }
        } catch (err: any) {
            if (err.code === 'auth/popup-blocked') {
                setError('Popup blocked! Please allow popups for this site to sign in.');
            } else if (err.code === 'auth/account-exists-with-different-credential') {
                setError('An account already exists with the same email address but different sign-in credentials. Please sign in using the correct provider.');
            } else if (err.code === 'auth/operation-not-allowed') {
                setError('Google sign-in is not enabled. Please enable it in your Firebase Console under Authentication > Sign-in method.');
            } else if (err.code === 'auth/configuration-not-found') {
                setError('Firebase configuration for Google sign-in is missing. Please check your settings.');
            } else {
                setError(formatAuthError(err.message) || 'Failed to sign in with Google.');
            }
        } finally {
            setSocialLoading(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err: any) {
            setError(formatAuthError(err.message) || 'Failed to sign in. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const GoogleIcon = (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.15C1.43 8.55 1 10.22 1 12s.43 3.45 1.15 4.93l3.69-2.84z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.15 7.07l3.69 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    );

    return (
        <AuthShell
            footer={<AuthSwitchLink prompt="DON'T HAVE AN ACCOUNT?" to="/signup" label="CREATE ONE FREE →" />}
        >
            <AuthHeader title="SIGN IN" subtitle="Enter credentials to access your console" />

            <AnimatePresence>{error && <AuthError message={error} />}</AnimatePresence>

            <AuthSocialButton
                label="Continue with Google"
                icon={GoogleIcon}
                onClick={handleGoogleSignIn}
                loading={socialLoading === 'google'}
            />

            <AuthDivider label="OR SIGN IN WITH EMAIL" />

            <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-4">
                <AuthField
                    id="login-email"
                    name="email"
                    label="EMAIL ADDRESS"
                    type="email"
                    icon={<Mail size={16} />}
                    value={email}
                    onChange={setEmail}
                    autoComplete="email"
                    required
                />

                <AuthField
                    id="login-password"
                    name="password"
                    label="PASSWORD"
                    type={showPassword ? 'text' : 'password'}
                    icon={<Lock size={16} />}
                    value={password}
                    onChange={setPassword}
                    autoComplete="current-password"
                    required
                    trailing={
                        <button
                            type="button"
                            onClick={() => setShowPassword((visible) => !visible)}
                            onMouseDown={(event) => event.preventDefault()}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="shrink-0 rounded-md p-1 text-white/40 transition-colors hover:text-white"
                        >
                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                    }
                />

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-1">
                    <AuthCheckbox checked={rememberMe} onChange={() => setRememberMe((value) => !value)}>
                        REMEMBER ME
                    </AuthCheckbox>

                    <Link
                        to="/forgot-password"
                        className="text-[13px] font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                        FORGOT PASSWORD?
                    </Link>
                </div>

                <AuthSubmit label="SIGN IN" loading={loading} icon={<ArrowRight size={15} />} />
            </form>
        </AuthShell>
    );
};

export default LoginPage;
