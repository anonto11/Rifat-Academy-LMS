import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HiOutlineBars3BottomRight,
    HiOutlineXMark,
    HiOutlinePhone,
    HiOutlineUserCircle,
    HiOutlineArrowRightOnRectangle,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import CTAButton from './CTAButton';

const navLinks = [
    { label: 'হোম', path: '/' },
    { label: 'কোর্সসমূহ', path: '/courses' },
    { label: 'SSC 2026 ফ্রি', path: '/ssc-2026-free', highlight: true },
    { label: 'ব্লগ', path: '/blog' },
    { label: 'AI সহকারী', path: '/ai-chat', highlight: true },
    { label: 'কমিউনিটি', path: '/chatroom' },
    { label: 'ড্যাশবোর্ড', path: '/dashboard' },
];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Track scroll for glass effect
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);

    return (
        <>
            <header
                className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
                    ? 'glass-nav shadow-navbar'
                    : 'bg-navy-950/90 backdrop-blur-sm'
                    }`}
            >
                {/* Top bar — hotline strip */}
                <div className="bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 text-white text-[11px] py-1.5 hidden md:block">
                    <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            <span className="font-medium">বাংলাদেশের সবচেয়ে জনপ্রিয় অনলাইন একাডেমিক প্ল্যাটফর্ম 🚀</span>
                        </div>
                        <div className="flex items-center gap-5">
                            <a
                                href="tel:09611-900584"
                                className="flex items-center gap-1.5 hover:text-white/80 transition-colors font-medium"
                            >
                                <HiOutlinePhone className="w-3.5 h-3.5" />
                                <span>09611-900584</span>
                            </a>
                            <span className="w-px h-3 bg-white/30" />
                            <a
                                href="https://wa.me/8801700000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 hover:text-white/80 transition-colors font-medium"
                            >
                                <FaWhatsapp className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Main navbar */}
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 shrink-0 group">
                        <div className="relative">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow duration-300">
                                <span className="text-white font-bold text-lg tracking-tight">রি</span>
                            </div>
                            {/* Glow ring */}
                            <div className="absolute inset-0 rounded-xl bg-brand-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-white font-bold text-[17px] leading-tight tracking-tight">
                                Pani Pani Academy
                            </h1>
                            <p className="text-white/40 text-[10px] leading-tight font-medium">
                                বাংলাদেশ বোর্ডের একাডেমিক কোর্সসমূহ
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 ${isActive
                                        ? 'text-brand-400'
                                        : 'text-white/70 hover:text-white'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-active"
                                            className="absolute inset-0 bg-white/[0.08] rounded-xl"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.label}</span>
                                    {link.highlight && !isActive && (
                                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2.5">
                        {/* Login */}
                        <Link
                            to="/login"
                            className="hidden md:flex items-center gap-1.5 text-white/60 hover:text-white text-[13px] font-medium px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-all duration-200"
                        >
                            <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
                            <span>লগইন</span>
                        </Link>

                        {/* Account */}
                        <Link
                            to="/account"
                            className="hidden md:flex items-center gap-1.5 text-white/60 hover:text-white text-[13px] font-medium px-2 py-2 rounded-xl hover:bg-white/[0.06] transition-all duration-200"
                            aria-label="একাউন্ট"
                        >
                            <HiOutlineUserCircle className="w-5 h-5" />
                        </Link>

                        {/* CTA */}
                        <CTAButton to="/learning" size="sm" className="hidden sm:inline-flex">
                            🎓 ভর্তি হও
                        </CTAButton>

                        {/* Mobile Hamburger */}
                        <button
                            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="মেনু"
                        >
                            {mobileOpen ? (
                                <HiOutlineXMark className="w-6 h-6" />
                            ) : (
                                <HiOutlineBars3BottomRight className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu — rendered OUTSIDE header to avoid stacking context issues */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[998] lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />

                        {/* Panel */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
                            className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-[320px] bg-navy-900 z-[999] lg:hidden shadow-2xl overflow-y-auto"
                        >
                            <div className="p-5">
                                {/* Close + Logo */}
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-2">
                                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
                                            <span className="text-white font-bold text-sm">রি</span>
                                        </div>
                                        <span className="text-white font-bold text-sm">Pani Pani Academy</span>
                                    </div>
                                    <button
                                        onClick={() => setMobileOpen(false)}
                                        className="text-white/60 hover:text-white p-2 -mr-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                        aria-label="মেনু বন্ধ করো"
                                    >
                                        <HiOutlineXMark className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Nav Links */}
                                <div className="space-y-1 mb-6">
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.path}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.06 }}
                                        >
                                            <Link
                                                to={link.path}
                                                onClick={() => setMobileOpen(false)}
                                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${location.pathname === link.path
                                                    ? 'bg-brand-500/15 text-brand-400'
                                                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                                                    }`}
                                            >
                                                {link.label}
                                                {link.highlight && (
                                                    <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-bold">
                                                        ফ্রি
                                                    </span>
                                                )}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Divider */}
                                <div className="border-t border-white/[0.06] my-4" />

                                {/* Contact */}
                                <div className="space-y-3 mb-6">
                                    <a
                                        href="tel:09611-900584"
                                        className="flex items-center gap-3 text-white/50 text-sm px-4 hover:text-white transition-colors"
                                    >
                                        <HiOutlinePhone className="w-4 h-4" />
                                        09611-900584
                                    </a>
                                    <a
                                        href="https://wa.me/8801700000000"
                                        className="flex items-center gap-3 text-white/50 text-sm px-4 hover:text-green-400 transition-colors"
                                    >
                                        <FaWhatsapp className="w-4 h-4" />
                                        WhatsApp
                                    </a>
                                </div>

                                {/* CTA */}
                                <CTAButton to="/learning" size="md" className="w-full" onClick={() => setMobileOpen(false)}>
                                    🎓 ভর্তি হও
                                </CTAButton>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
