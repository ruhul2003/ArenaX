'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const VARIANTS = {
    primary: {
        base: 'bg-[#10E88A] text-[#070B0E] shadow-lg shadow-[#10E88A]/15',
        waveBack: 'rgba(255, 255, 255, 0.45)',
        waveFront: '#ffffff',
        hoverText: 'text-[#070B0E]',
    },
    outline: {
        base: 'bg-transparent text-white border border-white/15',
        waveBack: 'rgba(16, 232, 138, 0.35)',
        waveFront: '#10E88A',
        hoverText: 'text-[#070B0E]',
    },
    ghost: {
        base: 'bg-white/5 text-white border border-white/10',
        waveBack: 'rgba(16, 232, 138, 0.16)',
        waveFront: 'rgba(16, 232, 138, 0.28)',
        hoverText: 'text-white',
    },
    danger: {
        base: 'bg-rose-600 text-white shadow-lg shadow-rose-600/20',
        waveBack: 'rgba(255, 255, 255, 0.2)',
        waveFront: 'rgba(244, 63, 94, 0.95)',
        hoverText: 'text-white',
    },
    dangerOutline: {
        base: 'bg-red-500/10 text-red-400 border border-red-500/20',
        waveBack: 'rgba(239, 68, 68, 0.18)',
        waveFront: 'rgba(239, 68, 68, 0.32)',
        hoverText: 'text-red-200',
    },
};

function WaveOverlay({ isHovered, palette, shouldReduceMotion }) {
    if (shouldReduceMotion) {
        return (
            <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={false}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ backgroundColor: palette.waveFront }}
            />
        );
    }

    return (
        <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            initial={false}
            animate={{
                y: isHovered ? '-12%' : '115%',
            }}
            transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {/* Back wave crest */}
            <motion.svg
                viewBox="0 0 240 24"
                preserveAspectRatio="none"
                className="absolute -top-3 left-0 h-4 w-[200%]"
                animate={isHovered ? { x: ['-50%', '0%'] } : { x: '0%' }}
                transition={
                    isHovered
                        ? { repeat: Infinity, duration: 2.1, ease: 'linear' }
                        : { duration: 0.2 }
                }
            >
                <path
                    d="M0,12 C30,24 60,0 90,12 C120,24 150,0 180,12 C210,24 225,6 240,12 L240,24 L0,24 Z"
                    fill={palette.waveBack}
                />
            </motion.svg>

            {/* Front wave crest + solid fill body */}
            <motion.svg
                viewBox="0 0 240 24"
                preserveAspectRatio="none"
                className="absolute -top-2.5 left-0 h-4 w-[200%]"
                animate={isHovered ? { x: ['0%', '-50%'] } : { x: '0%' }}
                transition={
                    isHovered
                        ? { repeat: Infinity, duration: 1.5, ease: 'linear' }
                        : { duration: 0.2 }
                }
            >
                <path
                    d="M0,12 C30,0 60,24 90,12 C120,0 150,24 180,12 C210,0 225,18 240,12 L240,24 L0,24 Z"
                    fill={palette.waveFront}
                />
            </motion.svg>

            <span
                className="block h-[130%] w-full translate-y-1"
                style={{ backgroundColor: palette.waveFront }}
            />
        </motion.span>
    );
}

/**
 * Interactive button/link with a Framer Motion liquid wavy hover effect.
 */
export default function WavyButton({
    children,
    variant = 'primary',
    href,
    className = '',
    disabled = false,
    type = 'button',
    onClick,
    ...rest
}) {
    const [isHovered, setIsHovered] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const palette = VARIANTS[variant] || VARIANTS.primary;

    const sharedClasses = `relative inline-flex items-center justify-center gap-2 overflow-hidden select-none cursor-pointer transition-colors duration-300 ${
        palette.base
    } ${isHovered && !disabled ? palette.hoverText : ''} ${
        disabled ? 'opacity-60 cursor-not-allowed' : ''
    } ${className}`;

    const motionProps = {
        whileHover: disabled || shouldReduceMotion ? undefined : { scale: 1.02, y: -2 },
        whileTap: disabled || shouldReduceMotion ? undefined : { scale: 0.97, y: 0 },
        transition: { type: 'spring', stiffness: 420, damping: 26 },
        onHoverStart: () => !disabled && setIsHovered(true),
        onHoverEnd: () => setIsHovered(false),
    };

    const innerContent = (
        <>
            <WaveOverlay
                isHovered={isHovered && !disabled}
                palette={palette}
                shouldReduceMotion={shouldReduceMotion}
            />
            <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full">
                {children}
            </span>
        </>
    );

    if (href) {
        const isFullWidth = className.includes('w-full');
        return (
            <Link
                href={href}
                onClick={onClick}
                className={isFullWidth ? 'block w-full' : 'inline-block'}
                {...rest}
            >
                <motion.span className={sharedClasses} {...motionProps}>
                    {innerContent}
                </motion.span>
            </Link>
        );
    }

    return (
        <motion.button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={sharedClasses}
            {...motionProps}
            {...rest}
        >
            {innerContent}
        </motion.button>
    );
}
