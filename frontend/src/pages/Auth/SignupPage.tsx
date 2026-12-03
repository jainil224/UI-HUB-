import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { Mail, Lock, ArrowRight, Eye, EyeOff, User } from 'lucide-react';
import { formatAuthError } from '../../utils/authUtils';
import { useAuth } from '../../context/AuthContext';
import {
    AuthShell,
    AuthHeader,
    AuthError,
    AuthDivider,
    AuthSocialButton,
    AuthField,
    AuthSubmit,
    AuthSwitchLink,
} from '../../components/ui/AuthShell';

const SignupPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    const handleGoogleSignUp = async () => {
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
                setError('Popup blocked! Please allow popups for this site to sign up.');
            } else if (err.code === 'auth/operation-not-allowed') {
                setError('Google sign-up is not enabled. Please enable it in your Firebase Console under Authentication > Sign-in method.');
            } else if (err.code === 'auth/configuration-not-found') {
                setError('Firebase configuration for Google sign-up is missing. Please check your settings.');
            } else {
                setError(formatAuthError(err.message) || 'Failed to sign up with Google.');
            }
        } finally {
            setSocialLoading(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setLoading(false);
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, {
                displayName: name
            });

            navigate('/');
        } catch (err: any) {
            setError(formatAuthError(err.message) || 'Failed to create account. Please try again.');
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
            footer={<AuthSwitchLink prompt="ALREADY HAVE AN ACCOUNT?" to="/login" label="LOG IN HERE →" />}
        >
            <AuthHeader title="GET STARTED" subtitle="Create your account in under 30 seconds" />

            <AnimatePresence>{error && <AuthError message={error} />}</AnimatePresence>

            <AuthSocialButton
                label="Continue with Google"
                icon={GoogleIcon}
                onClick={handleGoogleSignUp}
                loading={socialLoading === 'google'}
            />

            <AuthDivider label="OR SIGN UP WITH EMAIL" />

            <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-4 lg:space-y-3">
                <AuthField
                    id="signup-name"
                    name="name"
                    label="FULL NAME"
                    icon={<User size={16} />}
                    value={name}
                    onChange={setName}
                    autoComplete="name"
                    required
                />

                <AuthField
                    id="signup-email"
                    name="email"
                    label="EMAIL ADDRESS"
                    type="email"
                    icon={<Mail size={16} />}
                    value={email}
                    onChange={setEmail}
                    autoComplete="email"
                    required
                />

                <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2 lg:gap-3">
                    <AuthField
                        id="signup-password"
                        name="new-password"
                        label="PASSWORD"
                        type={showPassword ? 'text' : 'password'}
                        icon={<Lock size={16} />}
                        value={password}
                        onChange={setPassword}
                        autoComplete="new-password"
                        required
                        trailing={
                            <button
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                onMouseDown={(event) => event.preventDefault()}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                className="shrink-0 rounded-md p-1 text-white/40 transition-colors hover:text-white"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        }
                    />

                    <AuthField
                        id="signup-confirm-password"
                        name="confirm-password"
                        label="CONFIRM"
                        type={showConfirmPassword ? 'text' : 'password'}
                        icon={<Lock size={16} />}
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        autoComplete="new-password"
                        required
                        trailing={
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword((visible) => !visible)}
                                onMouseDown={(event) => event.preventDefault()}
                                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                className="shrink-0 rounded-md p-1 text-white/40 transition-colors hover:text-white"
                            >
                                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        }
                    />
                </div>

                <AuthSubmit label="CREATE FREE ACCOUNT" loading={loading} icon={<ArrowRight size={15} />} />
            </form>
        </AuthShell>
    );
};

export default SignupPage;
