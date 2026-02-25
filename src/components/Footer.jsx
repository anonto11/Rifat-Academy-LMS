import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaWhatsapp,
    FaTelegramPlane,
} from 'react-icons/fa';
import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';

const footerLinks = [
    { label: 'হোম', path: '/' },
    { label: 'কোর্সসমূহ', path: '/courses' },
    { label: 'SSC 2026 ফ্রি', path: '/ssc-2026-free' },
    { label: 'ড্যাশবোর্ড', path: '/dashboard' },
];

const legalLinks = [
    { label: 'প্রাইভেসি পলিসি', path: '#' },
    { label: 'ব্যবহারের শর্তাবলী', path: '#' },
    { label: 'রিফান্ড নীতিমালা', path: '#' },
    { label: 'আমাদের সম্পর্কে', path: '#' },
];

const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook', hoverBg: 'hover:bg-blue-600', hoverShadow: 'hover:shadow-blue-600/30' },
    { icon: FaInstagram, href: '#', label: 'Instagram', hoverBg: 'hover:bg-pink-600', hoverShadow: 'hover:shadow-pink-600/30' },
    { icon: FaYoutube, href: '#', label: 'YouTube', hoverBg: 'hover:bg-red-600', hoverShadow: 'hover:shadow-red-600/30' },
    { icon: FaWhatsapp, href: '#', label: 'WhatsApp', hoverBg: 'hover:bg-green-600', hoverShadow: 'hover:shadow-green-600/30' },
    { icon: FaTelegramPlane, href: '#', label: 'Telegram', hoverBg: 'hover:bg-sky-500', hoverShadow: 'hover:shadow-sky-500/30' },
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim()) {
            setSubscribed(true);
            setTimeout(() => setSubscribed(false), 3000);
            setEmail('');
        }
    };

    return (
        <footer className="relative bg-navy-950 text-white overflow-hidden">
            {/* Decorative */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute -top-40 right-[20%] w-96 h-96 bg-brand-500/[0.03] rounded-full blur-[120px]" />
                <div className="absolute -bottom-40 left-[10%] w-80 h-80 bg-accent-500/[0.03] rounded-full blur-[100px]" />
            </div>

            {/* Newsletter Strip */}
            <div className="relative z-10 border-b border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="text-xl font-bold mb-1">📬 আপডেট পেতে চাও?</h3>
                            <p className="text-white/40 text-sm">ফ্রি ক্লাস, অফার ও নতুন কোর্সের খবর সবার আগে পাও</p>
                        </div>
                        <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="তোমার ইমেইল..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-1 md:w-64 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all"
                            />
                            <button
                                type="submit"
                                className="bg-gradient-cta text-white font-bold px-6 py-3 rounded-xl text-sm hover:shadow-cta transition-all duration-300 shrink-0 cursor-pointer"
                            >
                                {subscribed ? '✅ সাবস্ক্রাইবড!' : 'সাবস্ক্রাইব'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 md:pt-20 md:pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6">
                    {/* Brand — 5 cols */}
                    <div className="lg:col-span-5 pr-0 lg:pr-8">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                                <span className="text-white font-bold text-xl">রি</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl tracking-tight">Pani Pani Academy</h3>
                                <p className="text-white/30 text-[11px] font-medium">গড়ছি আগামীর বাংলাদেশ</p>
                            </div>
                        </div>
                        <p className="text-white/40 text-sm leading-[1.8] mb-6 max-w-md">
                            ইন্টারেক্টিভ লাইভ ক্লাস, কুইজ, পরীক্ষা এবং দক্ষ শিক্ষকদের সাথে পড়াশোনা করুন।
                            ৬ষ্ঠ থেকে ১০ম শ্রেণির পূর্ণাঙ্গ একাডেমিক কোর্স এখন একটি প্ল্যাটফর্মে।
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-2">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center transition-all duration-300 ${social.hoverBg} hover:shadow-lg ${social.hoverShadow}`}
                                >
                                    <social.icon className="w-4 h-4" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links — 2 cols */}
                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-white/80 mb-5 text-xs uppercase tracking-[0.15em]">
                            দ্রুত লিঙ্ক
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.path}
                                        className="text-white/40 hover:text-brand-400 text-sm font-medium transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-brand-400 transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal — 2 cols */}
                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-white/80 mb-5 text-xs uppercase tracking-[0.15em]">
                            আইনি তথ্য
                        </h4>
                        <ul className="space-y-3">
                            {legalLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.path}
                                        className="text-white/40 hover:text-brand-400 text-sm font-medium transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-brand-400 transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact — 3 cols */}
                    <div className="lg:col-span-3">
                        <h4 className="font-bold text-white/80 mb-5 text-xs uppercase tracking-[0.15em]">
                            যোগাযোগ
                        </h4>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="mailto:info@rifatacademy.com"
                                    className="flex items-start gap-3 text-white/40 hover:text-brand-400 text-sm transition-colors group"
                                >
                                    <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                                        <HiOutlineEnvelope className="w-4 h-4" />
                                    </span>
                                    <span className="mt-1 font-medium">info@rifatacademy.com</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:09611-900584"
                                    className="flex items-start gap-3 text-white/40 hover:text-brand-400 text-sm transition-colors group"
                                >
                                    <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                                        <HiOutlinePhone className="w-4 h-4" />
                                    </span>
                                    <span className="mt-0.5">
                                        <span className="font-medium block">09611-900584</span>
                                        <span className="text-[11px] text-white/25">সকাল ৭টা — রাত ১১টা</span>
                                    </span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-white/40 text-sm">
                                <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0">
                                    <HiOutlineMapPin className="w-4 h-4" />
                                </span>
                                <span className="mt-0.5 font-medium">
                                    হাউজ ১২, রোড ৫, সেক্টর ৩,
                                    <br />
                                    <span className="text-white/25">উত্তরা, ঢাকা-১২৩০</span>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="relative z-10 border-t border-white/[0.05]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
                    <div className="flex flex-wrap items-center justify-center gap-6 text-white/20 text-[11px] font-medium">
                        <span className="flex items-center gap-1.5">🔒 SSL Secured</span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="flex items-center gap-1.5">💳 bKash / Nagad</span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="flex items-center gap-1.5">✅ Verified Platform</span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="flex items-center gap-1.5">📱 iOS & Android</span>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 border-t border-white/[0.05]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/25 font-medium">
                    <span>স্বত্ব © Developed by Walid Islam Anonto</span>
                    <span className="flex items-center gap-1.5">
                        🇧🇩 Made with <span className="text-red-400">❤️</span> in Bangladesh
                    </span>
                </div>
            </div>
        </footer>
    );
}
