'use client';

import { FaInstagram, FaFacebook, FaXTwitter } from 'react-icons/fa6';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import { motion } from 'framer-motion';
import { FadeInSection } from './MotionPrimitives';

function Footer() {
    const socialLinks = [
        { icon: FaInstagram, label: 'Instagram', hoverClass: 'hover:bg-purple-600 hover:text-white' },
        { icon: FaFacebook, label: 'Facebook', hoverClass: 'hover:bg-blue-600 hover:text-white' },
        { icon: FaXTwitter, label: 'X (Twitter)', hoverClass: 'hover:bg-gray-800 hover:text-white' },
    ];

    return (
        <div className="bg-[#031637] text-white">
            <FadeInSection className="w-full border-t border-white/10 md:w-4/5 mx-auto px-6 py-16">
                {/* TOP GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 lg:gap-8 mb-12">
                    {/* BRAND */}
                    <div className="sm:col-span-2 md:col-span-3 lg:col-span-2">
                        <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                            Arena<span className="text-[#00D4FF]">X</span>
                        </h1>

                        <p className="text-[#777] text-sm mt-4 leading-relaxed max-w-sm">
                            ArenaX makes sports field booking simple and seamless by connecting players with top-quality turfs and arenas. Using a modern and user-friendly platform, we help teams and sports lovers find, schedule, and book the perfect field for every match, training session, and tournament.
                        </p>

                        {/* SOCIAL LINKS */}
                        <div className="mt-6">
                            <h2 className="text-[16px] font-semibold mb-4">
                                Follow Us
                            </h2>

                            <div className="flex flex-row gap-4">
                                {socialLinks.map(({ icon: Icon, label, hoverClass }) => (
                                    <motion.button
                                        key={label}
                                        type="button"
                                        aria-label={label}
                                        whileHover={{ y: -4, scale: 1.1 }}
                                        whileTap={{ scale: 0.94 }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                                        className={`text-black bg-white p-2.5 rounded-full transition-colors cursor-pointer ${hoverClass}`}
                                    >
                                        <Icon size={18} />
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* PRODUCTS */}
                    <div>
                        <h1 className="text-base font-semibold">Products</h1>
                        <ul className="text-[#777] text-sm mt-3 flex flex-col gap-2">
                            <li className="hover:text-white cursor-pointer transition-colors">Features</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Pricing</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Integrations</li>
                        </ul>
                    </div>

                    {/* COMPANY */}
                    <div>
                        <h1 className="text-base font-semibold">Company</h1>
                        <ul className="text-[#777] text-sm mt-3 flex flex-col gap-2">
                            <li className="hover:text-white cursor-pointer transition-colors">About</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Press</li>
                        </ul>
                    </div>

                    {/* RESOURCES */}
                    <div>
                        <h1 className="text-base font-semibold">Resources</h1>
                        <ul className="text-[#777] text-sm mt-3 flex flex-col gap-2">
                            <li className="hover:text-white cursor-pointer transition-colors">Documentation</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Help Center</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Community</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
                        </ul>
                    </div>

                    <div>
                        <h1 className="text-base font-semibold">Contact Us</h1>
                        <div className="mt-4 flex flex-col gap-4 text-[#777] text-sm">
                            <div className="flex items-start gap-3">
                                <MdEmail size={20} className="text-[#00D4FF] mt-0.5" />
                                <div>
                                    <p className="text-white font-medium">Email</p>
                                    <p className="hover:text-white transition-colors cursor-pointer">support@arenax.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MdPhone size={20} className="text-[#00D4FF] mt-0.5" />
                                <div>
                                    <p className="text-white font-medium">Phone</p>
                                    <p className="hover:text-white transition-colors cursor-pointer">+880 1234-567890</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MdLocationOn size={20} className="text-[#00D4FF] mt-0.5" />
                                <div>
                                    <p className="text-white font-medium">Location</p>
                                    <p>Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DIVIDER */}
                <hr className="border-[#333]" />

                {/* BOTTOM */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-8">
                    <div className="text-center md:text-left text-[#777] text-sm">
                        © 2026 ArenaX Inc. All rights reserved.
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 md:gap-10 items-center text-sm text-[#777]">
                        <p className="hover:text-white cursor-pointer transition-colors">Privacy Policy</p>
                        <p className="hover:text-white cursor-pointer transition-colors">Terms of Service</p>
                        <p className="hover:text-white cursor-pointer transition-colors">Cookies</p>
                    </div>
                </div>
            </FadeInSection>
        </div>
    );
}

export default Footer;
