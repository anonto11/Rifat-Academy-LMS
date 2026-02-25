import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlineMegaphone,
    HiOutlineCalculator,
    HiOutlineBeaker,
    HiOutlineBookOpen,
    HiOutlineLightBulb,
    HiOutlineClock,
    HiOutlineEye,
    HiOutlineChevronRight,
    HiOutlineArrowTrendingUp,
    HiOutlineDocumentText,
    HiOutlineAcademicCap,
    HiOutlineStar,
    HiOutlineTag,
    HiOutlineArrowRight,
    HiOutlineCalendarDays,
    HiOutlineFire,
} from 'react-icons/hi2';

/* ============================================================
   Mock Blog / Resource Data
   ============================================================ */
const categories = [
    { id: 'all', label: 'সবগুলো', icon: HiOutlineBookOpen },
    { id: 'notice', label: 'নোটিশ', icon: HiOutlineMegaphone },
    { id: 'formula', label: 'সূত্র', icon: HiOutlineBeaker },
    { id: 'math', label: 'গণিত সমাধান', icon: HiOutlineCalculator },
    { id: 'tips', label: 'টিপস', icon: HiOutlineLightBulb },
];

const blogPosts = [
    // ── Notices ──
    {
        id: 1,
        category: 'notice',
        badge: '📢 জরুরি',
        badgeColor: 'from-red-500 to-rose-600',
        title: 'SSC 2026 রুটিন পরিবর্তন — নতুন রুটিন দেখুন',
        excerpt: 'SSC 2026 পরীক্ষার রুটিনে কিছু পরিবর্তন এসেছে। বিশেষ করে পদার্থবিজ্ঞান ও রসায়ন পরীক্ষার তারিখ পরিবর্তন হয়েছে। নতুন রুটিন এখানে দেখুন।',
        date: '২৫ ফেব্রুয়ারি, ২০২৬',
        readTime: '২ মিনিট',
        views: '১২,৩৪৫',
        pinned: true,
        tags: ['SSC 2026', 'রুটিন', 'জরুরি'],
    },
    {
        id: 2,
        category: 'notice',
        badge: '📋 নোটিশ',
        badgeColor: 'from-blue-500 to-indigo-600',
        title: 'মডেল টেস্ট শুরু হচ্ছে ১ মার্চ থেকে — রেজিস্ট্রেশন করো!',
        excerpt: 'আগামী ১ মার্চ থেকে শুরু হচ্ছে সকল শিক্ষার্থীদের জন্য মডেল টেস্ট সিরিজ। প্রশ্নপত্র হবে বোর্ড স্ট্যান্ডার্ড। এখনই রেজিস্ট্রেশন করো।',
        date: '২৩ ফেব্রুয়ারি, ২০২৬',
        readTime: '৩ মিনিট',
        views: '৮,৭৬৫',
        pinned: true,
        tags: ['মডেল টেস্ট', 'রেজিস্ট্রেশন'],
    },
    {
        id: 3,
        category: 'notice',
        badge: '🎉 আপডেট',
        badgeColor: 'from-emerald-500 to-green-600',
        title: 'নতুন ফিচার — ক্লাসের ভেতরে নোট নেওয়ার সুবিধা চালু হয়েছে',
        excerpt: 'এখন থেকে প্রতিটি ক্লাসের ভেতরে তুমি সরাসরি নোট লিখতে পারবে। নোটগুলো তোমার ড্যাশবোর্ডে সেভ থাকবে।',
        date: '২০ ফেব্রুয়ারি, ২০২৬',
        readTime: '২ মিনিট',
        views: '৫,৪৩২',
        tags: ['নতুন ফিচার', 'আপডেট'],
    },

    // ── Formulas ──
    {
        id: 4,
        category: 'formula',
        badge: '⚡ পদার্থবিজ্ঞান',
        badgeColor: 'from-violet-500 to-purple-600',
        title: 'গতির তিনটি সমীকরণ — সহজ ভাবে মনে রাখার কৌশল',
        excerpt: 'গতির সমীকরণ তিনটি: v = u + at, s = ut + ½at², এবং v² = u² + 2as। এই তিনটি সমীকরণ মনে রাখার জন্য "ভুটাস" পদ্ধতি ব্যবহার করো।',
        date: '১৮ ফেব্রুয়ারি, ২০২৬',
        readTime: '৫ মিনিট',
        views: '১৫,৬৭৮',
        tags: ['পদার্থবিজ্ঞান', 'গতি', 'সূত্র'],
        formulas: ['v = u + at', 's = ut + ½at²', 'v² = u² + 2as'],
    },
    {
        id: 5,
        category: 'formula',
        badge: '🧪 রসায়ন',
        badgeColor: 'from-teal-500 to-cyan-600',
        title: 'রাসায়নিক বন্ধনের সকল সূত্র — SSC বোর্ড প্রশ্নের জন্য',
        excerpt: 'আয়নিক বন্ধন, সমযোজী বন্ধন, এবং ধাতব বন্ধন সম্পর্কিত গুরুত্বপূর্ণ সূত্রসমূহ। বোর্ড পরীক্ষায় এই অধ্যায় থেকে প্রতি বছর ৩-৪টি প্রশ্ন আসে।',
        date: '১৫ ফেব্রুয়ারি, ২০২৬',
        readTime: '৭ মিনিট',
        views: '১১,২৩৪',
        tags: ['রসায়ন', 'বন্ধন', 'সূত্র'],
    },
    {
        id: 6,
        category: 'formula',
        badge: '📐 গণিত',
        badgeColor: 'from-amber-500 to-orange-600',
        title: 'ত্রিকোণমিতির সকল সূত্র — এক পাতায় পুরো চ্যাপ্টার',
        excerpt: 'sin, cos, tan সহ সকল ত্রিকোণমিতিক অনুপাতের সূত্র, পারস্পরিক সম্পর্ক, এবং কোণের মান। মনে রাখার সহজ ছক।',
        date: '১২ ফেব্রুয়ারি, ২০২৬',
        readTime: '৬ মিনিট',
        views: '১৮,৯৮৭',
        tags: ['গণিত', 'ত্রিকোণমিতি', 'সূত্র'],
        formulas: ['sin²θ + cos²θ = 1', 'tanθ = sinθ / cosθ', '1 + tan²θ = sec²θ'],
    },

    // ── Math Solves ──
    {
        id: 7,
        category: 'math',
        badge: '🧮 সমাধান',
        badgeColor: 'from-brand-500 to-red-500',
        title: 'বীজগণিতের ১০টি গুরুত্বপূর্ণ সমস্যা — ধাপে ধাপে সমাধান',
        excerpt: 'SSC বোর্ড পরীক্ষায় বীজগণিত থেকে আসা সবচেয়ে গুরুত্বপূর্ণ ১০টি সমস্যা এবং তাদের পূর্ণাঙ্গ সমাধান।',
        date: '১০ ফেব্রুয়ারি, ২০২৬',
        readTime: '১২ মিনিট',
        views: '২২,৪৫৬',
        tags: ['গণিত', 'বীজগণিত', 'সমাধান'],
    },
    {
        id: 8,
        category: 'math',
        badge: '📊 জ্যামিতি',
        badgeColor: 'from-indigo-500 to-blue-600',
        title: 'উপপাদ্য ৬, ৭, ৮ — জ্যামিতির তিনটি গুরুত্বপূর্ণ প্রমাণ',
        excerpt: 'বৃত্ত সম্পর্কিত উপপাদ্য ৬, ৭, ৮ এর সহজ প্রমাণ এবং বোর্ড পরীক্ষায় যেভাবে লিখতে হবে।',
        date: '৮ ফেব্রুয়ারি, ২০২৬',
        readTime: '১০ মিনিট',
        views: '১৬,৭৮৯',
        tags: ['গণিত', 'জ্যামিতি', 'উপপাদ্য'],
    },
    {
        id: 9,
        category: 'math',
        badge: '🔢 সংখ্যা',
        badgeColor: 'from-pink-500 to-rose-600',
        title: 'লাভ-ক্ষতি ও শতকরা — ২০টি বোর্ড প্রশ্নের সমাধান',
        excerpt: 'ব্যবসায় গণিতের সবচেয়ে গুরুত্বপূর্ণ অংশ — লাভ-ক্ষতি, শতকরা, এবং সুদ-কষা। গত ১০ বছরের বোর্ড প্রশ্ন সমাধান।',
        date: '৫ ফেব্রুয়ারি, ২০২৬',
        readTime: '১৫ মিনিট',
        views: '১৯,৩৪৫',
        tags: ['গণিত', 'লাভ-ক্ষতি', 'বোর্ড প্রশ্ন'],
    },

    // ── Tips ──
    {
        id: 10,
        category: 'tips',
        badge: '🎯 পরামর্শ',
        badgeColor: 'from-emerald-500 to-teal-600',
        title: 'SSC পরীক্ষায় A+ পাওয়ার ১০টি কার্যকর কৌশল',
        excerpt: 'অভিজ্ঞ শিক্ষকদের পরামর্শে তৈরি SSC পরীক্ষায় GPA 5.00 পাওয়ার গোপন কৌশল। রুটিন তৈরি থেকে শুরু করে পরীক্ষার হলে কীভাবে উত্তর লিখবে।',
        date: '৩ ফেব্রুয়ারি, ২০২৬',
        readTime: '৮ মিনিট',
        views: '২৫,৬৭৮',
        tags: ['SSC', 'A+', 'পরামর্শ'],
    },
    {
        id: 11,
        category: 'tips',
        badge: '📝 পরীক্ষা',
        badgeColor: 'from-sky-500 to-blue-600',
        title: 'পরীক্ষার খাতায় উত্তর লেখার সঠিক নিয়ম — পরীক্ষক যা চান',
        excerpt: 'পরীক্ষায় নম্বর বাড়ানোর সবচেয়ে সহজ উপায় হলো সুন্দরভাবে উত্তর উপস্থাপন করা। চিত্র আঁকা, হেডিং দেওয়া, এবং পয়েন্ট আকারে লেখার কৌশল।',
        date: '১ ফেব্রুয়ারি, ২০২৬',
        readTime: '৬ মিনিট',
        views: '১৪,৫৬৭',
        tags: ['পরীক্ষা', 'লেখার নিয়ম', 'কৌশল'],
    },
    {
        id: 12,
        category: 'tips',
        badge: '🧠 স্মৃতি',
        badgeColor: 'from-purple-500 to-violet-600',
        title: 'যেকোনো কিছু দ্রুত মুখস্ত করার ৫টি বৈজ্ঞানিক পদ্ধতি',
        excerpt: 'Spaced Repetition, Active Recall, Feynman Technique সহ ৫টি বৈজ্ঞানিক পদ্ধতি যা তোমার পড়াশোনাকে করবে আরও কার্যকর।',
        date: '২৮ জানুয়ারি, ২০২৬',
        readTime: '৭ মিনিট',
        views: '২০,১২৩',
        tags: ['মুখস্ত', 'স্টাডি টিপস', 'বৈজ্ঞানিক'],
    },
];

const pinnedPosts = blogPosts.filter((p) => p.pinned);

/* ============================================================
   BlogPage Component
   ============================================================ */
export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredPosts = blogPosts.filter((post) => {
        const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
        const matchesSearch = !searchQuery || post.title.includes(searchQuery) || post.excerpt.includes(searchQuery) || post.tags?.some((t) => t.includes(searchQuery));
        return matchesCategory && matchesSearch;
    });

    const getCategoryIcon = (cat) => {
        const mapping = { notice: '📢', formula: '⚗️', math: '🧮', tips: '💡' };
        return mapping[cat] || '📖';
    };

    return (
        <>
            {/* ====== Hero Section ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 right-[10%] w-80 h-80 bg-brand-500/[0.07] rounded-full blur-[120px]" />
                    <div className="absolute -bottom-20 left-[15%] w-60 h-60 bg-accent-500/[0.05] rounded-full blur-[100px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/[0.03] rounded-full blur-[150px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6"
                    >
                        <HiOutlineFire className="w-4 h-4 text-brand-400" />
                        <span className="text-brand-300 text-sm font-semibold">ব্লগ ও রিসোর্স</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight"
                    >
                        নোটিশ, সূত্র ও{' '}
                        <span className="text-gradient-brand">সমাধান</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-white/45 text-base sm:text-lg max-w-xl mx-auto mb-8"
                    >
                        গুরুত্বপূর্ণ নোটিশ, সকল সূত্র, গণিত সমাধান এবং পরীক্ষার টিপস এক জায়গায়
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="max-w-md mx-auto"
                    >
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="সূত্র, বিষয় বা টপিক খুঁজুন..."
                                className="w-full bg-white/[0.08] border border-white/[0.12] rounded-2xl px-5 py-3.5 pl-12 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-brand-500/50 focus:bg-white/[0.12] transition-all backdrop-blur-sm"
                            />
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                        </div>
                    </motion.div>
                </div>

                {/* Wave separator */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 60V30C360 0 720 50 1080 25C1260 12 1350 18 1440 20V60H0Z" fill="#f9fafb" />
                    </svg>
                </div>
            </section>

            {/* ====== Pinned / Important Notices ====== */}
            {pinnedPosts.length > 0 && (
                <section className="py-8 md:py-12 bg-gradient-section relative overflow-hidden">
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                        <div className="flex items-center gap-2 mb-5">
                            <HiOutlineMegaphone className="w-5 h-5 text-red-500" />
                            <h2 className="font-bold text-navy-800 text-lg">📌 গুরুত্বপূর্ণ নোটিশ</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pinnedPosts.map((post, i) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative bg-white rounded-2xl p-5 sm:p-6 border border-red-100 hover:border-red-200 shadow-sm hover:shadow-card transition-all duration-300 cursor-pointer group overflow-hidden"
                                >
                                    {/* Pinned indicator */}
                                    <div className="absolute top-0 right-0 bg-gradient-to-bl from-red-500 to-rose-600 text-white text-[9px] font-bold px-3 py-1.5 rounded-bl-xl">
                                        পিন করা
                                    </div>

                                    <div className="flex items-start gap-3 sm:gap-4">
                                        <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${post.badgeColor} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            <span className="text-lg sm:text-xl">📢</span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-navy-800 font-bold text-sm sm:text-base mb-1.5 group-hover:text-brand-600 transition-colors leading-snug">
                                                {post.title}
                                            </h3>
                                            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
                                                {post.excerpt}
                                            </p>
                                            <div className="flex items-center gap-3 text-[10px] sm:text-xs text-slate-400">
                                                <span className="flex items-center gap-1">
                                                    <HiOutlineCalendarDays className="w-3 h-3" />
                                                    {post.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <HiOutlineEye className="w-3 h-3" />
                                                    {post.views}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ====== Category Tabs + Blog Grid ====== */}
            <section className="py-10 md:py-16 bg-gradient-section relative overflow-hidden">
                <div className="absolute top-0 left-[25%] w-96 h-96 bg-brand-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-[10%] w-72 h-72 bg-violet-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Category Filters */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${activeCategory === cat.id
                                    ? 'bg-gradient-cta text-white shadow-cta scale-105'
                                    : 'bg-white text-slate-500 border border-slate-200 hover:border-brand-300 hover:text-brand-600 hover:shadow-sm'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {cat.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* Results count */}
                    <p className="text-sm text-slate-400 mb-6 sm:mb-8 text-center font-medium">
                        মোট <span className="font-bold text-navy-800">{filteredPosts.length}</span>টি পোস্ট পাওয়া গেছে
                    </p>

                    {/* Blog Posts Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        <AnimatePresence mode="popLayout">
                            {filteredPosts.map((post, index) => (
                                <motion.article
                                    key={post.id}
                                    layout
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                    whileHover={{ y: -6 }}
                                    className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover border border-slate-100/80 transition-all duration-500 cursor-pointer group relative"
                                >
                                    {/* Category color bar */}
                                    <div className={`h-1 bg-gradient-to-r ${post.badgeColor}`} />

                                    <div className="p-5 sm:p-6">
                                        {/* Badge + Read time */}
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold bg-gradient-to-r ${post.badgeColor} bg-clip-text text-transparent`}>
                                                {post.badge}
                                            </span>
                                            <span className="text-[10px] sm:text-xs text-slate-300 flex items-center gap-1">
                                                <HiOutlineClock className="w-3 h-3" />
                                                {post.readTime}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-navy-800 font-bold text-sm sm:text-[15px] leading-snug mb-2.5 group-hover:text-brand-600 transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>

                                        {/* Excerpt */}
                                        <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed mb-4 line-clamp-3">
                                            {post.excerpt}
                                        </p>

                                        {/* Formula preview (if applicable) */}
                                        {post.formulas && (
                                            <div className="flex flex-wrap gap-1.5 mb-4">
                                                {post.formulas.map((f) => (
                                                    <span key={f} className="text-[10px] font-mono font-bold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-lg border border-violet-100">
                                                        {f}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {post.tags?.slice(0, 3).map((tag) => (
                                                <span key={tag} className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Footer: date + views + read more */}
                                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                            <div className="flex items-center gap-3 text-[10px] sm:text-xs text-slate-300">
                                                <span className="flex items-center gap-1">
                                                    <HiOutlineCalendarDays className="w-3 h-3" />
                                                    {post.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <HiOutlineEye className="w-3 h-3" />
                                                    {post.views}
                                                </span>
                                            </div>
                                            <span className="text-brand-500 text-xs font-bold group-hover:text-brand-600 transition-colors flex items-center gap-1">
                                                পড়ুন
                                                <HiOutlineArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Hover gradient overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${post.badgeColor} opacity-0 group-hover:opacity-[0.02] transition-opacity duration-500 pointer-events-none`} />
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Empty State */}
                    {filteredPosts.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-20"
                        >
                            <span className="text-5xl mb-4 block">🔍</span>
                            <p className="text-slate-400 text-lg font-medium mb-2">কোনো পোস্ট পাওয়া যায়নি</p>
                            <p className="text-slate-300 text-sm">অন্য ক্যাটেগরি বা সার্চ টার্ম ব্যবহার করো</p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* ====== Quick Formula Reference Section ====== */}
            <section className="py-16 md:py-24 bg-gradient-hero noise-overlay relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-500/[0.08] rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-violet-500/[0.06] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 sm:mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-tight">
                                কুইক সূত্র রেফারেন্স ⚡
                            </h2>
                            <p className="text-white/40 text-sm sm:text-base max-w-md mx-auto">
                                পরীক্ষার আগে দ্রুত রিভিশনের জন্য গুরুত্বপূর্ণ সূত্রসমূহ
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {[
                            { subject: 'পদার্থবিজ্ঞান', icon: '⚛️', formulas: ['F = ma', 'W = Fs cosθ', 'P = W/t', 'v = u + at'], color: 'from-violet-500/20 to-purple-500/20', border: 'border-violet-500/15' },
                            { subject: 'রসায়ন', icon: '🧪', formulas: ['PV = nRT', 'pH = -log[H⁺]', 'ΔG = ΔH - TΔS', 'n = m/M'], color: 'from-teal-500/20 to-cyan-500/20', border: 'border-teal-500/15' },
                            { subject: 'গণিত', icon: '📐', formulas: ['a² + b² = c²', '(a+b)² = a²+2ab+b²', 'sin²θ + cos²θ = 1', 'logₐ(mn) = logₐm + logₐn'], color: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/15' },
                        ].map((item, idx) => (
                            <motion.div
                                key={item.subject}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className={`bg-gradient-to-br ${item.color} rounded-2xl p-5 sm:p-6 border ${item.border} glass-dark`}
                            >
                                <div className="flex items-center gap-2.5 mb-4">
                                    <span className="text-2xl">{item.icon}</span>
                                    <h3 className="text-white font-bold text-sm sm:text-base">{item.subject}</h3>
                                </div>
                                <div className="space-y-2">
                                    {item.formulas.map((f) => (
                                        <div key={f} className="flex items-center gap-2.5 bg-white/[0.05] rounded-xl px-3.5 py-2.5 border border-white/[0.06]">
                                            <span className="text-brand-400 text-xs font-bold">▸</span>
                                            <span className="text-white/80 font-mono text-xs sm:text-sm font-semibold">{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== Bottom CTA ====== */}
            <section className="py-16 md:py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-[30%] w-72 h-72 bg-brand-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

                <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 bg-brand-50 rounded-full px-5 py-2.5 mb-6 border border-brand-100">
                            <HiOutlineAcademicCap className="w-4 h-4 text-brand-500" />
                            <span className="text-brand-600 text-sm font-semibold">আরো রিসোর্স দরকার?</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold text-navy-800 mb-4 leading-tight tracking-tight">
                            ফ্রি কোর্সে যুক্ত হও,{' '}
                            <span className="text-gradient-brand">সব রিসোর্স পাও!</span>
                        </h2>
                        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                            আমাদের SSC 2026 ফ্রি কোর্সে ভর্তি হয়ে লেকচার শিট, সমাধান, এবং মডেল টেস্ট পাও
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                to="/ssc-2026-free"
                                className="inline-flex items-center gap-2 bg-gradient-cta text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:scale-105"
                            >
                                🚀 ফ্রি কোর্সে ভর্তি হও
                            </Link>
                            <Link
                                to="/courses"
                                className="inline-flex items-center gap-2 text-brand-600 font-bold text-sm px-7 py-3.5 rounded-2xl border border-brand-200 hover:bg-brand-50 transition-all"
                            >
                                সব কোর্স দেখুন →
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
