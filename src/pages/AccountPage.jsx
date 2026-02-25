import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    HiOutlineUser,
    HiOutlineEnvelope,
    HiOutlinePhone,
    HiOutlineAcademicCap,
    HiOutlinePencilSquare,
    HiOutlineCog6Tooth,
    HiOutlineBellAlert,
    HiOutlineBookOpen,
    HiOutlineChartBarSquare,
    HiOutlineTrophy,
    HiOutlineCalendarDays,
    HiOutlineArrowRightOnRectangle,
    HiOutlineCheckBadge,
    HiOutlineShieldCheck,
    HiOutlineCamera,
    HiOutlineStar,
    HiOutlineClock,
    HiOutlinePlayCircle,
    HiOutlineArrowTrendingUp,
    HiOutlineFire,
    HiOutlineChartBar,
    HiOutlineGlobeAlt,
    HiOutlineSparkles,
    HiOutlineDocumentText,
} from 'react-icons/hi2';

/* ============================================================
   Mock User Data
   ============================================================ */
const mockUser = {
    name: 'Walid Islam Anonto',
    email: 'arif@example.com',
    phone: '01712-345678',
    class: 'SSC 2026',
    board: 'ঢাকা বোর্ড',
    school: 'Uttara High School & college',
    joined: '১৫ জানুয়ারি, ২০২৬',
    avatar: null,
    xp: 2450,
    level: 12,
    nextLevelXp: 3000,
    rank: '৫ম',
    totalStudyHours: '১২৬',
};

const mockStats = [
    { label: 'সম্পূর্ণ ক্লাস', value: '৪৫', emoji: '📚', trend: '+৫ এই সপ্তাহে', trendUp: true },
    { label: 'মডেল টেস্ট', value: '১২', emoji: '📝', trend: '+২ এই সপ্তাহে', trendUp: true },
    { label: 'অর্জন ব্যাজ', value: '৮', emoji: '🏆', trend: '৬/৮ থেকে আপ', trendUp: true },
    { label: 'স্ট্রিক দিন', value: '২১', emoji: '🔥', trend: 'সর্বোচ্চ ২৫ দিন', trendUp: false },
];

const mockEnrolledCourses = [
    { title: 'SSC 2026 পদার্থবিজ্ঞান', progress: 68, totalClasses: 40, completed: 27, badge: '⚛️', lastActive: '২ ঘণ্টা আগে', nextClass: 'গতি ও সরণ — পর্ব ২৮', gradient: 'from-violet-500 to-purple-600' },
    { title: 'SSC 2026 রসায়ন', progress: 45, totalClasses: 35, completed: 16, badge: '🧪', lastActive: 'গতকাল', nextClass: 'রাসায়নিক বন্ধন — পর্ব ১৭', gradient: 'from-teal-500 to-cyan-600' },
    { title: 'SSC 2026 গণিত', progress: 80, totalClasses: 50, completed: 40, badge: '📐', lastActive: '৫ ঘণ্টা আগে', nextClass: 'ত্রিকোণমিতি — পর্ব ৪১', gradient: 'from-amber-500 to-orange-600' },
    { title: 'SSC 2026 English', progress: 30, totalClasses: 30, completed: 9, badge: '📖', lastActive: '৩ দিন আগে', nextClass: 'Narration Change — Part 10', gradient: 'from-blue-500 to-indigo-600' },
];

const mockBadges = [
    { name: 'প্রথম ক্লাস', icon: '🎯', earned: true, desc: 'প্রথম ক্লাস দেখেছো' },
    { name: '৭ দিন স্ট্রিক', icon: '🔥', earned: true, desc: '৭ দিন পরপর পড়েছো' },
    { name: '১০ মডেল টেস্ট', icon: '📝', earned: true, desc: '১০টি মডেল টেস্ট দিয়েছো' },
    { name: 'ফাস্ট লার্নার', icon: '⚡', earned: true, desc: '১ দিনে ৫ ক্লাস শেষ' },
    { name: 'কুইজ মাস্টার', icon: '🧠', earned: true, desc: '১০০% কুইজ স্কোর' },
    { name: 'গণিত তারকা', icon: '⭐', earned: true, desc: 'গণিত কোর্স ৫০% সম্পূর্ণ' },
    { name: '৩০ দিন স্ট্রিক', icon: '💎', earned: false, desc: '৩০ দিন স্ট্রিক অর্জন করো' },
    { name: 'সব কোর্স সম্পূর্ণ', icon: '🏆', earned: false, desc: 'সকল কোর্স শেষ করো' },
    { name: 'শীর্ষ ৫', icon: '👑', earned: false, desc: 'লিডারবোর্ডে শীর্ষ ৫ এ যাও' },
];

const mockActivity = [
    { action: 'ক্লাস দেখেছো', detail: 'গতি ও সরণ — পর্ব ২৭', time: '২ ঘণ্টা আগে', icon: '▶️', color: 'bg-violet-50 text-violet-600' },
    { action: 'মডেল টেস্ট দিয়েছো', detail: 'পদার্থবিজ্ঞান — সেট ১২', time: '৫ ঘণ্টা আগে', icon: '📝', color: 'bg-blue-50 text-blue-600' },
    { action: 'ব্যাজ অর্জন', detail: 'গণিত তারকা ⭐', time: 'গতকাল', icon: '🏅', color: 'bg-amber-50 text-amber-600' },
    { action: 'নোট সেভ করেছো', detail: 'রাসায়নিক বন্ধন — নোট ১', time: 'গতকাল', icon: '📒', color: 'bg-emerald-50 text-emerald-600' },
    { action: 'কুইজে ১০০% পেয়েছো', detail: 'ত্রিকোণমিতি কুইজ ৪', time: '২ দিন আগে', icon: '✅', color: 'bg-green-50 text-green-600' },
];

const weeklyStudyData = [
    { day: 'শনি', hours: 3.5, max: 5 },
    { day: 'রবি', hours: 2, max: 5 },
    { day: 'সোম', hours: 4, max: 5 },
    { day: 'মঙ্গল', hours: 1.5, max: 5 },
    { day: 'বুধ', hours: 3, max: 5 },
    { day: 'বৃহ', hours: 4.5, max: 5 },
    { day: 'শুক্র', hours: 2.5, max: 5 },
];

/* ============================================================
   AccountPage Component (Enhanced)
   ============================================================ */
export default function AccountPage() {
    const [activeSection, setActiveSection] = useState('overview');
    const [isEditing, setIsEditing] = useState(false);
    const [userData, setUserData] = useState(mockUser);
    const [hoveredBadge, setHoveredBadge] = useState(null);
    const [notifSettings, setNotifSettings] = useState({
        classReminder: true,
        modelTest: true,
        newContent: false,
        newsletter: true,
    });

    const handleSave = () => {
        setIsEditing(false);
    };

    const sections = [
        { id: 'overview', label: 'ওভারভিউ', icon: HiOutlineChartBar },
        { id: 'courses', label: 'কোর্সসমূহ', icon: HiOutlineBookOpen },
        { id: 'profile', label: 'প্রোফাইল', icon: HiOutlineUser },
        { id: 'settings', label: 'সেটিংস', icon: HiOutlineCog6Tooth },
    ];

    const levelProgress = (userData.xp / userData.nextLevelXp) * 100;

    return (
        <>
            {/* ====== Hero Header — Enhanced with XP bar & richer layout ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-40 right-[10%] w-[500px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[160px]" />
                    <div className="absolute -bottom-32 left-[5%] w-96 h-96 bg-violet-500/[0.06] rounded-full blur-[130px]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-500/[0.04] rounded-full blur-[150px]" />
                </div>

                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16">
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                        {/* Avatar */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="relative group"
                        >
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 flex items-center justify-center shadow-xl shadow-brand-500/30 ring-4 ring-white/10">
                                <span className="text-white font-extrabold text-3xl sm:text-4xl">
                                    {userData.name.charAt(0)}
                                </span>
                            </div>
                            <button className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-white shadow-lg flex items-center justify-center text-slate-400 hover:text-brand-500 hover:scale-110 transition-all cursor-pointer">
                                <HiOutlineCamera className="w-4.5 h-4.5" />
                            </button>
                            <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-2 border-navy-900 flex items-center justify-center shadow-lg">
                                <HiOutlineCheckBadge className="w-4 h-4 text-white" />
                            </div>
                            {/* Level badge */}
                            <div className="absolute -bottom-2 -left-2 glass-dark rounded-lg px-2 py-0.5 text-[10px] font-bold text-brand-300 border border-brand-500/20">
                                LV {userData.level}
                            </div>
                        </motion.div>

                        {/* User Info + XP */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-center md:text-left flex-1"
                        >
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1.5 tracking-tight">{userData.name}</h1>
                            <p className="text-white/40 text-sm mb-3">{userData.class} • {userData.board} • {userData.school}</p>

                            {/* Badges & Streak */}
                            <div className="flex items-center gap-2 justify-center md:justify-start mb-4 flex-wrap">
                                <span className="inline-flex items-center gap-1.5 glass-dark rounded-full px-3.5 py-1.5 text-[11px] text-brand-300 font-bold border border-brand-500/15">
                                    <HiOutlineStar className="w-3.5 h-3.5" />
                                    প্রিমিয়াম সদস্য
                                </span>
                                <span className="inline-flex items-center gap-1.5 glass-dark rounded-full px-3.5 py-1.5 text-[11px] text-emerald-300 font-bold border border-emerald-500/15">
                                    🔥 ২১ দিন স্ট্রিক
                                </span>
                                <span className="inline-flex items-center gap-1.5 glass-dark rounded-full px-3.5 py-1.5 text-[11px] text-violet-300 font-bold border border-violet-500/15">
                                    🏅 র‍্যাংক #{userData.rank}
                                </span>
                            </div>

                            {/* XP Progress Bar */}
                            <div className="max-w-sm mx-auto md:mx-0">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] text-white/40 font-medium">লেভেল {userData.level}</span>
                                    <span className="text-[11px] text-brand-300 font-bold">{userData.xp}/{userData.nextLevelXp} XP</span>
                                </div>
                                <div className="h-2.5 bg-white/[0.08] rounded-full overflow-hidden backdrop-blur-sm">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${levelProgress}%` }}
                                        transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                        className="h-full bg-gradient-to-r from-brand-400 via-brand-500 to-amber-400 rounded-full relative"
                                    >
                                        <div className="absolute inset-0 shimmer-bg rounded-full" />
                                    </motion.div>
                                </div>
                                <p className="text-[10px] text-white/25 mt-1">পরবর্তী লেভেলে আরো {userData.nextLevelXp - userData.xp} XP দরকার</p>
                            </div>
                        </motion.div>

                        {/* Quick Stats — right side on desktop */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="hidden lg:flex flex-col gap-2.5"
                        >
                            {[
                                { label: 'মোট পড়ার সময়', value: `${userData.totalStudyHours} ঘণ্টা`, icon: HiOutlineClock, color: 'text-sky-300' },
                                { label: 'সম্পূর্ণ কোর্স', value: '০/৪', icon: HiOutlineBookOpen, color: 'text-violet-300' },
                                { label: 'গড় স্কোর', value: '৮৫%', icon: HiOutlineArrowTrendingUp, color: 'text-emerald-300' },
                            ].map((item) => (
                                <div key={item.label} className="glass-dark rounded-xl px-4 py-3 flex items-center gap-3 min-w-[200px]">
                                    <item.icon className={`w-5 h-5 ${item.color} shrink-0`} />
                                    <div>
                                        <p className="text-white font-bold text-sm">{item.value}</p>
                                        <p className="text-white/30 text-[10px]">{item.label}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 60V30C360 0 720 50 1080 25C1260 12 1350 18 1440 20V60H0Z" fill="#f9fafb" />
                    </svg>
                </div>
            </section>



            {/* ====== Section Tabs + Main Content ====== */}
            <section className="py-8 md:py-12 bg-gradient-section relative overflow-hidden">
                <div className="absolute top-0 left-[25%] w-96 h-96 bg-brand-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    {/* Tabs */}
                    <div className="flex items-center gap-1 bg-white rounded-2xl p-1.5 shadow-card border border-slate-100/80 mb-8 max-w-lg mx-auto sm:mx-0 overflow-x-auto">
                        {sections.map((sec) => (
                            <button
                                key={sec.id}
                                onClick={() => setActiveSection(sec.id)}
                                className={`flex-1 flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${activeSection === sec.id
                                    ? 'bg-gradient-cta text-white shadow-cta scale-[1.02]'
                                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                                    }`}
                            >
                                <sec.icon className="w-4 h-4" />
                                {sec.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {/* ── Overview Section (NEW!) ── */}
                        {activeSection === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="grid grid-cols-1 lg:grid-cols-3 gap-5"
                            >
                                {/* Weekly Study Chart */}
                                <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 shadow-card border border-slate-100/80">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-navy-800 font-bold text-base flex items-center gap-2">
                                            <HiOutlineChartBar className="w-5 h-5 text-brand-500" />
                                            সাপ্তাহিক পড়াশোনা
                                        </h3>
                                        <span className="text-[11px] text-slate-400 font-medium bg-slate-50 px-3 py-1 rounded-lg">এই সপ্তাহ</span>
                                    </div>
                                    <div className="flex items-end justify-between gap-2 sm:gap-3 h-44 sm:h-52">
                                        {weeklyStudyData.map((day, idx) => (
                                            <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${(day.hours / day.max) * 100}%` }}
                                                    transition={{ delay: 0.2 + idx * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                                    className="w-full max-w-[40px] bg-gradient-to-t from-brand-500 to-brand-300 rounded-xl relative group cursor-pointer hover:from-brand-600 hover:to-brand-400 transition-all"
                                                >
                                                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-navy-800 text-white text-[9px] font-bold px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                                        {day.hours} ঘণ্টা
                                                    </div>
                                                </motion.div>
                                                <span className="text-[10px] sm:text-[11px] text-slate-400 font-semibold">{day.day}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                                        <span className="text-xs text-slate-400">মোট এই সপ্তাহে: <span className="font-bold text-navy-800">২১ ঘণ্টা</span></span>
                                        <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                                            <HiOutlineArrowTrendingUp className="w-3.5 h-3.5" />
                                            গত সপ্তাহের চেয়ে +৩ ঘণ্টা
                                        </span>
                                    </div>
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100/80">
                                    <h3 className="text-navy-800 font-bold text-base mb-4 flex items-center gap-2">
                                        <HiOutlineClock className="w-5 h-5 text-blue-500" />
                                        সাম্প্রতিক কার্যকলাপ
                                    </h3>
                                    <div className="space-y-3">
                                        {mockActivity.map((act, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 + idx * 0.06, duration: 0.4 }}
                                                className="flex items-start gap-3 group"
                                            >
                                                <div className={`w-8 h-8 rounded-lg ${act.color} flex items-center justify-center text-sm shrink-0`}>
                                                    {act.icon}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-navy-800 text-xs font-semibold">{act.action}</p>
                                                    <p className="text-slate-400 text-[11px] truncate">{act.detail}</p>
                                                </div>
                                                <span className="text-[10px] text-slate-300 whitespace-nowrap shrink-0">{act.time}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Continue Learning — Full Width */}
                                <div className="lg:col-span-3 bg-gradient-to-r from-navy-800 via-navy-900 to-navy-950 rounded-3xl p-5 sm:p-7 shadow-elevated relative overflow-hidden">
                                    <div className="absolute inset-0 pointer-events-none">
                                        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-500/[0.08] rounded-full blur-[100px]" />
                                    </div>
                                    <div className="relative z-10">
                                        <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                                            <HiOutlinePlayCircle className="w-5 h-5 text-brand-400" />
                                            শেখা চালিয়ে যাও
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                            {mockEnrolledCourses.map((course, idx) => (
                                                <motion.div
                                                    key={course.title}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.3 + idx * 0.08, duration: 0.4 }}
                                                >
                                                    <Link
                                                        to="/learning"
                                                        className="glass-dark rounded-2xl p-4 block hover:bg-white/[0.08] transition-all group"
                                                    >
                                                        <div className="flex items-center gap-2.5 mb-3">
                                                            <span className="text-xl">{course.badge}</span>
                                                            <span className="text-white text-xs font-bold truncate">{course.title.replace('SSC 2026 ', '')}</span>
                                                        </div>
                                                        <p className="text-white/40 text-[11px] mb-3 truncate">{course.nextClass}</p>
                                                        <div className="h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                                                            <div className={`h-full bg-gradient-to-r ${course.gradient} rounded-full`} style={{ width: `${course.progress}%` }} />
                                                        </div>
                                                        <div className="flex justify-between mt-1.5">
                                                            <span className="text-[10px] text-white/25">{course.completed}/{course.totalClasses}</span>
                                                            <span className="text-[10px] text-brand-300 font-bold">{course.progress}%</span>
                                                        </div>
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Badges Preview */}
                                <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 shadow-card border border-slate-100/80">
                                    <div className="flex items-center justify-between mb-5">
                                        <h3 className="text-navy-800 font-bold text-base flex items-center gap-2">
                                            <HiOutlineTrophy className="w-5 h-5 text-amber-500" />
                                            অর্জন ব্যাজ
                                        </h3>
                                        <span className="text-xs bg-amber-50 text-amber-600 font-bold px-3 py-1 rounded-full">{mockBadges.filter(b => b.earned).length}/{mockBadges.length}</span>
                                    </div>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-3">
                                        {mockBadges.map((badge, idx) => (
                                            <motion.div
                                                key={badge.name}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.2 + idx * 0.05, duration: 0.4 }}
                                                onMouseEnter={() => setHoveredBadge(badge.name)}
                                                onMouseLeave={() => setHoveredBadge(null)}
                                                className={`relative rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center gap-1.5 text-center transition-all duration-300 ${badge.earned
                                                    ? 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border border-amber-200/60 hover:shadow-md hover:scale-105 cursor-pointer'
                                                    : 'bg-slate-50/50 border border-slate-100 opacity-35 grayscale'
                                                    }`}
                                            >
                                                <span className="text-2xl sm:text-3xl">{badge.icon}</span>
                                                <span className="text-[9px] sm:text-[10px] font-bold text-slate-600 leading-tight">{badge.name}</span>
                                                {/* Tooltip */}
                                                {hoveredBadge === badge.name && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="absolute -bottom-9 left-1/2 -translate-x-1/2 bg-navy-800 text-white text-[9px] font-medium px-2.5 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg"
                                                    >
                                                        {badge.desc}
                                                    </motion.div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quick Links */}
                                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100/80">
                                    <h3 className="text-navy-800 font-bold text-base mb-4 flex items-center gap-2">
                                        <HiOutlineSparkles className="w-5 h-5 text-brand-500" />
                                        দ্রুত অ্যাক্সেস
                                    </h3>
                                    <div className="space-y-2.5">
                                        {[
                                            { label: 'AI স্টাডি সহকারী', path: '/ai-chat', icon: '🤖', desc: 'প্রশ্ন করো, উত্তর পাও' },
                                            { label: 'ব্লগ ও রিসোর্স', path: '/blog', icon: '📚', desc: 'সূত্র, টিপস ও নোটিশ' },
                                            { label: 'সব কোর্স', path: '/courses', icon: '🎓', desc: 'নতুন কোর্সে ভর্তি হও' },
                                        ].map((link) => (
                                            <Link
                                                key={link.path}
                                                to={link.path}
                                                className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all group"
                                            >
                                                <span className="text-xl">{link.icon}</span>
                                                <div className="flex-1">
                                                    <p className="text-navy-800 text-xs font-bold group-hover:text-brand-600 transition-colors">{link.label}</p>
                                                    <p className="text-slate-400 text-[10px]">{link.desc}</p>
                                                </div>
                                                <span className="text-slate-300 group-hover:text-brand-500 transition-colors text-sm">→</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* ── Courses Section ── */}
                        {activeSection === 'courses' && (
                            <motion.div
                                key="courses"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    {mockEnrolledCourses.map((course, idx) => (
                                        <motion.div
                                            key={course.title}
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                            className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100/80 hover:shadow-card-hover transition-all duration-300 group"
                                        >
                                            {/* Color header bar */}
                                            <div className={`h-1.5 bg-gradient-to-r ${course.gradient}`} />
                                            <div className="p-5 sm:p-6">
                                                <div className="flex items-start gap-4 mb-4">
                                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.gradient} flex items-center justify-center text-2xl shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                                        {course.badge}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-navy-800 font-bold text-[15px] mb-1 group-hover:text-brand-600 transition-colors">{course.title}</h4>
                                                        <p className="text-slate-400 text-[11px]">{course.completed}/{course.totalClasses} ক্লাস সম্পূর্ণ</p>
                                                        <p className="text-slate-300 text-[10px] flex items-center gap-1 mt-0.5">
                                                            <HiOutlineClock className="w-3 h-3" />
                                                            সর্বশেষ: {course.lastActive}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Next class preview */}
                                                <div className="bg-slate-50 rounded-xl px-3.5 py-2.5 mb-4 border border-slate-100">
                                                    <p className="text-[10px] text-slate-400 font-medium mb-0.5">পরবর্তী ক্লাস</p>
                                                    <p className="text-navy-800 text-xs font-bold flex items-center gap-1.5">
                                                        <HiOutlinePlayCircle className="w-3.5 h-3.5 text-brand-500" />
                                                        {course.nextClass}
                                                    </p>
                                                </div>

                                                {/* Progress */}
                                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${course.progress}%` }}
                                                        transition={{ delay: 0.3 + idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                                        className={`h-full bg-gradient-to-r ${course.gradient} rounded-full relative`}
                                                    >
                                                        <div className="absolute inset-0 shimmer-bg rounded-full" />
                                                    </motion.div>
                                                </div>
                                                <div className="flex justify-between mb-4">
                                                    <span className="text-[11px] text-slate-400 font-medium">অগ্রগতি</span>
                                                    <span className="text-xs font-extrabold text-navy-800">{course.progress}%</span>
                                                </div>

                                                <Link
                                                    to="/learning"
                                                    className={`w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-gradient-to-r ${course.gradient} py-3 rounded-xl shadow-sm hover:shadow-md transition-all hover:scale-[1.02]`}
                                                >
                                                    <HiOutlinePlayCircle className="w-4 h-4" />
                                                    ক্লাসে যাও
                                                </Link>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mt-8 text-center">
                                    <Link
                                        to="/courses"
                                        className="inline-flex items-center gap-2 bg-gradient-cta text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:scale-105"
                                    >
                                        🎓 নতুন কোর্সে ভর্তি হও
                                    </Link>
                                </div>
                            </motion.div>
                        )}

                        {/* ── Profile Section ── */}
                        {activeSection === 'profile' && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="grid grid-cols-1 lg:grid-cols-5 gap-5"
                            >
                                {/* Personal Info Card */}
                                <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-100/80">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-navy-800 font-bold text-base sm:text-lg flex items-center gap-2">
                                            <HiOutlineUser className="w-5 h-5 text-brand-500" />
                                            ব্যক্তিগত তথ্য
                                        </h3>
                                        <button
                                            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                                            className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${isEditing
                                                ? 'bg-gradient-cta text-white shadow-cta'
                                                : 'text-brand-500 hover:bg-brand-50 border border-brand-200'
                                                }`}
                                        >
                                            <HiOutlinePencilSquare className="w-3.5 h-3.5" />
                                            {isEditing ? 'সেভ করো' : 'এডিট'}
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {[
                                            { label: 'পুরো নাম', value: userData.name, key: 'name', icon: HiOutlineUser },
                                            { label: 'ইমেইল', value: userData.email, key: 'email', icon: HiOutlineEnvelope },
                                            { label: 'ফোন', value: userData.phone, key: 'phone', icon: HiOutlinePhone },
                                            { label: 'ক্লাস', value: userData.class, key: 'class', icon: HiOutlineAcademicCap },
                                            { label: 'বোর্ড', value: userData.board, key: 'board', icon: HiOutlineGlobeAlt },
                                            { label: 'স্কুল', value: userData.school, key: 'school', icon: HiOutlineAcademicCap },
                                        ].map((field) => (
                                            <div key={field.key} className="flex items-center gap-3 sm:gap-4 py-1">
                                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center shrink-0 border border-slate-100">
                                                    <field.icon className="w-4.5 h-4.5 text-slate-400" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[10px] text-slate-400 font-semibold mb-0.5 uppercase tracking-wider">{field.label}</p>
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={userData[field.key]}
                                                            onChange={(e) => setUserData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-navy-800 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                                                        />
                                                    ) : (
                                                        <p className="text-navy-800 text-sm font-bold truncate">{field.value}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-300">
                                        <HiOutlineCalendarDays className="w-3.5 h-3.5" />
                                        যোগদানের তারিখ: {userData.joined}
                                    </div>
                                </div>

                                {/* Right Column — Badges + Stats */}
                                <div className="lg:col-span-2 space-y-5">
                                    {/* XP & Level Card */}
                                    <div className="bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 rounded-3xl p-5 sm:p-6 shadow-elevated relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-40 h-40 bg-brand-500/[0.1] rounded-full blur-[60px]" />
                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-white/50 text-xs font-semibold">লেভেল প্রগ্রেস</span>
                                                <span className="glass-dark rounded-lg px-2.5 py-1 text-brand-300 text-xs font-extrabold">LV {userData.level}</span>
                                            </div>
                                            <p className="text-white text-2xl font-extrabold mb-1">{userData.xp} <span className="text-sm text-white/40 font-medium">XP</span></p>
                                            <div className="h-2.5 bg-white/[0.08] rounded-full overflow-hidden mb-2">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${levelProgress}%` }}
                                                    transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                                    className="h-full bg-gradient-to-r from-brand-400 via-brand-500 to-amber-400 rounded-full"
                                                />
                                            </div>
                                            <p className="text-[10px] text-white/25">{userData.nextLevelXp - userData.xp} XP বাকি পরবর্তী লেভেলে</p>
                                        </div>
                                    </div>

                                    {/* Study Summary */}
                                    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100/80">
                                        <h3 className="text-navy-800 font-bold text-sm mb-4 flex items-center gap-2">
                                            <HiOutlineDocumentText className="w-4 h-4 text-blue-500" />
                                            স্টাডি সামারি
                                        </h3>
                                        <div className="space-y-3">
                                            {[
                                                { label: 'মোট স্টাডি সময়', value: `${userData.totalStudyHours} ঘণ্টা`, color: 'text-blue-600 bg-blue-50' },
                                                { label: 'গড় দৈনিক সময়', value: '৩ ঘণ্টা', color: 'text-violet-600 bg-violet-50' },
                                                { label: 'সর্বোচ্চ স্ট্রিক', value: '২৫ দিন', color: 'text-amber-600 bg-amber-50' },
                                                { label: 'গড় কুইজ স্কোর', value: '৮৫%', color: 'text-emerald-600 bg-emerald-50' },
                                            ].map((item) => (
                                                <div key={item.label} className="flex items-center justify-between">
                                                    <span className="text-xs text-slate-500">{item.label}</span>
                                                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${item.color}`}>{item.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* ── Settings Section ── */}
                        {activeSection === 'settings' && (
                            <motion.div
                                key="settings"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="max-w-2xl"
                            >
                                {/* Notifications */}
                                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-100/80 mb-5">
                                    <h3 className="text-navy-800 font-bold text-base mb-5 flex items-center gap-2">
                                        <HiOutlineBellAlert className="w-5 h-5 text-brand-500" />
                                        নোটিফিকেশন সেটিংস
                                    </h3>
                                    <div className="space-y-1">
                                        {[
                                            { key: 'classReminder', label: 'ক্লাসের রিমাইন্ডার', desc: 'ক্লাস শুরুর ১৫ মিনিট আগে নোটিফিকেশন', icon: '⏰' },
                                            { key: 'modelTest', label: 'মডেল টেস্ট আপডেট', desc: 'নতুন মডেল টেস্ট যোগ হলে জানাবে', icon: '📝' },
                                            { key: 'newContent', label: 'নতুন কন্টেন্ট', desc: 'নতুন ক্লাস বা ব্লগ পোস্ট আপলোড হলে', icon: '🆕' },
                                            { key: 'newsletter', label: 'নিউজলেটার', desc: 'সাপ্তাহিক স্টাডি টিপস ও আপডেট', icon: '📧' },
                                        ].map((item) => (
                                            <div key={item.key} className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-slate-50 transition-colors -mx-3">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg">{item.icon}</span>
                                                    <div>
                                                        <p className="text-navy-800 text-sm font-bold">{item.label}</p>
                                                        <p className="text-slate-400 text-[11px]">{item.desc}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => setNotifSettings((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                                                    className={`relative w-12 h-7 rounded-full transition-all duration-300 cursor-pointer shrink-0 ${notifSettings[item.key] ? 'bg-gradient-to-r from-brand-400 to-brand-600 shadow-sm' : 'bg-slate-200'
                                                        }`}
                                                >
                                                    <motion.div
                                                        animate={{ x: notifSettings[item.key] ? 22 : 3 }}
                                                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                                                        className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md"
                                                    />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Security */}
                                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-card border border-slate-100/80 mb-5">
                                    <h3 className="text-navy-800 font-bold text-base mb-5 flex items-center gap-2">
                                        <HiOutlineShieldCheck className="w-5 h-5 text-emerald-500" />
                                        নিরাপত্তা
                                    </h3>
                                    <div className="space-y-3">
                                        <button className="w-full flex items-center justify-between py-3.5 px-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all text-left cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg">🔑</span>
                                                <div>
                                                    <p className="text-navy-800 text-sm font-bold group-hover:text-brand-600 transition-colors">পাসওয়ার্ড পরিবর্তন</p>
                                                    <p className="text-slate-400 text-[11px]">সর্বশেষ পরিবর্তন: ৩০ দিন আগে</p>
                                                </div>
                                            </div>
                                            <span className="text-slate-300 group-hover:text-brand-500 transition-colors font-bold">→</span>
                                        </button>
                                        <button className="w-full flex items-center justify-between py-3.5 px-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all text-left cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg">🛡️</span>
                                                <div>
                                                    <p className="text-navy-800 text-sm font-bold group-hover:text-brand-600 transition-colors">দুই-স্তর যাচাইকরণ (2FA)</p>
                                                    <p className="text-emerald-500 text-[11px] font-bold">✓ সক্রিয়</p>
                                                </div>
                                            </div>
                                            <span className="text-slate-300 group-hover:text-brand-500 transition-colors font-bold">→</span>
                                        </button>
                                        <button className="w-full flex items-center justify-between py-3.5 px-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all text-left cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg">📱</span>
                                                <div>
                                                    <p className="text-navy-800 text-sm font-bold group-hover:text-brand-600 transition-colors">লগইন ডিভাইসসমূহ</p>
                                                    <p className="text-slate-400 text-[11px]">২টি ডিভাইসে লগইন আছে</p>
                                                </div>
                                            </div>
                                            <span className="text-slate-300 group-hover:text-brand-500 transition-colors font-bold">→</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Danger Zone */}
                                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-card border-2 border-red-100">
                                    <h3 className="text-red-600 font-bold text-base mb-3 flex items-center gap-2">
                                        ⚠️ বিপদ জোন
                                    </h3>
                                    <p className="text-slate-400 text-xs mb-5 leading-relaxed">
                                        একাউন্ট ডিলিট করলে তোমার সকল ডেটা, কোর্স অগ্রগতি, এবং ব্যাজ মুছে যাবে। এটি পূর্বাবস্থায় ফেরানো যাবে না।
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button className="flex items-center justify-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-rose-600 px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02]">
                                            <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
                                            লগআউট
                                        </button>
                                        <button className="flex items-center justify-center gap-2 text-xs font-bold text-red-600 hover:bg-red-50 px-6 py-3 rounded-xl border-2 border-red-200 transition-all cursor-pointer">
                                            একাউন্ট ডিলিট
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </>
    );
}
