'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import FacilityCard from '../components/FacilityCard';
import FacilitySkeleton from '../components/FacilitySkeleton';
import { FadeInSection, StaggerGrid } from '../components/MotionPrimitives';
import WavyButton from '../components/WavyButton';

const AllFacilities = () => {
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSport, setSelectedSport] = useState('All');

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
                console.error('Error fetching facilities:', error);
                setFacilities([]);
            } finally {
                setLoading(false);
            }
        };

        fetchFacilities();
    }, []);

    const sportCategories = useMemo(() => {
        const uniqueTypes = new Set(
            facilities
                .map((f) => f.sportType || f.facility_type)
                .filter(Boolean)
        );
        return ['All', ...Array.from(uniqueTypes)];
    }, [facilities]);

    const filteredFacilities = facilities.filter((facility) => {
        const matchesSearch =
            facility.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            facility.location?.toLowerCase().includes(searchTerm.toLowerCase());
        const type = facility.sportType || facility.facility_type || '';
        const matchesSport = selectedSport === 'All' || type === selectedSport;
        return matchesSearch && matchesSport;
    });

    return (
        <div className="min-h-screen bg-[#031637] py-12">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <FadeInSection className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            All Facilities
                        </h1>
                        <p className="text-white/65 mt-1.5 text-sm md:text-base">
                            {filteredFacilities.length} sports venues available
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Search by name or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#0A1F3D] border border-white/10 rounded-xl px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#00D4FF] w-full md:w-88 transition"
                        />
                    </div>
                </FadeInSection>

                {/* Sport Category Filters */}
                {!loading && sportCategories.length > 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-wrap gap-3 mb-10"
                    >
                        {sportCategories.map((sport) => {
                            const isActive = selectedSport === sport;
                            return (
                                <WavyButton
                                    key={sport}
                                    variant={isActive ? 'primary' : 'ghost'}
                                    onClick={() => setSelectedSport(sport)}
                                    className="px-4 py-2 rounded-xl text-sm font-semibold"
                                >
                                    {sport}
                                </WavyButton>
                            );
                        })}
                    </motion.div>
                )}

                {/* Facilities Grid */}
                {loading ? (
                    <FacilitySkeleton count={8} />
                ) : filteredFacilities.length === 0 ? (
                    <div className="text-center py-20 space-y-4">
                        <p className="text-white/60 text-xl">
                            No facilities found matching your search.
                        </p>
                        {(searchTerm || selectedSport !== 'All') && (
                            <WavyButton
                                variant="outline"
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedSport('All');
                                }}
                                className="px-6 py-3 rounded-xl font-semibold text-sm"
                            >
                                Reset Filters
                            </WavyButton>
                        )}
                    </div>
                ) : (
                    <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredFacilities.map((facility) => (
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

export default AllFacilities;
