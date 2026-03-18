'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuthPage() {
    const router = useRouter();
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [loading, setLoading] = useState(false);

    const handleSendOTP = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate Firebase OTP Send
        setTimeout(() => {
            setStep('otp');
            setLoading(false);
        }, 1500);
    };

    const handleVerifyOTP = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate Verify
        setTimeout(() => {
            router.push('/');
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="py-12 min-h-screen flex flex-col justify-center">
            <header className="mb-12 text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12">
                    <ShieldCheck size={40} className="text-primary" />
                </div>
                <h1 className="text-3xl font-black">Welcome to LinQ</h1>
                <p className="mt-2 opacity-60">Join the movement of shared journeys.</p>
            </header>

            <div className="glass p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {step === 'phone' ? (
                        <motion.form
                            key="phone"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            onSubmit={handleSendOTP}
                        >
                            <label className="block text-sm font-bold mb-4">Mobile Number</label>
                            <div className="relative mb-8">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-primary">+91</span>
                                <input
                                    type="tel"
                                    placeholder="00000 00000"
                                    className="pl-14 py-4 text-lg font-bold"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary w-full py-4 text-lg font-black gap-2"
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : 'Get OTP'} <ArrowRight size={20} />
                            </button>
                        </motion.form>
                    ) : (
                        <motion.form
                            key="otp"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            onSubmit={handleVerifyOTP}
                        >
                            <label className="block text-sm font-bold mb-4">Verification Code</label>
                            <input
                                type="text"
                                placeholder="• • • • • •"
                                className="text-center text-3xl tracking-[1rem] py-4 font-black mb-8"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                required
                            />
                            <button
                                type="submit"
                                className="btn btn-primary w-full py-4 text-lg font-black gap-2"
                                disabled={loading}
                            >
                                {loading ? 'Verifying...' : 'Verify & Continue'} <ArrowRight size={20} />
                            </button>
                            <p className="text-center mt-6 text-sm">
                                Didn't receive code? <button type="button" className="text-primary font-bold">Resend</button>
                            </p>
                        </motion.form>
                    )}
                </AnimatePresence>
            </div>

            <p className="mt-12 text-center text-[10px] uppercase tracking-widest font-bold opacity-40">
                By continuing, you agree to our Terms & Privacy Policy
            </p>
        </div>
    );
}
