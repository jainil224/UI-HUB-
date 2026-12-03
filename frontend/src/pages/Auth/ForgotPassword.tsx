import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { Mail, ArrowRight } from 'lucide-react';
import { formatAuthError } from '../../utils/authUtils';
import {
    AuthShell,
    AuthHeader,
    AuthError,
    AuthField,
    AuthSubmit,
    AuthSwitchLink,
    AuthExitLink,
    AuthComponentsLink,
} from '../../components/ui/AuthShell';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await sendPasswordResetEmail(auth, email);
            setSuccess(true);
        } catch (err: any) {
            setError(formatAuthError(err.message) || 'Failed to send reset link. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            footer={<AuthSwitchLink prompt="REMEMBERED YOUR CREDENTIALS?" to="/login" label="LOG IN HERE →" />}
        >
            <AnimatePresence mode="wait">
                {success ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        className="space-y-8"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.06]">
                                <Mail size={26} className="text-white/80" />
                            </div>
                            <div className="flex shrink-0 items-start gap-1.5">
                                <AuthComponentsLink className="mt-1 lg:hidden" />
                                <AuthExitLink className="mt-1" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h1 className="text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl lg:text-[42px]">
                                CHECK INBOX
                            </h1>
                            <p className="text-base leading-snug text-white/50">
                                We sent a recovery link to:
                                <br />
                                <span className="mt-1 inline-block break-all font-medium text-white/85">{email}</span>
                            </p>
                        </div>

                        <div className="space-y-1 rounded-[10px] border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[13px] leading-5">
                            <p className="font-medium text-white/80">Note:</p>
                            <p className="text-white/50">
                                Please check your <strong className="font-medium text-white/80">SPAM / Junk</strong> folder if not received in 60 seconds.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setSuccess(false)}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white/[0.04] text-[15px] font-medium text-white/85 transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                        >
                            SEND ANOTHER LINK
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35 }}
                    >
                        <AuthHeader title="PASSWORD RESET" subtitle="We'll email you a recovery link" />

                        <AnimatePresence>{error && <AuthError message={error} />}</AnimatePresence>

                        <form onSubmit={handleResetPassword} className="mt-7 sm:mt-9">
                            <AuthField
                                id="reset-email"
                                name="email"
                                label="REGISTERED EMAIL ADDRESS"
                                type="email"
                                icon={<Mail size={16} />}
                                value={email}
                                onChange={setEmail}
                                autoComplete="email"
                                required
                                disabled={loading}
                            />

                            <AuthSubmit label="SEND RECOVERY LINK" loading={loading} icon={<ArrowRight size={15} />} />
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </AuthShell>
    );
};

export default ForgotPassword;
