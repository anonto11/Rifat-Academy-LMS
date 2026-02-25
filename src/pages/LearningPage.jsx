import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    HiOutlinePlayCircle,
    HiOutlineCheckCircle,
    HiOutlineLockClosed,
    HiOutlineClipboardDocumentCheck,
    HiOutlineDocumentText,
    HiOutlineChatBubbleLeftRight,
    HiOutlineChevronDown,
    HiOutlineChevronRight,
    HiOutlineBookOpen,
    HiOutlineClock,
    HiOutlineArrowDownTray,
    HiOutlineHeart,
    HiOutlineShare,
    HiOutlineArrowLeft,
    HiOutlineArrowRight,
    HiOutlineBars3,
    HiOutlineXMark,
    HiOutlineAcademicCap,
    HiOutlineSignal,
    HiOutlineStar,
    HiOutlineCheck,
    HiOutlineChevronUp,
    HiOutlineForward,
} from 'react-icons/hi2';
import { Link } from 'react-router-dom';

/* ============================================================
   Mock Lesson Data — structured as modules > lessons
   ============================================================ */
const courseModules = [
    {
        id: 1,
        title: 'মডিউল ১: গতি ও বল',
        lessons: [
            { id: 'l1', title: 'গতি কাকে বলে — মৌলিক ধারণা', duration: '৩২:১৫', type: 'video', completed: true },
            { id: 'l2', title: 'সরণ, দ্রুতি ও বেগ', duration: '২৮:৪০', type: 'video', completed: true },
            { id: 'l3', title: 'ত্বরণ ও মন্দন', duration: '৩৫:১০', type: 'video', completed: true },
            { id: 'l4', title: 'গতির সমীকরণ — সমস্যা সমাধান', duration: '৪২:০০', type: 'video', completed: false, active: true },
            { id: 'l5', title: 'নিউটনের গতিসূত্র', duration: '৩৮:২০', type: 'video', completed: false },
            { id: 'l6', title: 'মডিউল পরীক্ষা — গতি ও বল', duration: '৪৫ মিনিট', type: 'exam', completed: false },
        ],
    },
    {
        id: 2,
        title: 'মডিউল ২: কাজ, ক্ষমতা ও শক্তি',
        lessons: [
            { id: 'l7', title: 'কাজের সংজ্ঞা ও একক', duration: '৩০:০০', type: 'video', completed: false },
            { id: 'l8', title: 'শক্তির রূপান্তর', duration: '৩৪:২০', type: 'video', completed: false },
            { id: 'l9', title: 'ক্ষমতা — ব্যবহারিক সমস্যা', duration: '২৯:১৫', type: 'video', completed: false },
            { id: 'l10', title: 'লেকচার শিট ডাউনলোড', duration: '—', type: 'notes', completed: false },
        ],
    },
    {
        id: 3,
        title: 'মডিউল ৩: তরঙ্গ ও শব্দ',
        locked: true,
        lessons: [
            { id: 'l11', title: 'তরঙ্গের বৈশিষ্ট্য', duration: '৩৬:১০', type: 'video', completed: false },
            { id: 'l12', title: 'শব্দ তরঙ্গ ও প্রতিধ্বনি', duration: '৩২:৪৫', type: 'video', completed: false },
            { id: 'l13', title: 'মডিউল পরীক্ষা — তরঙ্গ ও শব্দ', duration: '৪৫ মিনিট', type: 'exam', completed: false },
        ],
    },
];

const discussionMock = [
    { id: 1, name: 'Walid Islam Anonto', avatar: 'আ', question: 'স্যার, গতির সমীকরণে u এবং v এর মধ্যে পার্থক্য কী?', time: '১৫ মিনিট আগে', replies: 3 },
    { id: 2, name: 'ফাতিমা আক্তার', avatar: 'ফা', question: 'ত্বরণ ঋণাত্মক হলে কি মন্দন হবে সবসময়?', time: '১ ঘণ্টা আগে', replies: 5 },
    { id: 3, name: 'রাকিব হাসান', avatar: 'রা', question: 'স্যার, 3 নম্বর অংকটা আবার একটু explain করবেন? বুঝতে পারিনি।', time: '২ ঘণ্টা আগে', replies: 2 },
];

/* ============================================================
   LearningPage — Immersive dark learning experience
   ============================================================ */
export default function LearningPage() {
    const [activeTab, setActiveTab] = useState('content');
    const [expandedModules, setExpandedModules] = useState([1, 2]);
    const [isLiked, setIsLiked] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showUpNext, setShowUpNext] = useState(false);
    const [completedLessons, setCompletedLessons] = useState(['l1', 'l2', 'l3']);
    const [videoProgress, setVideoProgress] = useState(34);
    const videoRef = useRef(null);

    // Toggle module expand/collapse
    const toggleModule = (id) => {
        setExpandedModules((prev) =>
            prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
        );
    };

    // Toggle lesson completion
    const toggleLessonComplete = (lessonId, e) => {
        e.stopPropagation();
        setCompletedLessons((prev) =>
            prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
        );
    };

    // Lesson type icon
    const getLessonIcon = (lesson) => {
        const isCompleted = completedLessons.includes(lesson.id);
        if (isCompleted) return <HiOutlineCheckCircle className="w-5 h-5 text-emerald-400" />;
        if (lesson.type === 'exam') return <HiOutlineClipboardDocumentCheck className="w-5 h-5 text-brand-500" />;
        if (lesson.type === 'notes') return <HiOutlineDocumentText className="w-5 h-5 text-violet-400" />;
        if (lesson.active) return <HiOutlinePlayCircle className="w-5 h-5 text-brand-400 animate-pulse" />;
        return <HiOutlinePlayCircle className="w-5 h-5 text-white/25" />;
    };

    // Total progress
    const allLessons = courseModules.flatMap((m) => m.lessons);
    const completedCount = allLessons.filter((l) => completedLessons.includes(l.id)).length;
    const progressPercent = Math.round((completedCount / allLessons.length) * 100);

    // Next lesson
    const currentLessonIndex = allLessons.findIndex((l) => l.active);
    const nextLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null;

    // Simulate video progress
    useEffect(() => {
        const interval = setInterval(() => {
            setVideoProgress((prev) => {
                if (prev >= 100) {
                    setShowUpNext(true);
                    clearInterval(interval);
                    return 100;
                }
                return prev + 0.05;
            });
        }, 100);
        return () => clearInterval(interval);
    }, []);

    const tabs = [
        { id: 'content', label: 'কন্টেন্ট', icon: HiOutlineBookOpen },
        { id: 'discussion', label: 'আলোচনা', icon: HiOutlineChatBubbleLeftRight, badge: 3 },
        { id: 'notes', label: 'নোটস', icon: HiOutlineDocumentText },
    ];

    return (
        <div className="min-h-screen bg-navy-950 flex flex-col">
            {/* ====== Sticky Top Navigation Bar ====== */}
            <motion.header
                initial={{ y: -60 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur-xl border-b border-white/[0.06]"
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between h-12 sm:h-14 px-3 sm:px-6">
                    {/* Left: Back + Course Title */}
                    <div className="flex items-center gap-3 min-w-0">
                        <Link
                            to="/ssc-2026-free"
                            className="flex items-center gap-1.5 text-white/40 hover:text-brand-400 transition-colors shrink-0 text-sm"
                        >
                            <HiOutlineArrowLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">ফিরে যাও</span>
                        </Link>
                        <div className="w-px h-5 bg-white/[0.08] hidden sm:block" />
                        <div className="min-w-0">
                            <p className="text-white/70 text-xs sm:text-sm font-bold truncate max-w-[140px] sm:max-w-none">
                                পদার্থবিজ্ঞান — SSC 2026 ফ্রি কোর্স
                            </p>
                        </div>
                    </div>

                    {/* Right: Progress + Sidebar Toggle (mobile) */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Mobile compact progress */}
                        <div className="flex sm:hidden items-center gap-1.5">
                            <div className="w-8 h-8 relative">
                                <svg className="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                                    <circle cx="16" cy="16" r="13" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                                    <circle cx="16" cy="16" r="13" fill="none" stroke="url(#progressGrad)" strokeWidth="3" strokeLinecap="round"
                                        strokeDasharray={`${progressPercent * 0.8168} 81.68`} />
                                    <defs>
                                        <linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="1">
                                            <stop offset="0%" stopColor="#f97316" />
                                            <stop offset="100%" stopColor="#34d399" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white/50">{progressPercent}%</span>
                            </div>
                        </div>

                        {/* Desktop progress bar */}
                        <div className="hidden sm:flex items-center gap-2.5">
                            <div className="w-24 h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progressPercent}%` }}
                                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                    className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full"
                                />
                            </div>
                            <span className="text-white/40 text-xs font-semibold">{progressPercent}%</span>
                        </div>

                        {/* Mobile sidebar toggle */}
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="lg:hidden flex items-center gap-1.5 text-white/50 hover:text-white/80 transition-colors cursor-pointer p-1.5 sm:p-2 rounded-lg hover:bg-white/[0.05]"
                        >
                            <HiOutlineBars3 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Video progress line */}
                <div className="w-full h-[2px] bg-transparent absolute bottom-0 left-0 right-0">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${videoProgress}%` }}
                        className="h-full bg-gradient-to-r from-brand-500 via-brand-400 to-emerald-400"
                        style={{ transition: 'width 0.1s linear' }}
                    />
                </div>
            </motion.header>

            {/* ====== Main Content ====== */}
            <div className="flex-1 flex flex-col lg:flex-row">
                {/* ====== Video + Content Area ====== */}
                <div className="flex-1 min-w-0">
                    {/* ====== Video Player Area ====== */}
                    <section className="relative bg-black" ref={videoRef}>
                        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                            {/* Video Player */}
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1&color=white"
                                title="ডেমো ক্লাস — গতির সমীকরণ"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />

                            {/* Subtle gradient edges */}
                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-navy-950/30 via-transparent to-black/10" />
                            <div className="absolute bottom-0 left-0 right-0 h-1 pointer-events-none bg-gradient-to-r from-brand-500/0 via-brand-500/20 to-brand-500/0" />

                            {/* Up Next Overlay */}
                            <AnimatePresence>
                                {showUpNext && nextLesson && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-navy-950/90 backdrop-blur-md flex items-center justify-center z-20"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                            className="text-center max-w-xs sm:max-w-sm px-3 sm:px-4"
                                        >
                                            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">পরবর্তী ক্লাস</p>
                                            <h3 className="text-white text-lg sm:text-xl font-bold mb-2">{nextLesson.title}</h3>
                                            <p className="text-white/30 text-sm mb-6 flex items-center justify-center gap-1.5">
                                                <HiOutlineClock className="w-4 h-4" />
                                                {nextLesson.duration}
                                            </p>
                                            <div className="flex items-center justify-center gap-2 sm:gap-3">
                                                <button
                                                    onClick={() => setShowUpNext(false)}
                                                    className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white/50 hover:text-white/80 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.06] transition-all cursor-pointer"
                                                >
                                                    বাতিল
                                                </button>
                                                <button
                                                    onClick={() => setShowUpNext(false)}
                                                    className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-500 to-brand-600 shadow-cta hover:shadow-cta-hover transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2"
                                                >
                                                    <HiOutlineForward className="w-4 h-4" />
                                                    প্লে করো
                                                </button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </section>

                    {/* ====== Below Video Content ====== */}
                    <div className="px-3 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8 max-w-4xl">
                        {/* Video Title & Meta */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Breadcrumb */}
                            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30 mb-3 font-medium">
                                <Link to="/courses" className="hover:text-brand-400 transition-colors">কোর্সসমূহ</Link>
                                <HiOutlineChevronRight className="w-3 h-3" />
                                <span className="text-white/50">SSC 2026 ফুল ফ্রি কোর্স</span>
                                <HiOutlineChevronRight className="w-3 h-3" />
                                <span className="text-brand-400">পদার্থবিজ্ঞান</span>
                            </div>
                            {/* Mobile compact breadcrumb */}
                            <div className="sm:hidden flex items-center gap-1.5 text-[10px] text-white/30 mb-2 font-medium">
                                <Link to="/courses" className="hover:text-brand-400 transition-colors">কোর্সসমূহ</Link>
                                <HiOutlineChevronRight className="w-2.5 h-2.5" />
                                <span className="text-brand-400 truncate">পদার্থবিজ্ঞান</span>
                            </div>

                            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight leading-snug">
                                গতির সমীকরণ — সমস্যা সমাধান
                            </h1>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/40 mb-5">
                                <span className="flex items-center gap-1.5">
                                    <HiOutlineClock className="w-4 h-4" />
                                    ৪২:০০ মিনিট
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <HiOutlineBookOpen className="w-4 h-4" />
                                    মডিউল ১, ক্লাস ৪
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <HiOutlineSignal className="w-4 h-4 text-emerald-400" />
                                    <span className="text-emerald-400 text-xs font-semibold">লাইভ রিপ্লে</span>
                                </span>
                            </div>

                            {/* Teacher Mini Card */}
                            <div className="flex items-center gap-3 bg-white/[0.04] rounded-2xl p-3 mb-5 border border-white/[0.06] hover:bg-white/[0.06] transition-colors">
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0">
                                    আ.স
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-white/80 text-sm font-bold">আবু সাঈদ স্যার</p>
                                    <p className="text-white/30 text-xs flex items-center gap-1.5">
                                        <HiOutlineAcademicCap className="w-3.5 h-3.5" />
                                        বুয়েট (BUET) • পদার্থবিজ্ঞান বিভাগ
                                    </p>
                                </div>
                                <div className="shrink-0 flex items-center gap-1 text-amber-400">
                                    <HiOutlineStar className="w-3.5 h-3.5 fill-current" />
                                    <span className="text-xs font-bold">4.9</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 pb-4 sm:pb-6 border-b border-white/[0.06]">
                                {/* Mark as Complete */}
                                <button
                                    onClick={() => toggleLessonComplete('l4', { stopPropagation: () => { } })}
                                    className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer ${completedLessons.includes('l4')
                                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                                        : 'bg-white/[0.06] text-white/50 border border-white/[0.06] hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/20'
                                        }`}
                                >
                                    <HiOutlineCheck className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${completedLessons.includes('l4') ? 'scale-110' : ''} transition-transform`} />
                                    <span className="hidden sm:inline">{completedLessons.includes('l4') ? 'সম্পন্ন ✓' : 'সম্পন্ন হিসেবে চিহ্নিত করো'}</span>
                                    <span className="sm:hidden">{completedLessons.includes('l4') ? '✓' : 'সম্পন্ন'}</span>
                                </button>

                                <button
                                    onClick={() => setIsLiked(!isLiked)}
                                    className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer ${isLiked
                                        ? 'bg-pink-500/15 text-pink-400 border border-pink-500/20 shadow-[0_0_12px_rgba(236,72,153,0.15)]'
                                        : 'bg-white/[0.06] text-white/50 border border-white/[0.06] hover:bg-white/[0.1] hover:text-white/70'
                                        }`}
                                >
                                    <HiOutlineHeart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isLiked ? 'fill-current scale-110' : ''} transition-transform`} />
                                    <span className="hidden sm:inline">{isLiked ? 'পছন্দ হয়েছে' : 'পছন্দ'}</span>
                                </button>

                                <button className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold bg-white/[0.06] text-white/50 border border-white/[0.06] hover:bg-white/[0.1] hover:text-white/70 transition-all cursor-pointer">
                                    <HiOutlineArrowDownTray className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span className="hidden sm:inline">নোটস</span>
                                </button>

                                <button className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-semibold bg-white/[0.06] text-white/50 border border-white/[0.06] hover:bg-white/[0.1] hover:text-white/70 transition-all cursor-pointer">
                                    <HiOutlineShare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span className="hidden sm:inline">শেয়ার</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* ====== Tabs ====== */}
                        <div className="mt-6">
                            <div className="flex items-center gap-0.5 sm:gap-1 bg-white/[0.04] rounded-xl sm:rounded-2xl p-0.5 sm:p-1 mb-4 sm:mb-6">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`relative flex items-center gap-1 sm:gap-2 flex-1 justify-center py-2 sm:py-2.5 px-2 sm:px-4 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${activeTab === tab.id
                                            ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-cta'
                                            : 'text-white/40 hover:text-white/60 hover:bg-white/[0.04]'
                                            }`}
                                    >
                                        <tab.icon className="w-4 h-4 shrink-0" />
                                        <span className="hidden sm:inline">{tab.label}</span>
                                        {tab.badge && (
                                            <span className={`absolute -top-1 -right-0.5 w-4.5 h-4.5 rounded-full text-[9px] font-bold flex items-center justify-center ${activeTab === tab.id
                                                ? 'bg-white text-brand-600'
                                                : 'bg-brand-500 text-white'
                                                }`}>
                                                {tab.badge}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content */}
                            <AnimatePresence mode="wait">
                                {activeTab === 'content' && (
                                    <motion.div
                                        key="content"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="glass-dark rounded-xl sm:rounded-2xl p-3.5 sm:p-6">
                                            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                                                <span className="w-1.5 h-5 rounded-full bg-brand-500" />
                                                ক্লাস সারসংক্ষেপ
                                            </h3>
                                            <p className="text-white/40 text-sm leading-[1.9]">
                                                এই ক্লাসে আমরা গতির সমীকরণ নিয়ে আলোচনা করবো। তিনটি মৌলিক সমীকরণ:
                                                <strong className="text-white/70"> v = u + at</strong>,
                                                <strong className="text-white/70"> s = ut + ½at²</strong>, এবং
                                                <strong className="text-white/70"> v² = u² + 2as</strong> ব্যবহার করে
                                                বিভিন্ন ধরনের গাণিতিক সমস্যা সমাধান করা হবে। বোর্ড পরীক্ষায় এই টপিক
                                                থেকে প্রায় প্রতি বছরই প্রশ্ন আসে।
                                            </p>

                                            {/* Key Topics */}
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {['সরল রৈখিক গতি', 'সমীকরণ প্রয়োগ', 'গানিতিক সমস্যা', 'বোর্ড প্রশ্ন'].map((tag) => (
                                                    <span key={tag} className="text-[10px] font-semibold text-brand-400/80 bg-brand-500/10 px-2.5 py-1 rounded-lg border border-brand-500/10">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Downloadable Resources */}
                                            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {[
                                                    { label: 'লেকচার শিট', desc: 'PDF — ১২ পৃষ্ঠা', icon: '📄', color: 'from-blue-500 to-indigo-600' },
                                                    { label: 'প্র্যাকটিস প্রবলেম', desc: 'ম্যাথ শিট — ২০টি সমস্যা', icon: '📝', color: 'from-brand-500 to-red-500' },
                                                ].map((res) => (
                                                    <div
                                                        key={res.label}
                                                        className="flex items-center gap-3 bg-white/[0.04] hover:bg-white/[0.07] rounded-xl p-3.5 border border-white/[0.06] transition-all duration-200 cursor-pointer group"
                                                    >
                                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${res.color} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                                                            <span className="text-lg">{res.icon}</span>
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="text-white/80 text-sm font-semibold">{res.label}</p>
                                                            <p className="text-white/30 text-[11px]">{res.desc}</p>
                                                        </div>
                                                        <HiOutlineArrowDownTray className="w-4 h-4 text-white/20 ml-auto group-hover:text-brand-400 transition-colors" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Key Concepts Section */}
                                        <div className="glass-dark rounded-xl sm:rounded-2xl p-3.5 sm:p-6 mt-3 sm:mt-4">
                                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                                <span className="w-1.5 h-5 rounded-full bg-accent-500" />
                                                মূল সূত্রসমূহ
                                            </h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                {[
                                                    { formula: 'v = u + at', label: 'প্রথম সমীকরণ', color: 'from-blue-500/20 to-indigo-500/20', border: 'border-blue-500/15' },
                                                    { formula: 's = ut + ½at²', label: 'দ্বিতীয় সমীকরণ', color: 'from-brand-500/20 to-orange-500/20', border: 'border-brand-500/15' },
                                                    { formula: 'v² = u² + 2as', label: 'তৃতীয় সমীকরণ', color: 'from-emerald-500/20 to-teal-500/20', border: 'border-emerald-500/15' },
                                                ].map((eq) => (
                                                    <div key={eq.formula} className={`bg-gradient-to-br ${eq.color} rounded-xl p-4 border ${eq.border} text-center`}>
                                                        <p className="text-white font-mono text-lg font-bold mb-1">{eq.formula}</p>
                                                        <p className="text-white/35 text-[11px] font-semibold">{eq.label}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'discussion' && (
                                    <motion.div
                                        key="discussion"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {/* Post Question */}
                                        <div className="glass-dark rounded-2xl p-5 mb-4">
                                            <div className="flex gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                                    তু
                                                </div>
                                                <div className="flex-1">
                                                    <textarea
                                                        placeholder="তোমার প্রশ্ন বা মন্তব্য লেখো..."
                                                        className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder:text-white/20 focus:outline-none focus:border-brand-500/40 focus:bg-white/[0.07] transition-all resize-none"
                                                        rows={3}
                                                    />
                                                    <div className="flex justify-end mt-3">
                                                        <button className="bg-gradient-to-r from-brand-500 to-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-cta hover:shadow-cta-hover transition-all cursor-pointer">
                                                            প্রশ্ন পোস্ট করো
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Discussions */}
                                        <div className="space-y-3">
                                            {discussionMock.map((disc, i) => (
                                                <motion.div
                                                    key={disc.id}
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.08 }}
                                                    className="glass-dark rounded-2xl p-4 hover:bg-white/[0.06] transition-all duration-200 group"
                                                >
                                                    <div className="flex items-center gap-2.5 mb-2.5">
                                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                                            {disc.avatar}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-white/80 text-sm font-bold">{disc.name}</p>
                                                            <p className="text-white/25 text-[10px]">{disc.time}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-white/50 text-sm leading-relaxed mb-3 pl-0 sm:pl-[46px]">
                                                        {disc.question}
                                                    </p>
                                                    <div className="pl-0 sm:pl-[46px] flex items-center gap-3">
                                                        <button className="text-brand-400 text-xs font-semibold hover:text-brand-300 transition-colors cursor-pointer">
                                                            {disc.replies}টি উত্তর দেখুন →
                                                        </button>
                                                        <button className="text-white/20 text-xs font-medium hover:text-white/40 transition-colors cursor-pointer">
                                                            উত্তর দাও
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'notes' && (
                                    <motion.div
                                        key="notes"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="glass-dark rounded-xl sm:rounded-2xl p-3.5 sm:p-6">
                                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                                <span className="w-1.5 h-5 rounded-full bg-violet-500" />
                                                আমার নোটস
                                            </h3>
                                            <textarea
                                                placeholder="এখানে নোট লেখো... ক্লাস চলাকালীন গুরুত্বপূর্ণ পয়েন্ট নোট করো।"
                                                className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-white/70 text-sm placeholder:text-white/20 focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.07] transition-all resize-none min-h-[200px]"
                                                defaultValue={`📌 গতির সমীকরণ তিনটি:\n1. v = u + at\n2. s = ut + ½at²\n3. v² = u² + 2as\n\n💡 মনে রাখার কৌশল: vutas — ভুটাস\n\n⚡ গুরুত্বপূর্ণ:\n- u = আদি বেগ, v = শেষ বেগ\n- a = ত্বরণ, t = সময়, s = সরণ\n- ঋণাত্মক ত্বরণ = মন্দন`}
                                            />
                                            <div className="flex items-center justify-between mt-3">
                                                <p className="text-white/20 text-[11px]">স্বয়ংক্রিয়ভাবে সংরক্ষিত</p>
                                                <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5">
                                                    <HiOutlineCheck className="w-3.5 h-3.5" />
                                                    সেভ করো
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="max-w-4xl">
                            <div className="flex items-center justify-between py-4 sm:py-6 border-t border-white/[0.06]">
                                <button className="flex items-center gap-1.5 sm:gap-2 text-white/40 hover:text-white/70 text-xs sm:text-sm font-semibold transition-colors cursor-pointer group">
                                    <HiOutlineArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:-translate-x-0.5 transition-transform" />
                                    <span className="hidden sm:inline">পূর্ববর্তী ক্লাস</span>
                                    <span className="sm:hidden">পূর্ববর্তী</span>
                                </button>
                                <button className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-cta hover:shadow-cta-hover transition-all cursor-pointer group">
                                    <span className="hidden sm:inline">পরবর্তী ক্লাস</span>
                                    <span className="sm:hidden">পরবর্তী</span>
                                    <HiOutlineArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ====== Mobile Sidebar Overlay ====== */}
                    <AnimatePresence>
                        {sidebarOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                                    onClick={() => setSidebarOpen(false)}
                                />
                                <motion.div
                                    initial={{ x: '100%' }}
                                    animate={{ x: 0 }}
                                    exit={{ x: '100%' }}
                                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                    className="fixed top-0 right-0 bottom-0 w-[88vw] max-w-sm bg-navy-950 border-l border-white/[0.06] z-50 lg:hidden overflow-y-auto"
                                >
                                    <div className="p-4">
                                        <div className="flex items-center justify-between mb-5">
                                            <h3 className="text-white font-bold text-sm">কোর্স কন্টেন্ট</h3>
                                            <button
                                                onClick={() => setSidebarOpen(false)}
                                                className="text-white/40 hover:text-white/70 transition-colors cursor-pointer p-1"
                                            >
                                                <HiOutlineXMark className="w-5 h-5" />
                                            </button>
                                        </div>
                                        {renderSidebar()}
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>

                {/* ====== Desktop Sidebar — Course Content ====== */}
                <div className="hidden lg:block w-[340px] xl:w-[380px] shrink-0 border-l border-white/[0.06] overflow-y-auto max-h-[calc(100vh-56px)] sticky top-14">
                    <div className="p-5">
                        {renderSidebar()}
                    </div>
                </div>
            </div>
        </div>
    );

    /* ============================================================
       Sidebar Content — shared between mobile drawer & desktop
       ============================================================ */
    function renderSidebar() {
        return (
            <>
                {/* Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-5"
                >
                    <div className="flex items-center justify-between mb-2.5">
                        <h3 className="text-white font-bold text-sm">কোর্স অগ্রগতি</h3>
                        <span className="text-brand-400 font-extrabold text-sm">{progressPercent}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-gradient-to-r from-brand-500 via-brand-400 to-emerald-400 rounded-full"
                        />
                    </div>
                    <p className="text-white/25 text-[11px] mt-1.5 font-medium">
                        {completedCount}/{allLessons.length} ক্লাস সম্পন্ন
                    </p>
                </motion.div>

                {/* Module List */}
                <div className="space-y-2">
                    {courseModules.map((module, mIndex) => {
                        const isExpanded = expandedModules.includes(module.id);
                        const moduleLessonsCompleted = module.lessons.filter((l) => completedLessons.includes(l.id)).length;
                        const moduleAll = module.lessons.length;
                        const moduleComplete = moduleLessonsCompleted === moduleAll && !module.locked;
                        const modulePercent = module.locked ? 0 : Math.round((moduleLessonsCompleted / moduleAll) * 100);

                        return (
                            <motion.div
                                key={module.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + mIndex * 0.08 }}
                                className={`rounded-2xl overflow-hidden border transition-all duration-300 ${isExpanded
                                    ? 'border-white/[0.1] bg-white/[0.03]'
                                    : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.03]'
                                    }`}
                            >
                                {/* Module Header */}
                                <button
                                    onClick={() => !module.locked && toggleModule(module.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer ${module.locked ? 'opacity-45 cursor-not-allowed' : ''
                                        }`}
                                >
                                    <motion.div
                                        animate={{ rotate: isExpanded ? 90 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="shrink-0"
                                    >
                                        {module.locked ? (
                                            <HiOutlineLockClosed className="w-4 h-4 text-white/20" />
                                        ) : (
                                            <HiOutlineChevronRight className="w-4 h-4 text-white/30" />
                                        )}
                                    </motion.div>
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-white/80 text-xs font-bold truncate">{module.title}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="flex-1 h-1 bg-white/[0.06] rounded-full overflow-hidden max-w-[80px]">
                                                <div
                                                    className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full transition-all duration-500"
                                                    style={{ width: `${modulePercent}%` }}
                                                />
                                            </div>
                                            <p className="text-white/25 text-[10px] shrink-0">
                                                {module.locked
                                                    ? 'লক আছে'
                                                    : `${moduleLessonsCompleted}/${moduleAll}`}
                                            </p>
                                        </div>
                                    </div>
                                    {moduleComplete && (
                                        <span className="text-emerald-400 text-[9px] font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full shrink-0">
                                            ✓ সম্পন্ন
                                        </span>
                                    )}
                                </button>

                                {/* Lessons */}
                                <AnimatePresence>
                                    {isExpanded && !module.locked && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-3 pb-3 space-y-0.5">
                                                {module.lessons.map((lesson) => {
                                                    const isLessonCompleted = completedLessons.includes(lesson.id);
                                                    return (
                                                        <button
                                                            key={lesson.id}
                                                            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer group ${lesson.active
                                                                ? 'bg-brand-500/15 border border-brand-500/20'
                                                                : 'hover:bg-white/[0.04] border border-transparent'
                                                                }`}
                                                        >
                                                            {getLessonIcon(lesson)}
                                                            <div className="min-w-0 flex-1">
                                                                <p
                                                                    className={`text-xs font-semibold truncate ${lesson.active
                                                                        ? 'text-brand-400'
                                                                        : isLessonCompleted
                                                                            ? 'text-white/35 line-through'
                                                                            : 'text-white/60'
                                                                        }`}
                                                                >
                                                                    {lesson.title}
                                                                </p>
                                                            </div>
                                                            <span className="text-[10px] text-white/25 shrink-0 font-medium">
                                                                {lesson.duration}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Course Stats */}
                <div className="mt-5 glass-dark rounded-2xl p-4">
                    <h4 className="text-white/60 text-xs font-bold mb-3 uppercase tracking-wider">কোর্স তথ্য</h4>
                    <div className="space-y-2.5">
                        {[
                            { label: 'মোট ক্লাস', value: `${allLessons.length}টি`, icon: '📹' },
                            { label: 'মোট সময়', value: '৫ ঘণ্টা ২০ মিনিট', icon: '⏱️' },
                            { label: 'শিক্ষক', value: 'আবু সাঈদ স্যার', icon: '👨‍🏫' },
                            { label: 'মডিউল', value: `${courseModules.length}টি`, icon: '📚' },
                        ].map((stat) => (
                            <div key={stat.label} className="flex items-center justify-between">
                                <span className="text-white/30 text-xs flex items-center gap-2">
                                    <span className="text-sm">{stat.icon}</span>
                                    {stat.label}
                                </span>
                                <span className="text-white/60 text-xs font-semibold">{stat.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Help CTA */}
                <div className="mt-4 bg-gradient-to-br from-brand-500/10 to-brand-600/5 rounded-2xl p-4 border border-brand-500/10">
                    <p className="text-white/60 text-xs font-bold mb-1">সাহায্য দরকার?</p>
                    <p className="text-white/30 text-[11px] mb-3">ক্লাস সম্পর্কে প্রশ্ন থাকলে আমাদের জানাও</p>
                    <button className="w-full bg-gradient-to-r from-brand-500 to-brand-600 text-white text-xs font-bold py-2.5 rounded-xl shadow-cta hover:shadow-cta-hover transition-all cursor-pointer">
                        💬 সাপোর্ট চ্যাট
                    </button>
                </div>
            </>
        );
    }
}
