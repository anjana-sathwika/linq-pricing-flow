'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, CheckCircle, ArrowRight, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RideCompletionPage() {
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleRate = (val: number) => {
        setRating(val);
        // In real app, update rating in Firestore
    };

    const handleFinish = () => {
        router.push('/');
    };

    if (submitted) {
        return (
            <div className="py-12 min-h-screen flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-xl"
                >
                    <CheckCircle size={48} color="white" />
                </motion.div>
                <h2 className="text-3xl font-black mb-4">Awesome!</h2>
                <p className="mb-12 font-medium opacity-60">Thanks for sharing the ride and making the world a bit greener.</p>

                <div className="glass p-6 rounded-3xl w-full mb-8">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Refer & Earn</p>
                    <h3 className="text-lg font-bold mb-2">Gift 3 Unlocks to a Friend</h3>
                    <p className="text-sm mb-6 opacity-60">Invite someone and you both get 3 free chat unlocks.</p>
                    <button className="btn btn-primary w-full gap-2 py-4">
                        <Share2 size={18} /> Invite Friends
                    </button>
                </div>

                <button onClick={handleFinish} className="text-sm font-bold opacity-60">
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="py-12 min-h-screen flex flex-col">
            <header className="mb-12 text-center">
                <h1 className="text-3xl font-black">Ride Completed!</h1>
                <p className="mt-2 opacity-60">How was your journey with <strong>Rahul Sharma</strong>?</p>
            </header>

            <div className="flex-1">
                <div className="flex justify-center gap-2 mb-12">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            onClick={() => handleRate(star)}
                            className="p-1"
                        >
                            <Star
                                size={48}
                                fill={(hover || rating) >= star ? 'var(--primary)' : 'none'}
                                color={(hover || rating) >= star ? 'var(--primary)' : 'var(--text-muted)'}
                                className="transition-all duration-200"
                                style={{ transform: (hover || rating) === star ? 'scale(1.2)' : 'scale(1)' }}
                            />
                        </button>
                    ))}
                </div>

                <div className="glass p-6 rounded-3xl mb-8">
                    <label className="block text-sm font-bold mb-3">Add a Review (Optional)</label>
                    <textarea
                        placeholder="Help others by sharing your experience..."
                        className="w-full p-4 rounded-2xl glass border-none focus:ring-2 ring-primary h-32"
                    ></textarea>
                </div>
            </div>

            <button
                onClick={() => setSubmitted(true)}
                className="btn btn-primary w-full py-4 text-lg font-black gap-2"
                disabled={rating === 0}
            >
                Submit Review <ArrowRight size={20} />
            </button>

            <div className="mt-8 text-center">
                <p className="flex items-center justify-center gap-2 font-medium">
                    <span className="text-primary">🔥</span>
                    <strong>42 people</strong> are traveling your route tomorrow
                </p>
                <button className="mt-4 text-sm font-bold text-primary">See More Rides</button>
            </div>
        </div>
    );
}
