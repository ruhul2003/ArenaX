'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MoveLeft, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import WavyButton from './components/WavyButton';

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#070B0E] text-white flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#10E88A]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-md w-full text-center relative z-10"
            >
                <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 text-[#10E88A] mb-6"
                >
                    <HelpCircle size={40} />
                </motion.div>

                <h1 className="text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-[#10E88A] to-emerald-400 mb-2">
                    404
                </h1>
                <h2 className="text-xl font-bold tracking-tight mb-2">
                    Out of Bounds!
                </h2>
                <p className="text-white/60 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                    The page or arena you are looking for does not exist, has been rearranged, or is currently closed for maintenance.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <WavyButton
                        variant="ghost"
                        onClick={() => router.back()}
                        className="w-full sm:w-auto text-sm font-medium px-5 py-3 rounded-xl"
                    >
                        <MoveLeft size={16} />
                        Go Back
                    </WavyButton>

                    <WavyButton
                        onClick={() => router.push('/')}
                        className="w-full sm:w-auto text-sm font-semibold px-6 py-3 rounded-xl"
                    >
                        Return Home
                    </WavyButton>
                </div>
            </motion.div>
        </div>
    );
}
