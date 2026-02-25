import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineBookOpen, HiOutlineClipboardDocumentCheck, HiCheck, HiOutlineUsers } from 'react-icons/hi2';

export default function CourseCard({ course, index = 0 }) {
    const badgeStyles = {
        green: 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-sm shadow-green-500/30',
        orange: 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-sm shadow-brand-500/30',
        blue: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-sm shadow-accent-500/30',
    };

    /* Enrollment counts — mock data keyed by course id pattern */
    const enrollmentCounts = {
        'ssc-2026-free': '১২,৩০০+',
        'ssc-2026-premium': '৫,৮০০+',
        'class-10-annual': '৩,২০০+',
        'class-9-annual': '২,৯০০+',
        'class-8-annual': '২,১০০+',
        'class-7-annual': '১,৮০০+',
        'class-6-annual': '১,৫০০+',
    };

    const enrollCount = enrollmentCounts[course.id] || '১,০০০+';

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -10 }}
            className={`relative group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 border border-slate-100/80 hover:border-brand-200/60 ${course.popular ? 'ring-2 ring-brand-500/60 ring-offset-4 ring-offset-white' : ''
                }`}
        >
            {/* Popular ribbon */}
            {course.popular && (
                <div className="absolute top-4 right-4 z-10">
                    <div className="bg-gradient-to-r from-brand-500 to-red-500 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full shadow-lg shadow-brand-500/25 flex items-center gap-1">
                        <span>🔥</span> জনপ্রিয়
                    </div>
                </div>
            )}

            {/* Gradient Header with pattern */}
            <div className={`relative bg-gradient-to-br ${course.gradient} p-6 pb-7 overflow-hidden`}>
                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
                            backgroundSize: '20px 20px',
                        }}
                    />
                </div>
                {/* Glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

                <div className="relative z-10">
                    <span
                        className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full mb-3 ${badgeStyles[course.badgeColor]
                            }`}
                    >
                        {course.badge}
                    </span>
                    <h3 className="text-white text-lg sm:text-xl font-bold leading-snug">{course.title}</h3>
                    <p className="text-white/70 text-sm mt-1.5 font-medium">{course.subtitle}</p>
                </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
                {/* Stats row */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                    <span className="flex items-center gap-1.5 text-sm text-slate-500">
                        <span className="w-7 h-7 rounded-lg bg-accent-50 flex items-center justify-center">
                            <HiOutlineBookOpen className="w-3.5 h-3.5 text-accent-500" />
                        </span>
                        <span className="font-medium">{course.classCount} ক্লাস</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-slate-500">
                        <span className="w-7 h-7 rounded-lg bg-brand-50 flex items-center justify-center">
                            <HiOutlineClipboardDocumentCheck className="w-3.5 h-3.5 text-brand-500" />
                        </span>
                        <span className="font-medium">{course.examCount} পরীক্ষা</span>
                    </span>
                    {/* Enrollment count badge */}
                    <span className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold ml-auto bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100/60">
                        <HiOutlineUsers className="w-3 h-3" />
                        {enrollCount}
                    </span>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                    {course.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                            <span className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                                <HiCheck className="w-3 h-3 text-green-500" />
                            </span>
                            <span className="font-medium">{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Price block */}
                <div className="flex items-end gap-2 mb-5">
                    <span className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
                        {course.price}
                    </span>
                    {course.originalPrice && course.originalPrice !== course.price && (
                        <>
                            <span className="text-sm text-slate-400 line-through mb-0.5">
                                {course.originalPrice}
                            </span>
                            <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full mb-0.5">
                                সেভ করুন
                            </span>
                        </>
                    )}
                </div>

                {/* CTA */}
                <Link
                    to={course.link}
                    className="block w-full text-center bg-gradient-cta text-white font-bold py-3.5 rounded-2xl shadow-cta hover:shadow-cta-hover transition-all duration-300 text-sm relative overflow-hidden group/btn"
                >
                    <span className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/10 transition-colors duration-300" />
                    <span className="relative">
                        {course.price === '৳০' ? '🎓 ফ্রি এনরোল করুন' : '🎓 ভর্তি হও'}
                    </span>
                </Link>
            </div>
        </motion.div>
    );
}
