'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { authClient } from '@/lib/auth-client';
import { Avatar } from '@heroui/react';
import UserProfileDropdown from './UserProfileDropdown';
import WavyButton from './WavyButton';

const NavBar = () => {
    const { data: session } = authClient.useSession();
    const user = session?.user;
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'Home', protected: false },
        { href: '/all-facilities', label: 'All Facilities', protected: false },
        { href: '/my-bookings', label: 'My Bookings', protected: true },
        { href: '/add-facility', label: 'Add Facility', protected: true },
        { href: '/manage-facilities', label: 'Manage My Facilities', protected: true },
    ];

    const visibleLinks = navLinks.filter((item) => !item.protected || Boolean(user));

    return (
        <div className="bg-[#031637]/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
            <nav className="max-w-7xl mx-auto px-5 md:px-6 py-3 md:py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        Arena<span className="text-[#00D4FF]">X</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-white/90">
                        {visibleLinks.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <li key={item.href} className="relative py-1">
                                    <Link
                                        href={item.href}
                                        className={`text-base font-medium transition duration-200 ${
                                            isActive ? 'text-[#00D4FF]' : 'hover:text-[#00D4FF]'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                    {isActive && (
                                        <motion.span
                                            layoutId="navbar-active-underline"
                                            className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#00D4FF]"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop User Section */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <UserProfileDropdown user={user} />
                        ) : (
                            <>
                                <WavyButton
                                    href="/login"
                                    variant="ghost"
                                    className="px-5 py-2 text-base font-medium rounded-xl border-transparent"
                                >
                                    Login
                                </WavyButton>
                                <WavyButton
                                    href="/signup"
                                    className="font-semibold px-6 py-2.5 text-base rounded-xl"
                                >
                                    Sign Up
                                </WavyButton>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <motion.button
                            whileTap={{ scale: 0.92 }}
                            className="text-white p-2 focus:outline-none"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle navigation menu"
                        >
                            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
                        </motion.button>
                    </div>
                </div>

                {/* Mobile Menu Content Wrapper */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="md:hidden overflow-hidden mt-4 pt-4 border-t border-white/10"
                        >
                            <ul className="flex flex-col gap-4 text-white/90 text-base">
                                {visibleLinks.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`block py-2 ${
                                                pathname === item.href ? 'text-[#00D4FF] font-semibold' : ''
                                            }`}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            {/* Mobile Actions */}
                            <div className="mt-6 pt-6 border-t border-white/10 pb-2">
                                {user ? (
                                    <div className="flex flex-col gap-4">
                                        <Link
                                            href="/profile"
                                            className="flex items-center gap-3 p-3 bg-[#0A1F3D] rounded-xl border border-white/5"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <Avatar className="w-10 h-10 border border-[#00D4FF]/30">
                                                <Avatar.Image referrerPolicy="no-referrer" alt={user?.name || 'User'} src={user?.image} />
                                                <Avatar.Fallback className="bg-[#031637] text-[#00D4FF] font-bold">
                                                    {user?.name?.charAt(0).toUpperCase()}
                                                </Avatar.Fallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-white text-sm font-medium">{user?.name}</span>
                                                <span className="text-white/50 text-xs">View Profile</span>
                                            </div>
                                        </Link>

                                        <WavyButton
                                            variant="dangerOutline"
                                            onClick={async () => {
                                                await authClient.signOut();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="font-semibold py-3 rounded-xl w-full"
                                        >
                                            Logout
                                        </WavyButton>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        <WavyButton
                                            href="/login"
                                            variant="outline"
                                            className="w-full py-3 font-medium rounded-xl"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Login
                                        </WavyButton>
                                        <WavyButton
                                            href="/signup"
                                            className="w-full font-semibold py-3 rounded-xl"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Sign Up
                                        </WavyButton>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </div>
    );
};

export default NavBar;
