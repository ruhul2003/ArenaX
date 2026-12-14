'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function FacilitySkeleton({ count = 4 }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: [0.4, 0.75, 0.4] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: index * 0.12,
                        ease: 'easeInOut',
                    }}
                    className="bg-[#10171D] rounded-3xl overflow-hidden border border-white/5 flex flex-col"
                >
                    <div className="h-56 bg-[#070B0E]/80" />
                    <div className="p-6 space-y-4">
                        <div className="h-6 bg-white/10 rounded-lg w-3/4" />
                        <div className="h-4 bg-white/5 rounded-lg w-1/2" />
                        <div className="flex justify-between pt-2">
                            <div className="h-5 bg-white/10 rounded-md w-12" />
                            <div className="h-6 bg-[#10E88A]/20 rounded-md w-20" />
                        </div>
                        <div className="h-12 bg-white/10 rounded-2xl w-full mt-2" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
