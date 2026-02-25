import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import {
    HiCheck,
    HiOutlineAcademicCap,
    HiOutlineClock,
    HiOutlineExclamationTriangle,
    HiOutlineShieldCheck,
    HiOutlineGift,
} from 'react-icons/hi2';
import SectionHeading from '../components/SectionHeading';
import CTAButton from '../components/CTAButton';
import SubjectAccordion from '../components/SubjectAccordion';
import StatsBar from '../components/StatsBar';
import { sscSubjects } from '../data/subjects';
import { sscFreeStats } from '../data/stats';

const benefits = [
    { text: '১০০% সিলেবাস কভারেজ — একটি টপিকও বাদ যাবে না', icon: '📋' },
    { text: 'লাইভ ক্লাস — প্রতিদিন ইন্টারেক্টিভ ক্লাস', icon: '📹' },
    { text: 'দৈনিক ও সাপ্তাহিক পরীক্ষা — ধারাবাহিক মূল্যায়ন', icon: '📝' },
    { text: 'মডেল টেস্ট — বোর্ড পরীক্ষার আদলে পূর্ণাঙ্গ টেস্ট', icon: '🎯' },
    { text: 'লেকচার শিট ও নোটস — প্রতিটি ক্লাসের পর ডাউনলোড', icon: '📄' },
    { text: 'সাজেশন ক্লাস — পরীক্ষার আগে স্পেশাল সাজেশন', icon: '💡' },
    { text: 'সম্পূর্ণ ফ্রি — কোনো হিডেন চার্জ নেই', icon: '🎁' },
    { text: 'সার্টিফিকেট — কোর্স শেষে সার্টিফিকেট প্রদান', icon: '🏅' },
];

export default function SSC2026FreePage() {
    const [enrolled, setEnrolled] = useState(false);
    const navigate = useNavigate();

    const handleEnroll = () => {
        if (enrolled) {
            navigate('/learning');
            return;
        }
        setEnrolled(true);
        toast.success('🎉 অভিনন্দন! তুমি সফলভাবে এনরোল হয়েছো! ক্লাসে নিয়ে যাচ্ছি...', {
            duration: 2000,
            style: {
                fontFamily: "'Hind Siliguri', sans-serif",
                fontWeight: '600',
                borderRadius: '16px',
                padding: '16px 24px',
                background: '#065f46',
                color: '#fff',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            },
        });
        setTimeout(() => navigate('/learning'), 1500);
    };

    return (
        <>
            <Toaster position="top-center" />

            {/* ====== হিরো ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden min-h-[75vh] md:min-h-[80vh] flex items-center">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-40 right-[10%] w-[500px] h-[500px] bg-green-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] bg-brand-500/[0.05] rounded-full blur-[100px]" />
                    {/* Grid pattern */}
                    <div
                        className="absolute inset-0 opacity-[0.025]"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
                            backgroundSize: '80px 80px',
                        }}
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-28 w-full">
                    <div className="max-w-3xl mx-auto text-center">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="inline-flex items-center gap-2.5 bg-green-500/15 border border-green-500/25 rounded-full px-5 py-2.5 mb-8 backdrop-blur-sm"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                            </span>
                            <span className="text-green-300 text-sm font-semibold">
                                সম্পূর্ণ ফ্রি কোর্স — রেজিস্ট্রেশন চলছে!
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-[2rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] font-extrabold text-white leading-[1.15] mb-5 tracking-tight"
                        >
                            SSC 2026 ফুল ফ্রি কোর্স
                            <br />
                            <span className="text-gradient-brand">Pani Pani Academy</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-white/50 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                        >
                            সম্পূর্ণ প্রস্তুতি ফ্রিতে! লাইভ ক্লাস + রিভিশন + মডেল টেস্ট + নোটস — সব ফ্রি।
                            এখনই এনরোল করো, আসন সীমিত!
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <CTAButton onClick={handleEnroll} size="xl" pulse={!enrolled}>
                                {enrolled ? '🎓 ক্লাস শুরু করো' : '🚀 এখনই ফ্রি এনরোল করুন'}
                            </CTAButton>
                        </motion.div>
                    </div>
                </div>

                {/* Wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 80V45C240 15 480 55 720 40C960 25 1200 50 1440 35V80H0Z" fill="#f9fafb" />
                        <path d="M0 80V50C240 20 480 60 720 45C960 30 1200 55 1440 40V80H0Z" fill="#f9fafb" fillOpacity="0.5" />
                    </svg>
                </div>
            </section>

            {/* ====== পরিসংখ্যান ====== */}
            <StatsBar stats={sscFreeStats} variant="light" />

            {/* ====== সুবিধা ও সাইডবার ====== */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                <div className="absolute -top-32 right-0 w-80 h-80 bg-green-500/[0.02] rounded-full blur-[100px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
                        {/* Benefits — 3 cols */}
                        <div className="lg:col-span-3">
                            <SectionHeading
                                title="এই কোর্সে যা যা থাকছে"
                                subtitle="SSC 2026 পরীক্ষার সম্পূর্ণ প্রস্তুতি একটি কোর্সে"
                                centered={false}
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {benefits.map((benefit, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                                        className="flex items-start gap-3 bg-gradient-to-r from-green-50 to-emerald-50/50 rounded-2xl p-4 border border-green-100/80 group hover:border-green-200 hover:shadow-sm transition-all duration-300"
                                    >
                                        <span className="text-lg shrink-0">{benefit.icon}</span>
                                        <span className="text-sm text-navy-800 font-semibold leading-relaxed">
                                            {benefit.text}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Urgency Sidebar — 2 cols */}
                        <div className="lg:col-span-2">
                            <div className="sticky top-28 space-y-5">
                                {/* Urgency */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="relative bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200/70 rounded-3xl p-6 overflow-hidden"
                                >
                                    <div className="absolute -top-8 -right-8 w-24 h-24 bg-red-500/[0.06] rounded-full blur-2xl" />
                                    <div className="relative">
                                        <div className="flex items-center gap-2 mb-3">
                                            <HiOutlineExclamationTriangle className="w-5 h-5 text-red-500" />
                                            <h3 className="font-bold text-red-700 text-sm">⚠️ আসন সীমিত!</h3>
                                        </div>
                                        <p className="text-red-600/80 text-sm leading-relaxed mb-5">
                                            এই ব্যাচে মাত্র <span className="font-bold text-red-700">৫,০০০</span> আসন বাকি আছে। দেরি না করে এখনই এনরোল করো!
                                        </p>
                                        <CTAButton onClick={handleEnroll} size="md" className="w-full">
                                            {enrolled ? '🎓 ক্লাস শুরু করো' : '🎓 এখনই এনরোল করুন'}
                                        </CTAButton>
                                    </div>
                                </motion.div>

                                {/* Schedule */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="bg-white rounded-3xl p-6 shadow-card border border-slate-100/80"
                                >
                                    <h3 className="font-bold text-navy-800 mb-4 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center">
                                            <HiOutlineClock className="w-4 h-4 text-brand-500" />
                                        </span>
                                        ক্লাস শিডিউল
                                    </h3>
                                    <ul className="space-y-3 text-sm text-slate-600">
                                        {[
                                            { day: 'শনি — বৃহস্পতি', time: 'রাত ৮:০০ — ১০:৩০' },
                                            { day: 'শুক্রবার (স্পেশাল)', time: 'সকাল ১০:০০ — ১২:০০' },
                                            { day: 'পরীক্ষা', time: 'প্রতি শুক্রবার' },
                                        ].map((s, i) => (
                                            <li key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                                                <span className="text-slate-500">{s.day}</span>
                                                <span className="font-bold text-navy-800 text-xs bg-slate-50 px-2.5 py-1 rounded-lg">
                                                    {s.time}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>

                                {/* Teachers */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-white rounded-3xl p-6 shadow-card border border-slate-100/80"
                                >
                                    <h3 className="font-bold text-navy-800 mb-4 flex items-center gap-2">
                                        <span className="w-8 h-8 rounded-xl bg-accent-50 flex items-center justify-center">
                                            <HiOutlineAcademicCap className="w-4 h-4 text-accent-500" />
                                        </span>
                                        শিক্ষক হাইলাইট
                                    </h3>
                                    <ul className="space-y-3.5">
                                        {[
                                            { name: 'Pani Pani Bhai', sub: 'পদার্থবিজ্ঞান ও গণিত', uni: 'BUET', gradient: 'from-blue-500 to-indigo-600' },
                                            { name: 'ফারহানা আক্তার', sub: 'ইংরেজি', uni: 'DU', gradient: 'from-pink-500 to-rose-600' },
                                            { name: 'তানভীর আহমেদ', sub: 'উচ্চতর গণিত', uni: 'BUET', gradient: 'from-emerald-500 to-green-600' },
                                        ].map((t, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm`}>
                                                    {t.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-navy-800">{t.name}</p>
                                                    <p className="text-[11px] text-slate-400 font-medium">
                                                        {t.sub} • {t.uni}
                                                    </p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>

                                {/* Trust */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-5 border border-green-100/80"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                                            <HiOutlineShieldCheck className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-green-800">১০০% ফ্রি গ্যারান্টি</p>
                                            <p className="text-[11px] text-green-600/70">কোনো হিডেন চার্জ নেই, কোনো ক্রেডিট কার্ড লাগবে না</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ====== পাঠ্যক্রম (অ্যাকর্ডিয়ন) ====== */}
            <section className="py-20 md:py-28 bg-gradient-section relative overflow-hidden">
                <div className="absolute -bottom-32 left-[20%] w-80 h-80 bg-brand-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="বিষয়ভিত্তিক পাঠ্যক্রম"
                        subtitle="প্রতিটি বিষয়ের সম্পূর্ণ চ্যাপ্টার তালিকা দেখো"
                    />
                    <SubjectAccordion subjects={sscSubjects} />
                </div>
            </section>

            {/* ====== বটম CTA ====== */}
            <section className="py-20 md:py-28 bg-gradient-hero noise-overlay relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-green-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-brand-500/[0.06] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6">
                            <HiOutlineGift className="w-4 h-4 text-green-400" />
                            <span className="text-green-300 text-sm font-semibold">
                                ফ্রি — দেরি করো না, এখনই শুরু করো!
                            </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold text-white mb-4 leading-tight tracking-tight">
                            SSC 2026 এ <span className="text-gradient-brand">A+</span> পেতে চাও?
                        </h2>
                        <p className="text-white/45 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                            Pani Pani Academyর ফ্রি কোর্সে আজই ভর্তি হও এবং প্রস্তুতি শুরু করো
                        </p>
                        <CTAButton onClick={handleEnroll} size="xl" pulse={!enrolled}>
                            {enrolled ? '🎓 ক্লাস শুরু করো — এখনই শেখা শুরু!' : '🚀 এখনই ফ্রি এনরোল করুন'}
                        </CTAButton>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
