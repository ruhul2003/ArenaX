'use client';

import React from 'react';
import { Clock, Shield, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeInSection, StaggerGrid, StaggerCard } from './MotionPrimitives';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Clock className="w-10 h-10" />,
            title: 'Instant Booking',
            description: 'Book your favorite sports venue in just a few clicks with real-time availability.',
        },
        {
            icon: <Shield className="w-10 h-10" />,
            title: 'Verified Venues',
            description: 'All facilities are thoroughly verified and maintained for the best playing experience.',
        },
        {
            icon: <Award className="w-10 h-10" />,
            title: 'Best Price Guarantee',
            description: 'Get the lowest prices with transparent pricing and no hidden charges.',
        },
        {
            icon: <Users className="w-10 h-10" />,
            title: '24/7 Support',
            description: 'Our dedicated team is always ready to assist you before, during, and after your booking.',
        },
    ];

    return (
        <div className="py-20 w-full mx-auto bg-[#031637]">
            <div className="max-w-9/12 mx-auto px-6">
                {/* Heading */}
                <FadeInSection className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        Why Choose <span className="text-[#00D4FF]">ArenaX</span>
                    </h2>
                    <p className="text-white/65 mt-2 text-sm md:text-base max-w-xl mx-auto">
                        We make sports venue booking simple, reliable, and enjoyable
                    </p>
                </FadeInSection>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <StaggerCard
                            key={index}
                            className="bg-[#0A1F3D] border border-white/10 hover:border-[#00D4FF]/30 rounded-3xl p-8 transition-colors duration-300 group"
                        >
                            <motion.div
                                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                                transition={{ duration: 0.4 }}
                                className="text-[#00D4FF] mb-6 w-fit"
                            >
                                {feature.icon}
                            </motion.div>

                            <h3 className="text-lg font-semibold text-white mb-2">
                                {feature.title}
                            </h3>

                            <p className="text-sm text-white/65 leading-relaxed">
                                {feature.description}
                            </p>
                        </StaggerCard>
                    ))}
                </StaggerGrid>
            </div>
        </div>
    );
};

export default WhyChooseUs;
