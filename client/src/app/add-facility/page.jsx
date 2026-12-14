'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Upload,
    MapPin,
    Activity,
    FileText,
    CheckCircle,
    Hash,
    AlertTriangle,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { authClient } from '@/lib/auth-client';
import { toast } from 'react-hot-toast';
import WavyButton from '../components/WavyButton';

const AddFacilityPage = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const { data: session } = authClient.useSession();
    const user = session?.user;

    const [formData, setFormData] = useState({
        name: '',
        facility_type: 'Cricket Ground',
        location: '',
        capacity: '',
        image: '',
        price_per_hour: '',
        description: '',
        rules: '',
        booking_count: '0',
    });

    const [timings] = useState({
        openTime: '08:00',
        closeTime: '22:00',
    });

    const handleChange = (e) => {
        setError('');
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user || !user.email) {
            toast.error('You must be logged in to create a facility.');
            return;
        }

        if (!formData.name || !formData.location || !formData.price_per_hour || !formData.capacity || !formData.image) {
            toast.error('Please fill in all required fields.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const payload = {
                name: formData.name,
                facility_type: formData.facility_type,
                location: formData.location,
                price_per_hour: parseInt(formData.price_per_hour, 10),
                capacity: parseInt(formData.capacity, 10),
                description: formData.description,
                rules: formData.rules.trim(),
                timings: {
                    open: timings.openTime,
                    close: timings.closeTime,
                },
                image: formData.image.trim(),
                available_slots: ['08:00 AM - 10:00 AM', '04:00 PM - 06:00 PM'],
                booking_count: parseInt(formData.booking_count, 10) || 0,
                owner_email: user.email,
            };

            const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';

            const response = await fetch(`${serverUrl}/api/facilities`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || data.error || 'Failed to create facility');
            }

            toast.success('Facility added successfully!', {
                duration: 4000,
                position: 'top-right',
            });

            setSuccess(true);

            setTimeout(() => {
                router.push('/manage-facilities');
            }, 1800);
        } catch (err) {
            console.error('Facility creation error:', err);
            const errorMsg = err.message || 'Something went wrong.';
            setError(errorMsg);
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-[#070B0E] text-white px-6 py-12 flex flex-col justify-center items-center gap-4">
                <AlertTriangle size={48} className="text-amber-400 animate-pulse" />
                <h1 className="text-2xl font-bold tracking-tight">Access Denied</h1>
                <p className="text-white/60 text-center max-w-sm">
                    Please log into your partner organizer account to register custom facility listings.
                </p>
                <WavyButton
                    variant="ghost"
                    onClick={() => router.push('/')}
                    className="mt-2 px-6 py-2.5 rounded-xl font-medium text-sm"
                >
                    Return Home
                </WavyButton>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#070B0E] text-white px-6 py-12 flex justify-center items-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl"
            >
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-bold tracking-tight">
                        Add New <span className="text-[#10E88A]">Facility</span>
                    </h1>
                    <p className="text-white/60 mt-2">
                        List a new venue, turf, court, or arena on the ArenaX platform.
                    </p>
                </div>

                <div className="bg-[#10171D] rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
                    {success ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                            className="py-16 flex flex-col items-center justify-center space-y-4"
                        >
                            <CheckCircle size={80} className="text-[#10E88A] animate-bounce" />
                            <h2 className="text-2xl font-bold">Facility Listed Successfully!</h2>
                            <p className="text-white/60 text-center">Redirecting you to your facilities dashboard...</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-[#10E88A] mb-4 flex items-center gap-2">
                                    <Activity size={18} /> Basic Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Facility Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="e.g., Premium Indoor Football Turf"
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Facility Type</label>
                                        <select
                                            name="facility_type"
                                            value={formData.facility_type}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white focus:outline-none focus:border-[#10E88A] transition"
                                        >
                                            <option value="Cricket Ground">Cricket Ground</option>
                                            <option value="Badminton">Badminton Court</option>
                                            <option value="Football Turf">Football Turf</option>
                                            <option value="Multi-Sport">Multi-Sport</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-[#10E88A] mb-4 flex items-center gap-2">
                                    <MapPin size={18} /> Logistics, Capacity &amp; Pricing
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div className="lg:col-span-2 md:col-span-2">
                                        <label className="block text-white/80 text-sm font-medium mb-2">Location Address</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="e.g., Uttara, Dhaka"
                                                className="w-full pl-12 pr-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                                required
                                            />
                                            <MapPin size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Capacity (Players)</label>
                                        <input
                                            type="number"
                                            name="capacity"
                                            value={formData.capacity}
                                            onChange={handleChange}
                                            placeholder="e.g., 22"
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Price Per Hour (BDT)</label>
                                        <input
                                            type="number"
                                            name="price_per_hour"
                                            value={formData.price_per_hour}
                                            onChange={handleChange}
                                            placeholder="e.g., 1500"
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                            required
                                            min="1"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Initial Bookings</label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                name="booking_count"
                                                value={formData.booking_count}
                                                onChange={handleChange}
                                                placeholder="0"
                                                className="w-full pl-12 pr-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                                min="0"
                                            />
                                            <Hash size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-[#10E88A] mb-3 flex items-center gap-2">
                                    <Upload size={18} /> Facility Display Image URL
                                </h3>
                                <p className="text-xs text-white/50 mb-3">Provide a hosted image link showing your arena or court turf layout.</p>

                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    required
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/your-photo-path.jpg"
                                    className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition"
                                />
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-[#10E88A] mb-4 flex items-center gap-2">
                                    <FileText size={18} /> Descriptions &amp; Protocols
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Description</label>
                                        <textarea
                                            name="description"
                                            rows="4"
                                            value={formData.description}
                                            onChange={handleChange}
                                            placeholder="Describe the condition, sizing, ventilation, lighting types, and seating accommodation options of the facility..."
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition resize-none"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">Ground Rules / Booking Guidelines</label>
                                        <textarea
                                            name="rules"
                                            rows="3"
                                            value={formData.rules}
                                            onChange={handleChange}
                                            placeholder="e.g., Proper sports shoes required. Cancel up to 24 hours in advance. No outside food items allowed inside the cage."
                                            className="w-full px-5 py-4 bg-[#070B0E] border border-white/10 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#10E88A] transition resize-none"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <p className="text-red-500 text-sm text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20">
                                    {error}
                                </p>
                            )}

                            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                                <WavyButton
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.back()}
                                    className="sm:w-1/3 font-medium py-4 rounded-2xl"
                                >
                                    Cancel
                                </WavyButton>
                                <WavyButton
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 font-bold py-4 rounded-2xl"
                                >
                                    {loading ? 'Saving Records...' : 'Publish Facility'}
                                </WavyButton>
                            </div>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default AddFacilityPage;
