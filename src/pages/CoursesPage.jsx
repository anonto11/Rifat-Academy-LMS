import { useState } from 'react';
import { motion } from 'framer-motion';
import CourseCard from '../components/CourseCard';
import { featuredCourses } from '../data/courses';

const categories = ['সব কোর্স', 'ফ্রি', 'প্রিমিয়াম', 'বার্ষিক'];

export default function CoursesPage() {
    const [activeCategory, setActiveCategory] = useState('সব কোর্স');

    const filteredCourses = featuredCourses.filter((course) => {
        if (activeCategory === 'সব কোর্স') return true;
        if (activeCategory === 'ফ্রি') return course.badge === 'ফ্রি';
        if (activeCategory === 'প্রিমিয়াম') return course.badge === 'প্রিমিয়াম';
        if (activeCategory === 'বার্ষিক') return course.badge === 'বার্ষিক';
        return true;
    });

    return (
        <>
            {/* ====== Page Hero ====== */}
            <section className="relative bg-gradient-hero noise-overlay overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-32 right-[10%] w-80 h-80 bg-brand-500/[0.06] rounded-full blur-[120px]" />
                    <div className="absolute -bottom-20 left-[15%] w-60 h-60 bg-accent-500/[0.04] rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2.5 mb-6"
                    >
                        <span className="text-brand-300 text-sm font-semibold">📚 সকল কোর্স</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight"
                    >
                        আমাদের সকল কোর্সসমূহ
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-white/45 text-base sm:text-lg max-w-xl mx-auto"
                    >
                        ৬ষ্ঠ থেকে ১০ম শ্রেণি পর্যন্ত সকল একাডেমিক কোর্স এক জায়গায়
                    </motion.p>
                </div>

                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
                        <path d="M0 60V30C360 0 720 50 1080 25C1260 12 1350 18 1440 20V60H0Z" fill="#f9fafb" />
                    </svg>
                </div>
            </section>

            {/* ====== Courses Grid ====== */}
            <section className="py-14 md:py-20 bg-gradient-section relative overflow-hidden">
                <div className="absolute top-0 left-[25%] w-96 h-96 bg-brand-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Category Filter */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-wrap items-center justify-center gap-2 mb-10"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 cursor-pointer ${activeCategory === cat
                                        ? 'bg-gradient-cta text-white shadow-cta scale-105'
                                        : 'bg-white text-slate-500 border border-slate-200 hover:border-brand-300 hover:text-brand-600 hover:shadow-sm'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>

                    {/* Count */}
                    <p className="text-sm text-slate-400 mb-8 text-center font-medium">
                        মোট <span className="font-bold text-navy-800">{filteredCourses.length}</span>টি কোর্স পাওয়া গেছে
                    </p>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                        {filteredCourses.map((course, index) => (
                            <CourseCard key={course.id} course={course} index={index} />
                        ))}
                    </div>

                    {/* Empty */}
                    {filteredCourses.length === 0 && (
                        <div className="text-center py-20">
                            <span className="text-5xl mb-4 block">🔍</span>
                            <p className="text-slate-400 text-lg font-medium">এই ক্যাটেগরিতে কোনো কোর্স পাওয়া যায়নি</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
