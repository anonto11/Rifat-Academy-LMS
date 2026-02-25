import { motion } from 'framer-motion';
import { HiStar, HiOutlineUsers } from 'react-icons/hi2';

export default function TeacherCard({ teacher, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8 }}
            className="group relative bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-all duration-500 border border-slate-100/80 hover:border-brand-200/50 text-center overflow-hidden"
        >
            {/* Decorative gradient strip at top */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${teacher.color} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

            {/* Subtle background glow */}
            <div className={`absolute -bottom-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${teacher.color} opacity-[0.04] group-hover:opacity-[0.1] blur-3xl transition-opacity duration-500`} />

            {/* Avatar with animated ring */}
            <div className="relative inline-block mb-4">
                <div className="relative">
                    <div
                        className={`w-[80px] h-[80px] rounded-2xl bg-gradient-to-br ${teacher.color} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300`}
                    >
                        <span className="text-white text-xl font-bold">{teacher.initial}</span>
                    </div>
                    {/* Animated ring on hover */}
                    <div className={`absolute -inset-1.5 rounded-2xl bg-gradient-to-br ${teacher.color} opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-500`} />
                </div>
                {/* Status dot */}
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-[3px] border-white shadow-sm" />
            </div>

            {/* Name */}
            <h3 className="text-base font-bold text-navy-800 mb-1.5 group-hover:text-navy-900 transition-colors">
                {teacher.name}
            </h3>

            {/* University badge */}
            <div className="inline-flex items-center gap-1.5 bg-accent-50 text-accent-600 text-[11px] font-bold px-2.5 py-1 rounded-lg mb-2.5">
                <span>🎓</span>
                {teacher.university}
            </div>

            {/* Rating & Students row */}
            <div className="flex items-center justify-center gap-3 mb-2.5">
                <span className="flex items-center gap-0.5 text-[11px] text-amber-500 font-semibold">
                    <HiStar className="w-3.5 h-3.5" />
                    4.9
                </span>
                <span className="w-px h-3 bg-slate-200" />
                <span className="flex items-center gap-0.5 text-[11px] text-slate-400 font-medium">
                    <HiOutlineUsers className="w-3 h-3" />
                    ৫K+ শিক্ষার্থী
                </span>
            </div>

            {/* Credential */}
            <p className="text-xs text-slate-400 mb-1">{teacher.credential}</p>

            {/* Experience */}
            <p className="text-xs text-slate-400 mb-3">{teacher.experience}</p>

            {/* Subject Tag */}
            <span className="inline-block bg-slate-50 text-navy-700 text-[11px] font-semibold px-3.5 py-1.5 rounded-xl border border-slate-100 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-100 transition-all duration-300">
                {teacher.subject}
            </span>
        </motion.div>
    );
}
