'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const router = useRouter();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Simulated dynamic traveler count
  const travelerCount = 42; // Constant during SSR/Hydration to avoid mismatch

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (source && destination) {
      router.push(`/rides?source=${source}&destination=${destination}&date=${date}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen py-8">
      <header className="mb-12">
        <h1 className="text-4xl mb-2" style={{ fontSize: '2.5rem', fontWeight: 900 }}>
          LinQ
          <span style={{ color: 'var(--primary)', display: 'block' }}>GoTogetherRides</span>
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Share the journey, split the cost.</p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass card"
      >
        <form onSubmit={handleSearch}>
          <div className="input-group mb-4">
            <label className="block mb-2 text-sm font-semibold flex items-center gap-2">
              <MapPin size={16} color="var(--primary)" /> Source
            </label>
            <input
              type="text"
              placeholder="Where from?"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              required
            />
          </div>

          <div className="input-group mb-4">
            <label className="block mb-2 text-sm font-semibold flex items-center gap-2">
              <MapPin size={16} color="var(--secondary)" /> Destination
            </label>
            <input
              type="text"
              placeholder="Where to?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>

          <div className="input-group mb-8">
            <label className="block mb-2 text-sm font-semibold flex items-center gap-2">
              <Calendar size={16} color="var(--accent)" /> Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full py-4 gap-2">
            Find Rides <ArrowRight size={20} />
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <p className="flex items-center justify-center gap-2 font-medium">
          <span className="animate-pulse">🔥</span>
          <strong>{travelerCount} people</strong> are traveling this route today
        </p>
      </motion.div>

      <footer className="mt-auto pt-12 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        <p>© 2024 LinQ Technologies. Premium Ride-Sharing.</p>
      </footer>

      <style jsx>{`
        .input-group {
          position: relative;
        }
        .btn-primary {
          width: 100%;
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .7; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
