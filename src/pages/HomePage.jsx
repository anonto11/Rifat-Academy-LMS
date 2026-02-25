import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import CourseCard from '../components/CourseCard';
import FeatureItem from '../components/FeatureItem';
import TeacherCard from '../components/TeacherCard';
import TestimonialCard from '../components/TestimonialCard';
import StatsBar from '../components/StatsBar';
import CTAButton from '../components/CTAButton';
import { featuredCourses, classOptions } from '../data/courses';
import { teachers } from '../data/teachers';
import { testimonials } from '../data/testimonials';
import { allSubjects } from '../data/subjects';
import { platformStats, platformFeatures } from '../data/stats';

export default function HomePage() {
    return (
        <>
            {/* ====== ১. হিরো ====== */}
            <HeroSection />

            {/* ====== ২. পরিসংখ্যান ====== */}
            {/* <StatsBar stats={platformStats} variant="dark" /> */}

            {/* ====== ৩. ফিচার্ড কোর্স ====== */}
            <section className="py-20 md:py-28 bg-gradient-section relative overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-brand-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="আমাদের জনপ্রিয় কোর্সসমূহ"
                        subtitle="SSC 2026 থেকে শুরু করে ক্লাস ৬—১০ পর্যন্ত সকল একাডেমিক কোর্স"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                        {featuredCourses.slice(0, 6).map((course, index) => (
                            <CourseCard key={course.id} course={course} index={index} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <CTAButton to="/courses" variant="secondary" size="lg">
                            সব কোর্স দেখুন →
                        </CTAButton>
                    </div>
                </div>
            </section>

            {/* ====== ৪. প্ল্যাটফর্ম ফিচার ====== */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="কেন Pani Pani Academy?"
                        subtitle="আমরা শুধু পড়াই না, শিক্ষার্থীদের ভবিষ্যৎ গড়ি"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        {platformFeatures.map((feature, index) => (
                            <FeatureItem
                                key={feature.id}
                                title={feature.title}
                                description={feature.description}
                                icon={feature.icon}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== ৫. শিক্ষকমণ্ডলী ====== */}
            <section className="py-20 md:py-28 bg-gradient-section relative overflow-hidden">
                <div className="absolute top-20 right-[15%] w-64 h-64 bg-violet-500/[0.03] rounded-full blur-[100px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="প্রতিটি বিষয়ের অভিজ্ঞ শিক্ষক"
                        subtitle="BUET, DU, RUET সহ দেশের শীর্ষ বিশ্ববিদ্যালয়ের মেধাবী শিক্ষকদের সাথে পড়াশোনা"
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {teachers.map((teacher, index) => (
                            <TeacherCard key={teacher.id} teacher={teacher} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== ৬. ক্লাস সিলেকশন ====== */}
            <section className="py-20 md:py-28 bg-gradient-hero noise-overlay relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-500/[0.05] rounded-full blur-[120px]" />
                    <div className="absolute -bottom-20 left-[20%] w-60 h-60 bg-accent-500/[0.04] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="৬ষ্ঠ — ১০ম শ্রেণির পূর্ণাঙ্গ একাডেমিক প্রোগ্রাম"
                        subtitle="ভর্তি হতে তোমার ক্লাসটি সিলেক্ট করো"
                        light
                    />

                    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-5">
                        {classOptions.map((cls, index) => (
                            <motion.div
                                key={cls.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{ scale: 1.08, y: -6 }}
                            >
                                <Link
                                    to={cls.link}
                                    className="flex flex-col items-center gap-3 glass-dark rounded-3xl px-8 py-7 transition-all duration-300 group hover:bg-white/[0.08] hover:border-brand-400/30"
                                >
                                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                                        {cls.icon}
                                    </span>
                                    <span className="text-white/80 font-bold text-sm group-hover:text-brand-400 transition-colors">
                                        {cls.label}
                                    </span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <CTAButton to="/learning" size="lg" pulse>
                            🎓 এখনই ভর্তি হও
                        </CTAButton>
                    </div>
                </div>
            </section>

            {/* ====== ৭. বিষয়সমূহ ====== */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-[30%] w-72 h-72 bg-brand-500/[0.02] rounded-full blur-[100px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="আমাদের প্রোগ্রামে যেসকল বিষয়সমূহ থাকছে"
                        subtitle="প্রত্যেকটি বিষয় সমান গুরুত্ব পাবে আমাদের রুটিন প্ল্যানে"
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {allSubjects.map((subject, index) => (
                            <motion.div
                                key={subject.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className="bg-white hover:bg-brand-50 rounded-2xl p-5 text-center border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition-all duration-400 cursor-pointer group"
                            >
                                <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                                    {subject.icon}
                                </span>
                                <h4 className="font-bold text-navy-800 text-sm group-hover:text-brand-600 transition-colors">
                                    {subject.name}
                                </h4>
                                <p className="text-[11px] text-slate-400 mt-1 font-medium">{subject.classes}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== ৮. টেস্টিমোনিয়াল — Auto-scrolling Marquee ====== */}
            <section className="py-20 md:py-28 bg-gradient-section relative overflow-hidden">
                <div className="absolute -bottom-32 right-[10%] w-96 h-96 bg-amber-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="শিক্ষার্থীরা যা বলছে"
                        subtitle="৫২,০০০+ শিক্ষার্থীর ভালোবাসায় সবার প্রিয় Pani Pani Academy"
                    />
                </div>

                {/* Marquee Row 1 — scrolls left */}
                <div className="relative overflow-hidden mb-5">
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f1f5f9] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f1f5f9] to-transparent z-10 pointer-events-none" />
                    <div className="marquee-track">
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <TestimonialCard key={`r1-${i}`} testimonial={t} index={i % testimonials.length} compact />
                        ))}
                    </div>
                </div>

                {/* Marquee Row 2 — scrolls right */}
                <div className="relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f1f5f9] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f1f5f9] to-transparent z-10 pointer-events-none" />
                    <div className="marquee-track-reverse">
                        {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((t, i) => (
                            <TestimonialCard key={`r2-${i}`} testimonial={t} index={(testimonials.length - 1 - (i % testimonials.length))} compact />
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== ৯. সোশ্যাল CTA ====== */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    <SectionHeading
                        title="যুক্ত হও আমাদের সাথে"
                        subtitle="সবসময় আপডেটেড থাকতে এবং ফ্রি ক্লাস দেখতে আমাদের সোশ্যাল মিডিয়ায় যুক্ত হও"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                        {[
                            { title: 'ফ্রি প্লে-লিস্ট', description: 'ইউটিউবে ফ্রি ক্লাস দেখো', icon: '🎬', color: 'from-red-500 to-rose-600', label: 'ভিডিও দেখো' },
                            { title: 'ফেসবুক গ্রুপ', description: 'স্টুডেন্ট কমিউনিটিতে যুক্ত হও', icon: '👥', color: 'from-blue-500 to-indigo-600', label: 'যুক্ত হও' },
                            { title: 'ইন্সটাগ্রাম', description: 'ফলো করো আমাদের', icon: '📸', color: 'from-pink-500 to-purple-600', label: 'ফলো করো' },
                            { title: 'অ্যাপ ডাউনলোড', description: 'মোবাইলে শেখো যখন ইচ্ছা', icon: '📱', color: 'from-green-500 to-emerald-600', label: 'ডাউনলোড করো' },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{ y: -6 }}
                                className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover border border-slate-100/80 transition-all duration-500 text-center group cursor-pointer overflow-hidden relative"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                                <div
                                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}
                                >
                                    <span className="text-2xl">{item.icon}</span>
                                </div>
                                <h3 className="font-bold text-navy-800 mb-1">{item.title}</h3>
                                <p className="text-sm text-slate-400 mb-4">{item.description}</p>
                                <span className="inline-block text-brand-600 font-bold text-sm group-hover:text-brand-700 transition-colors">
                                    {item.label} →
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ====== ১০. বটম CTA ====== */}
            <section className="py-20 md:py-28 bg-gradient-hero noise-overlay relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand-500/[0.08] rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent-500/[0.06] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6">
                            <span className="text-brand-400 text-sm font-semibold">
                                ⚡ আজই শুরু করো তোমার যাত্রা!
                            </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold text-white mb-4 leading-tight tracking-tight">
                            তোমার একাডেমিক জার্নি শুরু করো{' '}
                            <span className="text-gradient-brand">আজই!</span>
                        </h2>
                        <p className="text-white/45 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                            Pani Pani Academyর সাথে পড়াশোনা শুরু করো এবং পরীক্ষায় A+ তুলে নাও
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <CTAButton to="/learning" size="xl" pulse>
                                🚀 ফ্রি কোর্সে ভর্তি হও
                            </CTAButton>
                            <CTAButton to="/courses" variant="outline" size="lg">
                                সব কোর্স দেখুন →
                            </CTAButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
