import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { Toaster } from 'react-hot-toast';

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-plus-jakarta',
    display: 'swap',
});

export const metadata = {
    title: 'ArenaX | Sports Venue Booking Platform',
    description: 'Discover and reserve top-quality football, cricket, badminton, and multi-sport venues with ArenaX.',
};

export default function RootLayout({ children }) {
    return (
        <html data-theme="light" lang="en" className={plusJakartaSans.variable}>
            <body className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-[#070B0E] text-white antialiased`}>
                <NavBar />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
                <ScrollToTopButton />

                {/* Toast Notifications */}
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        success: {
                            style: {
                                background: '#10b981',
                                color: '#fff',
                                borderRadius: '12px',
                                padding: '16px 20px',
                            },
                        },
                        error: {
                            style: {
                                background: '#ef4444',
                                color: '#fff',
                                borderRadius: '12px',
                                padding: '16px 20px',
                            },
                        },
                    }}
                />
            </body>
        </html>
    );
}
