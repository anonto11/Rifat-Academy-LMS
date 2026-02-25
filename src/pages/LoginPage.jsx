import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlineEnvelope,
    HiOutlineLockClosed,
    HiOutlineEye,
    HiOutlineEyeSlash,
    HiOutlinePhone,
    HiOutlineUser,
    HiOutlineAcademicCap,
    HiOutlineArrowRight,
    HiOutlineShieldCheck,
    HiOutlineCheckCircle,
} from 'react-icons/hi2';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';

/* ============================================================
   LoginPage — Premium auth UI with login / register tabs
   ============================================================ */
export default function LoginPage() {
    const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 3000);
        }, 1500);
    };

    const benefits = [
        { icon: '📚', text: '১৫০+ ভিডিও ক্লাস ফ্রি অ্যাক্সেস' },
        { icon: '📝', text: 'মডেল টেস্ট ও প্রশ্নব্যাংক' },
        { icon: '🤖', text: 'AI স্টাডি সহকারী ব্যবহার' },
        { icon: '📊', text: 'পড়ার অগ্রগতি ট্র্যাকিং' },
    ];

    return (
        <>
            {/* ====== Hero / Background ====== */}
            <section className="relative min-h-[calc(100vh-70px)] bg-gradient-hero noise-overlay overflow-hidden flex items-center">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 right-[10%] w-[500px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[160px]" />
                    <div className="absolute -bottom-20 left-[5%] w-80 h-80 bg-violet-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-accent-500/[0.04] rounded-full blur-[140px]" />
                </div>

                <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        {/* Left — Benefits panel (hidden on mobile) */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="hidden lg:block"
                        >
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6">
                                    <HiOutlineAcademicCap className="w-4 h-4 text-brand-400" />
                                    <span className="text-brand-300 text-sm font-semibold">Pani Pani Academy</span>
                                </div>
                                <h1 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                                    তোমার শিক্ষার যাত্রা{' '}
                                    <span className="text-gradient-brand">শুরু করো!</span>
                                </h1>
                                <p className="text-white/40 text-base leading-relaxed max-w-md">
                                    ফ্রি একাউন্ট খুলে বাংলাদেশের সেরা অনলাইন শিক্ষা প্ল্যাটফর্মে যুক্ত হও
                                </p>
                            </div>

                            <div className="space-y-4">
                                {benefits.map((b, i) => (
                                    <motion.div
                                        key={b.text}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                        className="flex items-center gap-4 glass-dark rounded-2xl px-5 py-4"
                                    >
                                        <span className="text-2xl">{b.icon}</span>
                                        <span className="text-white/70 text-sm font-medium">{b.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-8 flex items-center gap-3 text-white/30 text-xs">
                                <HiOutlineShieldCheck className="w-4 h-4" />
                                <span>তোমার তথ্য সম্পূর্ণ সুরক্ষিত ও গোপনীয়</span>
                            </div>
                        </motion.div>

                        {/* Right — Auth Form Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="bg-white rounded-3xl shadow-elevated overflow-hidden max-w-md mx-auto lg:mx-0 lg:ml-auto">
                                {/* Tab Switcher */}
                                <div className="flex border-b border-slate-100">
                                    {[
                                        { id: 'login', label: 'লগইন' },
                                        { id: 'register', label: 'রেজিস্ট্রেশন' },
                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => { setActiveTab(tab.id); setSubmitted(false); }}
                                            className={`flex-1 py-4 text-sm font-bold transition-all duration-300 cursor-pointer relative ${activeTab === tab.id
                                                    ? 'text-brand-600'
                                                    : 'text-slate-400 hover:text-slate-600'
                                                }`}
                                        >
                                            {tab.label}
                                            {activeTab === tab.id && (
                                                <motion.div
                                                    layoutId="auth-tab-indicator"
                                                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-cta rounded-full"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Form Content */}
                                <div className="p-6 sm:p-8">
                                    {/* Mobile title */}
                                    <div className="lg:hidden mb-6 text-center">
                                        <h2 className="text-xl font-extrabold text-navy-800 mb-1">
                                            {activeTab === 'login' ? 'তোমার একাউন্টে লগইন করো' : 'নতুন একাউন্ট খোলো'}
                                        </h2>
                                        <p className="text-slate-400 text-xs">ফ্রি কোর্স ও রিসোর্স অ্যাক্সেস করো</p>
                                    </div>

                                    {/* Success State */}
                                    {submitted ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-8"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                                                <HiOutlineCheckCircle className="w-8 h-8 text-green-500" />
                                            </div>
                                            <h3 className="text-navy-800 font-bold text-lg mb-2">
                                                {activeTab === 'login' ? 'সফলভাবে লগইন হয়েছে!' : 'একাউন্ট তৈরি হয়েছে!'}
                                            </h3>
                                            <p className="text-slate-400 text-sm mb-4">ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে...</p>
                                            <Link
                                                to="/dashboard"
                                                className="inline-flex items-center gap-2 bg-gradient-cta text-white font-bold text-sm px-6 py-3 rounded-xl shadow-cta hover:shadow-cta-hover transition-all"
                                            >
                                                ড্যাশবোর্ডে যাও <HiOutlineArrowRight className="w-4 h-4" />
                                            </Link>
                                        </motion.div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            {/* Name — register only */}
                                            {activeTab === 'register' && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                >
                                                    <label className="block text-xs font-semibold text-navy-700 mb-1.5">পুরো নাম</label>
                                                    <div className="relative">
                                                        <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-300" />
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleChange}
                                                            placeholder="তোমার নাম লিখো"
                                                            required
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-11 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                        />
                                                    </div>
                                                </motion.div>
                                            )}

                                            {/* Email or Phone */}
                                            <div>
                                                <label className="block text-xs font-semibold text-navy-700 mb-1.5">ইমেইল অথবা ফোন নম্বর</label>
                                                <div className="relative">
                                                    <HiOutlineEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-300" />
                                                    <input
                                                        type="text"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="email@example.com অথবা 01XXXXXXXXX"
                                                        required
                                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-11 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                    />
                                                </div>
                                            </div>

                                            {/* Phone — register only */}
                                            {activeTab === 'register' && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                >
                                                    <label className="block text-xs font-semibold text-navy-700 mb-1.5">ফোন নম্বর</label>
                                                    <div className="relative">
                                                        <HiOutlinePhone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-300" />
                                                        <input
                                                            type="tel"
                                                            name="phone"
                                                            value={formData.phone}
                                                            onChange={handleChange}
                                                            placeholder="01XXXXXXXXX"
                                                            required
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-11 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                        />
                                                    </div>
                                                </motion.div>
                                            )}

                                            {/* Password */}
                                            <div>
                                                <label className="block text-xs font-semibold text-navy-700 mb-1.5">পাসওয়ার্ড</label>
                                                <div className="relative">
                                                    <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-300" />
                                                    <input
                                                        type={showPassword ? 'text' : 'password'}
                                                        name="password"
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        placeholder="••••••••"
                                                        required
                                                        minLength={6}
                                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-11 pr-11 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors cursor-pointer"
                                                    >
                                                        {showPassword ? <HiOutlineEyeSlash className="w-4.5 h-4.5" /> : <HiOutlineEye className="w-4.5 h-4.5" />}
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Confirm Password — register only */}
                                            {activeTab === 'register' && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                >
                                                    <label className="block text-xs font-semibold text-navy-700 mb-1.5">পাসওয়ার্ড নিশ্চিত করো</label>
                                                    <div className="relative">
                                                        <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-300" />
                                                        <input
                                                            type="password"
                                                            name="confirmPassword"
                                                            value={formData.confirmPassword}
                                                            onChange={handleChange}
                                                            placeholder="••••••••"
                                                            required
                                                            minLength={6}
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-11 text-sm text-navy-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                        />
                                                    </div>
                                                </motion.div>
                                            )}

                                            {/* Forgot password — login only */}
                                            {activeTab === 'login' && (
                                                <div className="flex items-center justify-between">
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-300 text-brand-500 focus:ring-brand-400 cursor-pointer" />
                                                        <span className="text-xs text-slate-500">মনে রাখো</span>
                                                    </label>
                                                    <button type="button" className="text-xs text-brand-500 hover:text-brand-600 font-semibold transition-colors cursor-pointer">
                                                        পাসওয়ার্ড ভুলে গেছো?
                                                    </button>
                                                </div>
                                            )}

                                            {/* Submit */}
                                            <motion.button
                                                whileTap={{ scale: 0.97 }}
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full bg-gradient-cta text-white font-bold text-sm py-3.5 rounded-xl shadow-cta hover:shadow-cta-hover transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        <span>অপেক্ষা করো...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>{activeTab === 'login' ? 'লগইন করো' : 'একাউন্ট খোলো'}</span>
                                                        <HiOutlineArrowRight className="w-4 h-4" />
                                                    </>
                                                )}
                                            </motion.button>

                                            {/* Divider */}
                                            <div className="relative my-2">
                                                <div className="absolute inset-0 flex items-center">
                                                    <div className="w-full border-t border-slate-100" />
                                                </div>
                                                <div className="relative flex justify-center text-xs">
                                                    <span className="bg-white px-4 text-slate-300 font-medium">অথবা</span>
                                                </div>
                                            </div>

                                            {/* Social Login */}
                                            <div className="grid grid-cols-2 gap-3">
                                                <button
                                                    type="button"
                                                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                                                >
                                                    <FaGoogle className="w-4 h-4 text-red-500" />
                                                    Google
                                                </button>
                                                <button
                                                    type="button"
                                                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                                                >
                                                    <FaFacebookF className="w-4 h-4 text-blue-600" />
                                                    Facebook
                                                </button>
                                            </div>

                                            {/* Switch Tab CTA */}
                                            <p className="text-center text-xs text-slate-400 mt-4">
                                                {activeTab === 'login' ? (
                                                    <>
                                                        একাউন্ট নেই?{' '}
                                                        <button type="button" onClick={() => setActiveTab('register')} className="text-brand-500 font-bold hover:text-brand-600 cursor-pointer">
                                                            ফ্রি রেজিস্ট্রেশন
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        আগে থেকেই একাউন্ট আছে?{' '}
                                                        <button type="button" onClick={() => setActiveTab('login')} className="text-brand-500 font-bold hover:text-brand-600 cursor-pointer">
                                                            লগইন করো
                                                        </button>
                                                    </>
                                                )}
                                            </p>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
