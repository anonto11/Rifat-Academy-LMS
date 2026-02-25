import { motion } from 'framer-motion';
import {
    HiOutlineBookOpen,
    HiOutlineClipboardDocumentCheck,
    HiOutlinePlayCircle,
    HiOutlineTrophy,
    HiOutlineCalendarDays,
    HiOutlineBell,
} from 'react-icons/hi2';

const enrolledCourses = [
    {
        id: 1,
        title: 'SSC 2026 ফুল ফ্রি কোর্স',
        progress: 35,
        totalClasses: 300,
        completedClasses: 105,
        nextClass: 'পদার্থবিজ্ঞান — গতি ও বল (চ্যাপ্টার ৩)',
        nextTime: 'আজ রাত ৮:০০',
        gradient: 'from-brand-500 to-red-500',
    },
    {
        id: 2,
        title: 'ক্লাস ১০ বার্ষিক প্রোগ্রাম',
        progress: 22,
        totalClasses: 600,
        completedClasses: 132,
        nextClass: 'ইংরেজি — Grammar: Voice Change',
        nextTime: 'আগামীকাল রাত ৯:০০',
        gradient: 'from-accent-500 to-indigo-500',
    },
];

const recentActivities = [
    { icon: HiOutlinePlayCircle, text: 'পদার্থবিজ্ঞান ক্লাস ২৮ সম্পন্ন', time: '২ ঘণ্টা আগে', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: HiOutlineClipboardDocumentCheck, text: 'সাপ্তাহিক পরীক্ষা — গণিত: ৮৫%', time: '৫ ঘণ্টা আগে', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: HiOutlineTrophy, text: 'লিডারবোর্ডে ১২তম স্থান অর্জন!', time: 'গতকাল', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: HiOutlineBookOpen, text: 'রসায়ন লেকচার শিট ডাউনলোড', time: 'গতকাল', color: 'text-purple-500', bg: 'bg-purple-50' },
];

const upcomingSchedule = [
    { day: 'আজ', subject: 'পদার্থবিজ্ঞান', time: 'রাত ৮:০০', teacher: 'আবু সাঈদ স্যার', gradient: 'from-blue-500 to-indigo-500' },
    { day: 'আজ', subject: 'গণিত', time: 'রাত ৯:৩০', teacher: 'তানভীর আহমেদ স্যার', gradient: 'from-emerald-500 to-green-500' },
    { day: 'আগামীকাল', subject: 'ইংরেজি', time: 'রাত ৮:০০', teacher: 'ফারহানা আক্তার ম্যাম', gradient: 'from-pink-500 to-rose-500' },
    { day: 'আগামীকাল', subject: 'রসায়ন', time: 'রাত ৯:৩০', teacher: 'নুসরাত জাহান ম্যাম', gradient: 'from-violet-500 to-purple-500' },
];

export default function DashboardPage() {
    return (
        <>
            {/* ====== Dashboard Header ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 right-[15%] w-80 h-80 bg-accent-500/[0.06] rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-4"
                    >
                        {/* Avatar */}
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                            <span className="text-white text-2xl font-bold">শি</span>
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                                স্বাগতম, শিক্ষার্থী! 👋
                            </h1>
                            <p className="text-white/40 text-sm mt-0.5 font-medium">
                                তোমার একাডেমিক ড্যাশবোর্ড — পড়াশোনার অগ্রগতি ট্র্যাক করো
                            </p>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 40" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 40V20C480 0 960 35 1440 15V40H0Z" fill="#f9fafb" />
                    </svg>
                </div>
            </section>

            {/* ====== Dashboard Content ====== */}
            <section className="py-8 md:py-12 bg-gradient-section min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
                        {/* ====== Main Column ====== */}
                        <div className="lg:col-span-2 space-y-5">
                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[
                                    { label: 'সম্পন্ন ক্লাস', value: '২৩৭', icon: '📚', gradient: 'from-blue-50 to-indigo-50', border: 'border-blue-100/80' },
                                    { label: 'পরীক্ষা দেওয়া', value: '৪৫', icon: '📝', gradient: 'from-brand-50 to-orange-50', border: 'border-brand-100/80' },
                                    { label: 'গড় স্কোর', value: '৮২%', icon: '📊', gradient: 'from-green-50 to-emerald-50', border: 'border-green-100/80' },
                                    { label: 'র‍্যাংকিং', value: '#১২', icon: '🏆', gradient: 'from-amber-50 to-yellow-50', border: 'border-amber-100/80' },
                                ].map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.1 + i * 0.06 }}
                                        className={`bg-gradient-to-br ${stat.gradient} rounded-2xl p-4 text-center border ${stat.border} hover:shadow-sm transition-shadow duration-300`}
                                    >
                                        <span className="text-2xl">{stat.icon}</span>
                                        <p className="text-xl font-extrabold text-navy-800 mt-2 tracking-tight">{stat.value}</p>
                                        <p className="text-[11px] text-slate-400 font-medium mt-0.5">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Enrolled Courses */}
                            <div>
                                <h2 className="text-base font-bold text-navy-800 mb-4 flex items-center gap-2.5">
                                    <span className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center">
                                        <HiOutlineBookOpen className="w-4 h-4 text-brand-500" />
                                    </span>
                                    আমার কোর্সসমূহ
                                </h2>

                                <div className="space-y-4">
                                    {enrolledCourses.map((course, index) => (
                                        <motion.div
                                            key={course.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 + index * 0.1 }}
                                            className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100/80 hover:shadow-card-hover transition-all duration-300"
                                        >
                                            {/* Gradient top strip */}
                                            <div className={`h-1.5 bg-gradient-to-r ${course.gradient}`} />

                                            <div className="p-5 sm:p-6">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                                                    <div>
                                                        <h3 className="font-bold text-navy-800">{course.title}</h3>
                                                        <p className="text-xs text-slate-400 mt-0.5 font-medium">
                                                            {course.completedClasses}/{course.totalClasses} ক্লাস সম্পন্ন
                                                        </p>
                                                    </div>
                                                    <span className="text-sm font-extrabold text-brand-500 bg-brand-50 px-3 py-1 rounded-xl">
                                                        {course.progress}%
                                                    </span>
                                                </div>

                                                {/* Progress Bar */}
                                                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-5">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${course.progress}%` }}
                                                        transition={{ duration: 1.2, delay: 0.4 + index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                                                        className={`h-full bg-gradient-to-r ${course.gradient} rounded-full shadow-sm`}
                                                    />
                                                </div>

                                                {/* Next Class */}
                                                <div className="bg-gradient-to-r from-brand-50 to-orange-50/30 rounded-2xl p-4 flex items-center gap-3 border border-brand-100/50">
                                                    <div className="w-10 h-10 rounded-xl bg-gradient-cta flex items-center justify-center shrink-0 shadow-sm">
                                                        <HiOutlinePlayCircle className="w-5 h-5 text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] text-slate-400 font-medium">পরবর্তী ক্লাস</p>
                                                        <p className="text-sm font-bold text-navy-800">{course.nextClass}</p>
                                                        <p className="text-xs text-brand-600 font-semibold mt-0.5">{course.nextTime}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ====== Sidebar ====== */}
                        <div className="space-y-5">
                            {/* Upcoming Schedule */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100/80"
                            >
                                <h3 className="font-bold text-navy-800 mb-5 flex items-center gap-2.5">
                                    <span className="w-8 h-8 rounded-xl bg-accent-50 flex items-center justify-center">
                                        <HiOutlineCalendarDays className="w-4 h-4 text-accent-500" />
                                    </span>
                                    আসন্ন ক্লাস
                                </h3>
                                <ul className="space-y-3">
                                    {upcomingSchedule.map((item, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0"
                                        >
                                            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                                                <span className="text-white text-xs font-bold">{item.subject.charAt(0)}</span>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-bold text-navy-800 truncate">{item.subject}</p>
                                                <p className="text-[11px] text-slate-400 font-medium">
                                                    {item.day} • {item.time}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Recent Activity */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-slate-100/80"
                            >
                                <h3 className="font-bold text-navy-800 mb-5 flex items-center gap-2.5">
                                    <span className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center">
                                        <HiOutlineBell className="w-4 h-4 text-brand-500" />
                                    </span>
                                    সাম্প্রতিক কার্যক্রম
                                </h3>
                                <ul className="space-y-3">
                                    {recentActivities.map((activity, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className={`w-8 h-8 rounded-xl ${activity.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                                                <activity.icon className={`w-4 h-4 ${activity.color}`} />
                                            </span>
                                            <div>
                                                <p className="text-sm text-navy-800 font-medium">{activity.text}</p>
                                                <p className="text-[11px] text-slate-400 mt-0.5">{activity.time}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Motivation Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="bg-gradient-to-br from-brand-500 via-brand-600 to-red-600 rounded-3xl p-6 text-white relative overflow-hidden"
                            >
                                <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/[0.06] rounded-full blur-2xl" />
                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/[0.04] rounded-full blur-2xl" />

                                <div className="relative z-10">
                                    <p className="text-3xl mb-3">💪</p>
                                    <h3 className="font-extrabold text-lg mb-2 tracking-tight">চেষ্টা চালিয়ে যাও!</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        তুমি এই সপ্তাহে ১২টি ক্লাস সম্পন্ন করেছো। দারুণ অগ্রগতি! আরেকটু চেষ্টায় হবে A+!
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
