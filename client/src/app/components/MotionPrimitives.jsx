'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function FadeInSection({
    children,
    className = '',
    delay = 0,
    yOffset = 24,
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: yOffset }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.55,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerGrid({
    children,
    className = '',
    staggerDelay = 0.08,
}) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerCard({ children, className = '' }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            variants={
                shouldReduceMotion
                    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                    : {
                          hidden: { opacity: 0, y: 24, scale: 0.98 },
                          visible: {
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              transition: {
                                  duration: 0.45,
                                  ease: [0.22, 1, 0.36, 1],
                              },
                          },
                      }
            }
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
