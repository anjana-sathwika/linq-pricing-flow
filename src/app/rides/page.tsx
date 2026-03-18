'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChevronLeft, Filter, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockRides } from '@/lib/mockData';
import RideCard from '@/components/RideCard';
import { Suspense } from 'react';

function RidesContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const source = searchParams.get('source');
    const destination = searchParams.get('destination');

    const [rides, setRides] = useState(mockRides);
    const [showMatchModal, setShowMatchModal] = useState(false);
    const [matchedRide, setMatchedRide] = useState<any>(null);

    const handleInterested = (rideId: string) => {
        const ride = rides.find(r => r.id === rideId);
        setMatchedRide(ride);
        setShowMatchModal(true);

        // In real app, create match in DB here
    };

    const handleGoToChat = () => {
        // Navigate to paywall/chat
        router.push(`/chat/${matchedRide.id}`);
    };

    return (
        <div className="py-6 min-h-screen">
            <header className="flex items-center justify-between mb-8">
                <button onClick={() => router.back()} className="p-2 glass rounded-full">
                    <ChevronLeft size={24} />
                </button>
                <div className="text-center">
                    <h2 className="text-lg font-bold">Available Rides</h2>
                    <p className="text-xs text-muted" style={{ color: 'var(--text-muted)' }}>
                        {source} to {destination}
                    </p>
                </div>
                <button className="p-2 glass rounded-full">
                    <Filter size={24} />
                </button>
            </header>

            <div className="flex flex-col gap-4">
                {rides.map((ride, index) => (
                    <RideCard
                        key={ride.id}
                        ride={ride}
                        onInterested={handleInterested}
                    />
                ))}
            </div>

            <AnimatePresence>
                {showMatchModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass p-8 rounded-3xl w-full max-w-sm text-center shadow-2xl"
                        >
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/40">
                                <Users size={40} color="white" />
                            </div>
                            <h3 className="text-2xl font-black mb-3">🎉 It's a Match!</h3>
                            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
                                You and <strong>{matchedRide?.userName}</strong> are going the same route.
                            </p>

                            <button
                                onClick={handleGoToChat}
                                className="btn btn-primary w-full py-4 mb-4 text-lg"
                            >
                                Start Chat (₹9)
                            </button>

                            <button
                                onClick={() => setShowMatchModal(false)}
                                className="text-sm font-semibold opacity-60"
                            >
                                Maybe Later
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function RidesPage() {
    return (
        <Suspense fallback={<div className="py-12 text-center font-bold">Loading rides...</div>}>
            <RidesContent />
        </Suspense>
    );
}
