'use client';

import React from 'react';
import Image from 'next/image';
import { Clock, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { StaggerCard } from './MotionPrimitives';
import WavyButton from './WavyButton';

export default function OfferCard({ offer }) {
    const handleClaim = () => {
        toast.success(`"${offer.title}" selected! Browse facilities to apply your ${offer.discount} discount.`);
    };

    return (
        <StaggerCard className="group bg-[#031637] flex flex-col justify-between rounded-3xl overflow-hidden border border-white/10 hover:border-[#00D4FF]/40 transition-colors duration-300">
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-5 right-5 z-10 bg-black/80 text-white text-sm font-bold px-4 py-1.5 rounded-2xl">
                    {offer.discount} OFF
                </div>
                <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} opacity-40`} />
            </div>

            <div className="p-7 flex flex-col flex-1">
                <h3 className="text-2xl font-semibold text-white">
                    {offer.title}
                </h3>
                <p className="text-[#00D4FF] font-medium mt-1">{offer.subtitle}</p>

                <p className="text-white/70 mt-4 leading-relaxed flex-1">
                    {offer.description}
                </p>

                <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
                    <Clock size={18} />
                    <span>{offer.validity}</span>
                </div>

                <WavyButton
                    onClick={handleClaim}
                    className="mt-8 w-full font-semibold py-4 rounded-2xl"
                >
                    Claim This Offer
                    <ArrowRight size={20} />
                </WavyButton>
            </div>
        </StaggerCard>
    );
}
