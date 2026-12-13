'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import FacilityCard from './FacilityCard';
import FacilitySkeleton from './FacilitySkeleton';
import { FadeInSection, StaggerGrid } from './MotionPrimitives';
import WavyButton from './WavyButton';

const FeaturedFacilities = () => {
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFacilities = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
                const res = await fetch(`${baseUrl}/api/facilities`);

                const contentType = res.headers.get('content-type');
                if (!contentType || !contentType.includes('application/json')) {
                    console.error('Expected JSON response, but received non-JSON content.');
                    setFacilities([]);
                    return;
                }

                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const data = await res.json();
                setFacilities(data);
            } catch (error) {
                console.error('Error fetching facilities for featured section:', error);
                setFacilities([]);
            } finally {
                setLoading(false);
            }
        };

        fetchFacilities();
    }, []);

    const featuredFacilities = facilities.slice(0, 4);

    return (
        <div className="bg-[#031637] py-16">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <FadeInSection className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            Featured Facilities
                        </h2>
                        <p className="text-white/70 mt-2 text-base">
                            Handpicked top-rated sports venues just for you
                        </p>
                    </div>

                    <WavyButton
                        href="/all-facilities"
                        variant="outline"
                        className="font-semibold text-sm uppercase tracking-wider px-5 py-2.5 rounded-xl"
                    >
                        View All Venues <ArrowRight size={16} />
                    </WavyButton>
                </FadeInSection>

                {loading ? (
                    <FacilitySkeleton count={4} />
                ) : featuredFacilities.length === 0 ? (
                    <div className="text-center py-10 text-white/60 text-lg">
                        No featured facilities available right now.
                    </div>
                ) : (
                    <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {featuredFacilities.map((facility) => (
                            <FacilityCard
                                key={facility._id || facility.id}
                                facility={facility}
                            />
                        ))}
                    </StaggerGrid>
                )}
            </div>
        </div>
    );
};

export default FeaturedFacilities;
