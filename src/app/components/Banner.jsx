'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import WavyButton from './WavyButton';

const Banner = () => {
    const metrics = [
        { value: '4.9', label: 'Average Rating' },
        { value: '500+', label: 'Premium Venues' },
        { value: '10K+', label: 'Bookings' },
    ];

    return (
        <section className="relative min-h-[68vh] md:min-h-[72vh] flex items-center justify-center bg-[#031637] overflow-hidden">
            {/* Subtle ambient glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-[#00D4FF]/10 rounded-full blur-[120px]" />

            {/* Content */}
            <div className="relative max-w-3xl mx-auto px-6 py-16 md:py-20 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="text-xs font-medium uppercase tracking-[0.2em] text-[#00D4FF]/90 mb-4"
                >
                    Book. Play. Repeat.
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-white leading-[1.18] tracking-tight"
                >
                    Every Match Deserves{' '}
                    <span className="text-[#00D4FF]">The Perfect Field.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 text-sm md:text-base text-white/65 leading-relaxed max-w-xl mx-auto"
                >
                    Discover and reserve top-quality football, cricket, badminton, and futsal venues in seconds.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8 flex items-center justify-center"
                >
                    <WavyButton
                        href="/all-facilities"
                        className="font-semibold px-7 py-3 rounded-xl text-sm"
                    >
                        Explore Facilities
                        <ArrowRight size={16} />
                    </WavyButton>
                </motion.div>

                {/* Minimal Metrics Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
                >
                    {metrics.map((item) => (
                        <div key={item.label} className="text-center">
                            <div className="text-lg md:text-xl font-semibold text-white">
                                {item.value}
                            </div>
                            <div className="text-xs text-white/50 mt-0.5">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Banner;
