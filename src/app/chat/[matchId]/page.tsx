'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Lock, CheckCircle, Zap, Shield, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Script from 'next/script';
import { useAuth } from '@/context/AuthContext';

export default function ChatPage() {
    const { user, useFreeUnlock } = useAuth();
    const router = useRouter();
    const { matchId } = useParams();

    const [isUnlocked, setIsUnlocked] = useState(false);
    const [hasFreeUnlock, setHasFreeUnlock] = useState(user?.freeUnlocks ? user.freeUnlocks > 0 : true);
    const [messages, setMessages] = useState([
        { id: '1', senderId: 'bot', text: 'Where should we meet?', time: '10:30 AM' },
    ]);
    const [inputText, setInputText] = useState('');

    const plans = [
        { id: 'free', name: 'Free Unlock', price: 0, description: '1 left for today', isFree: true },
        { id: 'single', name: 'Single Unlock', price: 9, description: 'Unlock this chat' },
        { id: 'sub-1', name: '1 Route', price: 49, description: '7 days validity' },
        { id: 'sub-3', name: '3 Routes', price: 99, description: 'Most Popular', popular: true },
        { id: 'sub-all', name: 'All Routes', price: 199, description: 'Infinite rides' },
    ];

    const handlePayment = async (planId: string) => {
        if (planId === 'free') {
            await useFreeUnlock();
            setIsUnlocked(true);
            setHasFreeUnlock(false);
            return;
        }

        const plan = plans.find(p => p.id === planId);
        if (!plan) return;

        try {
            // 1. Create order on server
            const res = await fetch('/api/razorpay/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: plan.price, receipt: `receipt_${matchId}_${Date.now()}` }),
            });
            const order = await res.json();

            // 2. Initialize Razorpay
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: 'LinQ - GoTogetherRides',
                description: `Unlock chat: ${plan.name}`,
                order_id: order.id,
                handler: async function (response: any) {
                    // 3. Verify payment on server
                    const verifyRes = await fetch('/api/razorpay/verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(response),
                    });
                    const result = await verifyRes.json();
                    if (result.message) {
                        setIsUnlocked(true);
                    }
                },
                prefill: {
                    name: 'User Name',
                    email: 'user@example.com',
                    contact: '9999999999',
                },
                theme: {
                    color: "#6366f1",
                },
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error('Payment failed:', error);
            // Fallback for simulation if keys are missing
            alert('Simulating payment success for demo purposes...');
            setIsUnlocked(true);
        }
    };

    const handleSend = () => {
        if (inputText.trim()) {
            setMessages([...messages, {
                id: Date.now().toString(),
                senderId: 'user',
                text: inputText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            setInputText('');
        }
    };

    if (!isUnlocked) {
        return (
            <div className="py-6 min-h-screen flex flex-col">
                <Script src="https://checkout.razorpay.com/v1/checkout.js" />
                <header className="flex items-center gap-4 mb-12">
                    <button onClick={() => router.back()} className="p-2 glass rounded-full">
                        <ChevronLeft size={24} />
                    </button>
                    <h2 className="text-xl font-black">Unlock Chat</h2>
                </header>

                <div className="flex-1">
                    <div className="text-center mb-12">
                        <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Lock size={40} className="text-indigo-600" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Coordinate your ride!</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Unlock messaging to discuss pickup points and timing.</p>
                    </div>

                    <div className="grid gap-4 mb-8">
                        {plans.map((plan) => {
                            if (plan.id === 'free' && !hasFreeUnlock) return null;
                            return (
                                <motion.div
                                    key={plan.id}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handlePayment(plan.id)}
                                    className={`glass card flex items-center justify-between p-5 relative border-2 ${plan.popular ? 'border-primary' : plan.id === 'free' ? 'border-green-500 bg-green-50/10' : 'border-transparent'}`}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {plan.popular && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                                            Best Value
                                        </div>
                                    )}
                                    <div>
                                        <h4 className={`font-bold text-lg ${plan.id === 'free' ? 'text-green-600' : ''}`}>{plan.name}</h4>
                                        <p className="text-xs opacity-60">{plan.description}</p>
                                    </div>
                                    <div className={`text-2xl font-black ${plan.id === 'free' ? 'text-green-600' : 'text-primary'}`}>
                                        {plan.id === 'free' ? 'FREE' : `₹${plan.price}`}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-auto pt-6 text-center text-xs opacity-50 flex items-center justify-center gap-4">
                    <span className="flex items-center gap-1"><Shield size={12} /> Secure Payment</span>
                    <span className="flex items-center gap-1"><Zap size={12} /> Instant Unlock</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen py-6">
            <header className="flex items-center gap-4 mb-6 pb-4 border-b border-[var(--card-border)]">
                <button onClick={() => router.back()} className="p-2 glass rounded-full">
                    <ChevronLeft size={24} />
                </button>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                        RS
                    </div>
                    <div>
                        <h2 className="text-sm font-bold">Rahul Sharma</h2>
                        <p className="text-[10px] uppercase font-bold text-green-500">Online</p>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto mb-4 flex flex-col gap-4">
                <div className="bg-amber-50 p-3 rounded-2xl text-[10px] font-medium text-amber-800 flex items-center gap-2 mb-4">
                    <Shield size={14} /> Chats are monitored for safety. Never share personal bank details.
                </div>

                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex flex-col ${msg.senderId === 'user' ? 'items-end' : 'items-start'}`}
                    >
                        <div className={`max-w-[80%] p-4 rounded-3xl ${msg.senderId === 'user' ? 'bg-primary text-white rounded-tr-none' : 'glass rounded-tl-none'}`}>
                            <p className="text-sm font-medium">{msg.text}</p>
                        </div>
                        <span className="text-[9px] mt-1 px-2 opacity-50 font-bold uppercase">{msg.time}</span>
                    </div>
                ))}
            </div>

            <div className="mt-auto">
                <div className="flex gap-2 overflow-x-auto mb-4 pb-2 scrollbar-none">
                    {["Where should we meet?", "I’ll reach in 10 mins", "Can we split costs?", "Which car?"].map((reply) => (
                        <button
                            key={reply}
                            onClick={() => setInputText(reply)}
                            className="glass px-4 py-2 rounded-full whitespace-nowrap text-xs font-semibold"
                        >
                            {reply}
                        </button>
                    ))}
                </div>

                <div className="flex gap-3 items-center">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="mb-0 flex-1 p-4 rounded-3xl glass"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-lg"
                    >
                        <Send size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
}
