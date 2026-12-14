import Image from 'next/image';
import { MapPin, Users, Star, ShieldCheck, Clock, ScrollText } from 'lucide-react';
import BookButton from '../../components/BookButton';
import BackWavyLink from '../../components/BackWavyLink';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

const FacilityDetails = async ({ params }) => {
    if (!params) {
        return (
            <div className="min-h-screen bg-[#070B0E] flex items-center justify-center text-white">
                <p>Loading parameters...</p>
            </div>
        );
    }

    const resolvedParams = await params;
    const id = resolvedParams?.id;

    if (!id) {
        return (
            <div className="min-h-screen bg-[#070B0E] flex flex-col items-center justify-center text-white p-6 text-center">
                <div className="text-red-500 mb-4 text-7xl">⚠️</div>
                <h2 className="text-4xl font-bold mb-2">Invalid Request</h2>
                <p className="text-white/60 mb-6">Facility identifier is missing or corrupted.</p>
                <BackWavyLink href="/all-facilities" label="Return to Browse" />
            </div>
        );
    }

    let token = null;
    try {
        const sessionData = await auth.api.getToken({
            headers: await headers(),
        });
        token = sessionData?.token || null;
    } catch (tokenErr) {
        console.error('Token verification parsing context error:', tokenErr);
    }

    let facility = null;
    let error = null;

    try {
        const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';

        const res = await fetch(`${baseUrl}/api/facility/${id}`, {
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
                'Content-Type': 'application/json',
            },
            cache: 'no-store',
        });

        if (!res.ok) {
            throw new Error(`Venue configurations unavailable. Server responded with code: ${res.status}`);
        }

        const contentType = res.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            throw new Error('Server returned non-JSON data format. Verification routing issue.');
        }

        facility = await res.json();
    } catch (err) {
        console.error('Facility fetch failed safely tracked:', err);
        error = err.message || 'Failed to retrieve listing metrics.';
    }

    if (error || !facility) {
        return (
            <div className="min-h-screen bg-[#070B0E] flex flex-col items-center justify-center text-white p-6 text-center">
                <div className="text-red-500 mb-4 text-7xl">⚠️</div>
                <h2 className="text-4xl font-bold mb-2">Venue Not Found</h2>
                <p className="text-white/60 mb-6 max-w-md">{error}</p>
                <BackWavyLink href="/all-facilities" label="Return to Browse" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#070B0E] text-white py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <BackWavyLink href="/all-facilities" label="Back to Listings" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-8">
                        <div className="relative rounded-3xl overflow-hidden aspect-[16/10] shadow-2xl border border-white/5 bg-[#10171D]">
                            <Image
                                src={facility?.image || '/placeholder.jpg'}
                                alt={facility?.name || 'Premium Arena'}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                                priority
                                sizes="(max-width: 768px) 100vw, 700px"
                            />
                        </div>

                        <div className="bg-[#10171D] p-7 rounded-3xl border border-white/5">
                            <h2 className="text-xl font-semibold mb-3">About the Venue</h2>
                            <p className="text-white/70 leading-relaxed text-sm md:text-base whitespace-pre-line">
                                {facility?.description || 'No description provided.'}
                            </p>
                        </div>

                        {facility?.rules && (
                            <div className="bg-[#10171D] p-8 rounded-3xl border border-white/5">
                                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2 text-[#10E88A]">
                                    <ScrollText size={20} /> Ground Rules &amp; Guidelines
                                </h2>
                                <p className="text-white/70 leading-relaxed whitespace-pre-line">
                                    {facility.rules}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-[#10171D] p-7 rounded-3xl border border-white/10 shadow-xl">
                            <h1 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">{facility?.name}</h1>

                            <div className="flex items-center gap-2 text-sm text-[#10E88A] mb-6">
                                <MapPin size={18} />
                                <span className="font-medium">{facility?.location}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-[#070B0E] p-4 rounded-xl text-center border border-white/5">
                                    <Users className="mx-auto mb-2 text-[#10E88A]" size={24} />
                                    <p className="text-sm text-white/50">Capacity</p>
                                    <p className="font-bold text-lg">{facility?.capacity || 20} Players</p>
                                </div>
                                <div className="bg-[#070B0E] p-4 rounded-xl text-center border border-white/5">
                                    <Star className="mx-auto mb-2 text-yellow-400 fill-yellow-400" size={24} />
                                    <p className="text-sm text-white/50">Rating</p>
                                    <p className="font-bold text-lg">4.8 / 5.0</p>
                                </div>
                            </div>

                            {facility?.timings && (
                                <div className="mb-6 bg-[#070B0E] px-4 py-3 rounded-xl border border-white/5 flex items-center justify-between text-sm">
                                    <span className="text-white/60 flex items-center gap-2">
                                        <Clock size={16} className="text-[#10E88A]" /> Operating Hours
                                    </span>
                                    <span className="font-semibold text-white">
                                        {facility.timings.open || '08:00'} – {facility.timings.close || '22:00'}
                                    </span>
                                </div>
                            )}

                            <div className="mb-7 bg-[#070B0E]/50 p-4 rounded-2xl border border-white/5">
                                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-1">Hourly Rate</p>
                                <p className="text-3xl md:text-4xl font-extrabold text-[#10E88A]">
                                    ৳{facility?.price_per_hour}
                                    <span className="text-xs text-white/40 font-normal tracking-normal ml-2">/ hour</span>
                                </p>
                            </div>

                            <BookButton
                                facilityId={facility?._id?.toString() || facility?.id?.toString() || ''}
                                facilityName={facility?.name || ''}
                                hourlyRate={facility?.price_per_hour || 0}
                            />
                        </div>

                        <div className="bg-[#10171D] p-6 rounded-3xl border border-white/5 flex items-start gap-4">
                            <ShieldCheck className="text-green-400 mt-1 shrink-0" size={24} />
                            <div>
                                <h4 className="font-semibold text-white">ArenaX Guard Protection</h4>
                                <p className="text-sm text-white/60 leading-relaxed mt-0.5">
                                    Verified commercial listing. Payment funds are escrowed safely until match slot verification checks pass.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacilityDetails;
