'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Calendar, Clock, ArrowLeft, Loader2, ShieldCheck, CreditCard, Tag, MapPin, XCircle, AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { authClient } from '@/lib/auth-client';
import { toast } from 'react-hot-toast';
import WavyButton from '../components/WavyButton';

const getStatusTheme = (status) => {
    const s = status?.toLowerCase();
    if (s === 'confirmed' || s === 'approved' || s === 'paid') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (s === 'cancelled' || s === 'failed') return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
};

export default function MyBookingsPage() {
    const router = useRouter();
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [cancellingId, setCancellingId] = useState(null);
    const [confirmCancelId, setConfirmCancelId] = useState(null);
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';

    const { data: session, isPending: isAuthPending } = authClient.useSession();
    const user = session?.user;

    useEffect(() => {
        if (!user?.email) {
            return;
        }

        let isMounted = true;

        const loadMyBookings = async () => {
            try {
                const response = await fetch(`${serverUrl}/api/my-bookings?email=${encodeURIComponent(user.email)}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                const contentType = response.headers.get('content-type');
                if (!contentType || !contentType.includes('application/json')) {
                    throw new Error('Invalid response from server.');
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Could not retrieve bookings.');
                }

                const allBookings = data.data || data || [];
                const activeBookings = allBookings.filter(
                    (booking) =>
                        booking.status !== 'CANCELLED' &&
                        booking.status?.toLowerCase() !== 'cancelled'
                );

                if (isMounted) {
                    setError(null);
                    setBookings(activeBookings);
                }
            } catch (err) {
                console.error(err);
                if (isMounted) {
                    setError(err.message);
                    setBookings([]);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadMyBookings();

        return () => {
            isMounted = false;
        };
    }, [serverUrl, user?.email]);

    const handleCancelBooking = async (bookingId) => {
        if (!user?.email) {
            setError('You must be logged in to cancel a booking.');
            return;
        }

        try {
            setCancellingId(bookingId);
            setError(null);

            const response = await fetch(`${serverUrl}/api/bookings/${bookingId}/cancel`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: user.email }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to cancel booking.');
            }

            setBookings((prevBookings) => prevBookings.filter((b) => b._id !== bookingId));
            setConfirmCancelId(null);

            toast.success('Booking cancelled successfully!', {
                duration: 4000,
                position: 'top-right',
                style: {
                    background: '#10b981',
                    color: '#fff',
                    borderRadius: '12px',
                },
            });
        } catch (err) {
            console.error(err);
            setError(err.message);

            toast.error(err.message || 'Failed to cancel booking', {
                position: 'top-right',
            });
        } finally {
            setCancellingId(null);
        }
    };

    if (isAuthPending || (user && isLoading)) {
        return (
            <div className="min-h-screen bg-[#070B0E] flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-[#10E88A] animate-spin" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-[#070B0E] text-slate-200 py-16 px-6 flex flex-col items-center justify-center gap-4">
                <AlertTriangle size={40} className="text-amber-400" />
                <h1 className="text-2xl font-bold">Authentication Required</h1>
                <p className="text-white/60">Please sign in to view your dynamic booking history dashboard layouts.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#070B0E] text-slate-200 py-16 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="mb-8">
                    <WavyButton
                        variant="ghost"
                        onClick={() => router.push('/all-facilities')}
                        className="text-sm px-4 py-2.5 rounded-xl"
                    >
                        <ArrowLeft size={16} /> Explore More Venues
                    </WavyButton>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                    <div>
                        <h1 className="text-4xl font-extrabold text-white tracking-tight">Reservation Dashboard</h1>
                        <p className="text-white/60 mt-1">Review, track, and verify your booked sporting sessions.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-[#10171D] px-4 py-2 rounded-xl border border-white/5 text-sm self-start">
                        <ShieldCheck className="text-[#10E88A]" size={18} />
                        <span className="text-white/80 font-medium">Verified Bookings Only</span>
                    </div>
                </div>

                {error && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl mb-6 text-sm flex items-center gap-2">
                        <AlertTriangle size={16} className="text-rose-400 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {bookings.length === 0 ? (
                    <div className="border border-white/10 rounded-3xl p-16 text-center bg-[#10171D]/40">
                        <p className="text-white/50 text-lg">No active reservations found.</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        <AnimatePresence>
                            {bookings.map((b) => {
                                const facilityName = b.name || b.facilityName || b.facilityDetails?.name || 'Premium Arena';
                                const facilityImage = b.image || b.facilityImage || b.facilityDetails?.image || '/placeholder.jpg';
                                const facilityType = b.facility_type || b.facilityType || b.facilityDetails?.facility_type;
                                const location = b.location || b.facilityDetails?.location;
                                const pricePerHour = b.price_per_hour || b.facilityDetails?.price_per_hour;
                                const totalPrice = b.amountPaid || b.totalPrice || b.price || pricePerHour || '0';
                                const isCancelled = b.status?.toLowerCase() === 'cancelled';

                                return (
                                    <motion.div
                                        key={b._id}
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -24 }}
                                        transition={{ duration: 0.25 }}
                                        className={`bg-[#10171D] border rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col md:flex-row shadow-xl relative ${
                                            isCancelled ? 'border-white/5 opacity-60' : 'border-white/5'
                                        }`}
                                    >
                                        <div className="relative w-full md:w-64 h-48 md:h-auto bg-[#070B0E] flex-shrink-0">
                                            <Image
                                                src={facilityImage}
                                                alt={facilityName}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 100vw, 256px"
                                            />
                                        </div>

                                        <div className="p-6 md:p-8 flex-grow flex flex-col justify-between gap-6">
                                            <div>
                                                <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                                                    <div>
                                                        <h3 className="text-2xl font-bold text-white tracking-tight">{facilityName}</h3>
                                                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                                            {facilityType && (
                                                                <span className="inline-flex items-center gap-1 text-xs text-[#10E88A] bg-[#10E88A]/10 px-2.5 py-0.5 rounded-full font-semibold border border-[#10E88A]/20">
                                                                    <Tag size={12} /> {facilityType}
                                                                </span>
                                                            )}
                                                            {location && (
                                                                <span className="inline-flex items-center gap-1 text-xs text-white/50">
                                                                    <MapPin size={12} /> {location}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border tracking-wider uppercase ${getStatusTheme(b.status)}`}>
                                                        {b.status || 'PENDING'}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-white/5 pt-5">
                                                    <div className="flex items-center gap-3 text-white/70 text-sm">
                                                        <Calendar size={16} className="text-[#10E88A]" />
                                                        <span><strong className="text-white/40 font-normal">Date:</strong> {b.date}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-white/70 text-sm">
                                                        <Clock size={16} className="text-[#10E88A]" />
                                                        <span><strong className="text-white/40 font-normal">Selected Slot:</strong> {b.slot || b.timeSlot}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-white/70 text-sm sm:col-span-2">
                                                        <CreditCard size={16} className="text-[#10E88A]" />
                                                        <span><strong className="text-white/40 font-normal">Total Bill:</strong> ৳{totalPrice}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {!isCancelled && (
                                                <div className="flex items-center justify-end border-t border-white/5 pt-4">
                                                    {confirmCancelId === b._id ? (
                                                        <div className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 p-2 rounded-xl animate-fade-in">
                                                            <span className="text-xs text-rose-300 px-2">Are you sure you want to cancel?</span>
                                                            <WavyButton
                                                                variant="danger"
                                                                disabled={cancellingId === b._id}
                                                                onClick={() => handleCancelBooking(b._id)}
                                                                className="text-xs font-bold px-3 py-1.5 rounded-lg"
                                                            >
                                                                {cancellingId === b._id ? (
                                                                    <Loader2 size={12} className="animate-spin" />
                                                                ) : (
                                                                    'Yes, Cancel'
                                                                )}
                                                            </WavyButton>
                                                            <WavyButton
                                                                variant="ghost"
                                                                onClick={() => setConfirmCancelId(null)}
                                                                className="text-xs font-bold px-3 py-1.5 rounded-lg"
                                                            >
                                                                No
                                                            </WavyButton>
                                                        </div>
                                                    ) : (
                                                        <WavyButton
                                                            variant="dangerOutline"
                                                            onClick={() => setConfirmCancelId(b._id)}
                                                            className="text-xs font-semibold px-4 py-2 rounded-xl"
                                                        >
                                                            <XCircle size={14} /> Cancel Booking
                                                        </WavyButton>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
}
