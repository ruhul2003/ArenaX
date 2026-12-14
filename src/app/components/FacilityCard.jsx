'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { StaggerCard } from './MotionPrimitives';
import WavyButton from './WavyButton';

export default function FacilityCard({ facility }) {
    const facilityId = facility._id?.toString() || facility.id;

    return (
        <StaggerCard className="bg-[#10171D] rounded-3xl flex flex-col justify-between overflow-hidden group hover:shadow-2xl hover:shadow-[#10E88A]/10 transition-colors duration-300 border border-white/5 hover:border-[#10E88A]/30">
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={facility.image || '/placeholder.jpg'}
                    alt={facility.name || 'Sports Facility'}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    {facility.sportType || facility.facility_type || 'Multi-Sport'}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white line-clamp-2">
                    {facility.name}
                </h3>

                <p className="text-white/60 text-xs mt-1">
                    {facility.location}
                </p>

                <div className="flex justify-between items-center mt-5">
                    <div className="flex items-center gap-1 text-sm">
                        <span className="text-[#10E88A]">★</span>
                        <span className="text-white font-medium">
                            {facility.booking_count || 0}
                        </span>
                    </div>

                    <div>
                        <span className="text-[#10E88A] font-bold text-lg">
                            ৳{facility.price_per_hour}
                        </span>
                        <span className="text-white/50 text-xs">/hr</span>
                    </div>
                </div>

                <Link href={`/facility/${facilityId}`} className="mt-auto pt-5 block">
                    <WavyButton className="w-full font-semibold py-3 rounded-xl text-sm">
                        View Details &amp; Book
                    </WavyButton>
                </Link>
            </div>
        </StaggerCard>
    );
}
