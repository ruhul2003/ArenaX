'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import WavyButton from './WavyButton';

export default function ScrollToTopButton() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 360);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.75, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.75, y: 20 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="fixed bottom-6 right-6 z-40"
                >
                    <WavyButton
                        onClick={scrollToTop}
                        aria-label="Scroll back to top"
                        className="w-12 h-12 rounded-full shadow-xl shadow-[#00D4FF]/25"
                    >
                        <ArrowUp size={20} />
                    </WavyButton>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
