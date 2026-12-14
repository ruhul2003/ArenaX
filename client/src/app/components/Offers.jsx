'use client';

import React from 'react';
import OfferCard from './OfferCard';
import { FadeInSection, StaggerGrid } from './MotionPrimitives';

const Offers = () => {
    const offers = [
        {
            id: 1,
            title: 'Weekend Warrior Deal',
            subtitle: 'Get 30% OFF',
            description: 'Book any football or cricket ground this weekend',
            discount: '30%',
            validity: 'Valid till 25 May 2026',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
            color: 'from-orange-500 to-red-500',
        },
        {
            id: 2,
            title: 'Early Bird Offer',
            subtitle: 'Flat 25% OFF',
            description: 'Book before 10 AM and enjoy huge savings',
            discount: '25%',
            validity: 'Daily Offer',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018',
            color: 'from-[#10E88A] to-emerald-400',
        },
        {
            id: 3,
            title: 'First Booking Bonus',
            subtitle: 'Up to 40% OFF',
            description: 'New users get massive discount on first booking',
            discount: '40%',
            validity: 'For new users only',
            image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d',
            color: 'from-purple-500 to-violet-500',
        },
    ];

    return (
        <div className="py-20 bg-[#10171D]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <FadeInSection className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        Special <span className="text-[#10E88A]">Offers</span>
                    </h2>
                    <p className="text-white/65 mt-2 text-sm md:text-base">
                        Grab these limited time deals and play more for less
                    </p>
                </FadeInSection>

                {/* Offers Grid */}
                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {offers.map((offer) => (
                        <OfferCard key={offer.id} offer={offer} />
                    ))}
                </StaggerGrid>

                <p className="text-center text-white/50 text-sm mt-10">
                    *Terms and conditions apply. Offers are subject to availability.
                </p>
            </div>
        </div>
    );
};

export default Offers;
