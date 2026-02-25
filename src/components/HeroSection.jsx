import { motion } from 'framer-motion';
import { HiOutlinePlay, HiOutlineUsers, HiOutlineStar, HiOutlineTrophy } from 'react-icons/hi2';
import CTAButton from './CTAButton';

/* Floating card data for the visual panel */
const floatingCards = [
    {
        icon: '🎯',
        title: '৯৬% সাফল্য',
        subtitle: 'SSC 2025 ব্যাচ',
        gradient: 'from-emerald-500 to-green-600',
        delay: 0,
        position: 'top-8 -right-2 md:top-12 md:right-4',
    },
    {
        icon: '🔴',
        title: 'লাইভ ক্লাস চলছে',
        subtitle: 'পদার্থবিজ্ঞান — অধ্যায় ৩',
        gradient: 'from-red-500 to-rose-600',
        delay: 0.3,
        position: 'top-36 -left-4 md:top-44 md:-left-2',
    },
    {
        icon: '⭐',
        title: '4.9/5.0 রেটিং',
        subtitle: '১২,০০০+ রিভিউ',
        gradient: 'from-amber-500 to-orange-600',
        delay: 0.6,
        position: 'bottom-20 -right-2 md:bottom-24 md:right-2',
    },
];

/* Student avatar colors */
const avatarGradients = [
    'from-brand-400 to-rose-500',
    'from-accent-400 to-indigo-500',
    'from-emerald-400 to-teal-500',
    'from-violet-400 to-purple-500',
    'from-pink-400 to-red-500',
];

const ease = [0.16, 1, 0.3, 1];

export default function HeroSection({
    headline = 'বাংলাদেশের সবচেয়ে জনপ্রিয়',
    highlight = 'অনলাইন শিক্ষা প্ল্যাটফর্ম',
    subtitle = 'ইন্টারেক্টিভ লাইভ ক্লাস, মডেল টেস্ট এবং দক্ষ শিক্ষকদের সাথে পড়াশোনা করুন। ৬ষ্ঠ থেকে ১০ম শ্রেণির একাডেমিক কোর্স।',
    primaryCTA = { label: '🚀 SSC 2026 ফ্রি কোর্স', to: '/ssc-2026-free' },
    secondaryCTA = { label: 'কোর্স দেখুন', to: '/courses' },
    badge = 'SSC 2026 রেজিস্ট্রেশন চলছে',
}) {
    return (
        <section className="relative bg-gradient-hero overflow-hidden noise-overlay min-h-[90vh] md:min-h-[95vh] flex items-center">
            {/* ====== Decorative Background ====== */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Radial glow orbs — bigger, more colorful */}
                <div className="absolute -top-40 right-[5%] w-[600px] h-[600px] bg-brand-500/[0.08] rounded-full blur-[150px]" />
                <div className="absolute bottom-[-25%] left-[-15%] w-[700px] h-[700px] bg-accent-500/[0.07] rounded-full blur-[160px]" />
                <div className="absolute top-[30%] right-[30%] w-[500px] h-[500px] bg-violet-500/[0.04] rounded-full blur-[120px]" />

                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
                        backgroundSize: '60px 60px',
                    }}
                />

                {/* Floating geometric shapes — more variety */}
                <motion.div
                    animate={{ y: [-20, 20, -20], rotate: [0, 8, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[12%] right-[10%] w-28 h-28 border border-white/[0.05] rounded-2xl"
                />
                <motion.div
                    animate={{ y: [15, -25, 15], rotate: [0, -6, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-[20%] left-[5%] w-20 h-20 border border-brand-500/[0.1] rounded-full"
                />
                <motion.div
                    animate={{ y: [-12, 18, -12], x: [-5, 5, -5] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[45%] right-[3%] w-12 h-12 bg-brand-500/[0.05] rounded-xl rotate-45"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.04, 0.1, 0.04] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[18%] left-[25%] w-3 h-3 bg-brand-400 rounded-full"
                />
                <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.03, 0.08, 0.03] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    className="absolute bottom-[35%] right-[20%] w-2 h-2 bg-accent-400 rounded-full"
                />
                <motion.div
                    animate={{ y: [8, -14, 8], rotate: [0, 15, 0] }}
                    transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[65%] left-[12%] w-8 h-8 bg-emerald-500/[0.06] rounded-lg"
                />
            </div>

            {/* ====== Main Content — Split Layout ====== */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 lg:py-28 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* ====== LEFT — Text Content ====== */}
                    <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
                        {/* Badge */}
                        {badge && (
                            <motion.div
                                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.6, ease }}
                                className="inline-flex items-center gap-2.5 glass-dark rounded-full px-5 py-2.5 mb-8"
                            >
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-400" />
                                </span>
                                <span className="text-brand-300 text-sm font-semibold tracking-wide">
                                    {badge}
                                </span>
                                <span className="text-lg">🔥</span>
                            </motion.div>
                        )}

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease }}
                            className="text-[1.8rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-extrabold text-white leading-[1.12] mb-5 tracking-tight"
                        >
                            {headline}
                            <br />
                            <span className="text-gradient-brand">{highlight}</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease }}
                            className="text-white/45 text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                        >
                            {subtitle}
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease }}
                            className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mb-10"
                        >
                            <CTAButton to={primaryCTA.to} size="lg" pulse>
                                {primaryCTA.label}
                            </CTAButton>
                            <CTAButton to={secondaryCTA.to} variant="outline" size="lg">
                                {secondaryCTA.label} →
                            </CTAButton>
                        </motion.div>

                        {/* Trust Stats Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5, ease }}
                            className="flex flex-wrap items-center justify-center lg:justify-start gap-6"
                        >
                            {[
                                { icon: HiOutlineUsers, value: '৫২,০০০+', label: 'শিক্ষার্থী', color: 'text-emerald-400' },
                                { icon: HiOutlineStar, value: '৪.৯', label: 'রেটিং', color: 'text-amber-400' },
                                { icon: HiOutlineTrophy, value: '৯৬%', label: 'সাফল্য', color: 'text-brand-400' },
                            ].map((stat) => (
                                <div key={stat.label} className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center">
                                        <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <span className={`text-sm font-bold ${stat.color}`}>{stat.value}</span>
                                        <p className="text-white/30 text-[11px] font-medium leading-tight">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* ====== RIGHT — Visual Panel ====== */}
                    <div className="relative block lg:block">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 0 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.3, ease }}
                            className="relative w-full aspect-square max-w-[320px] sm:max-w-[420px] lg:max-w-[520px] mx-auto mt-12 lg:mt-0"
                        >
                            {/* Central glowing orb */}
                            <div className="absolute inset-8 sm:inset-16 rounded-full bg-gradient-to-br from-brand-500/20 via-accent-500/10 to-violet-500/15 blur-[40px] sm:blur-[60px]" />

                            {/* Central visual — play button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                    className="w-20 h-20 sm:w-28 sm:w-32 h-20 sm:h-28 sm:h-32 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-2xl shadow-brand-500/30 cursor-pointer group"
                                >
                                    <HiOutlinePlay className="w-8 h-8 sm:w-10 sm:w-12 h-8 sm:h-10 sm:h-12 text-white ml-1 group-hover:scale-110 transition-transform" />
                                </motion.div>
                                {/* Ring animations */}
                                <motion.div
                                    animate={{ scale: [1, 1.6], opacity: [0.3, 0] }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
                                    className="w-20 h-20 sm:w-32 h-20 sm:h-32 rounded-full border-2 border-brand-400/40 absolute"
                                />
                            </div>

                            {/* Floating Info Cards */}
                            {floatingCards.map((card, i) => (
                                <motion.div
                                    key={card.title}
                                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.6 + card.delay, ease }}
                                    className={`absolute ${card.position} z-10`}
                                >
                                    <motion.div
                                        animate={{ y: i % 2 === 0 ? [-6, 6, -6] : [6, -6, 6] }}
                                        transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
                                        className="glass-hero-card rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 min-w-[140px] sm:min-w-[180px]"
                                    >
                                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shrink-0 shadow-lg`}>
                                            <span className="text-sm sm:text-lg">{card.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-white text-[10px] sm:text-xs font-bold leading-tight">{card.title}</p>
                                            <p className="text-white/40 text-[8px] sm:text-[10px] font-medium">{card.subtitle}</p>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}

                            {/* Student avatars stack */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 1.2, ease }}
                                className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 md:bottom-8 md:left-8"
                            >
                                <motion.div
                                    animate={{ y: [4, -4, 4] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                    className="glass-hero-card rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3"
                                >
                                    <div className="flex -space-x-1.5 sm:-space-x-2">
                                        {avatarGradients.map((g, i) => (
                                            <div
                                                key={i}
                                                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br ${g} border-2 border-navy-950 flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-white shadow-sm`}
                                            >
                                                {['ত', 'জ', 'সু', 'ফ', 'নু'][i]}
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <p className="text-white text-[10px] sm:text-xs font-bold">৫২,০০০+</p>
                                        <p className="text-white/40 text-[8px] sm:text-[10px]">শিক্ষার্থী ভর্তি</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ====== Trust Strip — Brand Logos Marquee ====== */}
            <div className="absolute bottom-12 left-0 right-0 z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="max-w-7xl mx-auto px-4 sm:px-6"
                >
                    <div className="flex items-center justify-center gap-8 flex-wrap opacity-25">
                        {['📺 ইউটিউব ১০০K+', '👥 ফেসবুক ৫০K+', '📱 অ্যাপ ২০K+', '⭐ ৪.৯ রেটিং'].map((item) => (
                            <span key={item} className="text-white text-xs font-medium whitespace-nowrap">
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
                    <path d="M0 80V45C240 15 480 55 720 40C960 25 1200 50 1440 35V80H0Z" fill="#f9fafb" />
                    <path d="M0 80V50C240 20 480 60 720 45C960 30 1200 55 1440 40V80H0Z" fill="#f9fafb" fillOpacity="0.5" />
                </svg>
            </div>
        </section>
    );
}
