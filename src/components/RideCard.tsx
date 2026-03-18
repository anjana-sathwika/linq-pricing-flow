'use client';

import React from 'react';
import { Star, Clock, User as UserIcon, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Ride } from '@/lib/types';

interface RideCardProps {
    ride: Ride;
    onInterested: (rideId: string) => void;
}

export default function RideCard({ ride, onInterested }: RideCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass card flex flex-col gap-4"
        >
            <div className="flex items-center gap-4">
                <div className="relative">
                    <img
                        src={ride.userPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${ride.userName}`}
                        alt={ride.userName}
                        className="w-16 h-16 rounded-full border-2 border-white shadow-sm"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-xs font-bold px-1 rounded flex items-center gap-0.5">
                        4.8 <Star size={10} fill="currentColor" />
                    </div>
                </div>

                <div className="flex-1">
                    <h3 className="text-lg font-bold">{ride.userName}</h3>
                    <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                        <span className="flex items-center gap-1"><Clock size={14} /> {ride.time}</span>
                        <span className="flex items-center gap-1"><UserIcon size={14} /> {ride.gender || 'Any'}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mt-2 pt-4 border-t border-[var(--card-border)]">
                <div className="flex flex-col gap-1">
                    <div className="text-xs uppercase tracking-wider font-bold opacity-50">Route</div>
                    <div className="font-semibold text-sm">{ride.source} → {ride.destination}</div>
                </div>

                <button
                    onClick={() => onInterested(ride.id)}
                    className="btn btn-primary py-2 px-4 text-sm"
                >
                    Interested
                </button>
            </div>

            <div className="blur-box p-3 rounded-xl mt-1 text-center bg-black/5" style={{ filter: 'blur(4px)', userSelect: 'none' }}>
                <p className="text-xs font-medium">Contact: +91 98765 43210</p>
            </div>
            <div className="text-[10px] text-center mt-[-20px] font-bold uppercase tracking-widest text-[#6366f1] mb-2">
                Unlock to see contacts
            </div>

            <style jsx>{`
        .blur-box {
          background: rgba(0,0,0,0.05);
        }
      `}</style>
        </motion.div>
    );
}
