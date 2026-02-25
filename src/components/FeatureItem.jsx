import { motion } from 'framer-motion';
import {
    HiOutlineVideoCamera,
    HiOutlineClipboardDocumentCheck,
    HiOutlineDocumentText,
    HiOutlineUserGroup,
    HiOutlinePlayCircle,
    HiOutlineChartBar,
} from 'react-icons/hi2';

const iconMap = {
    live: HiOutlineVideoCamera,
    exam: HiOutlineClipboardDocumentCheck,
    notes: HiOutlineDocumentText,
    community: HiOutlineUserGroup,
    recorded: HiOutlinePlayCircle,
    progress: HiOutlineChartBar,
};

const colorMap = {
    live: { bg: 'from-blue-500 to-indigo-600', light: 'bg-blue-50', text: 'text-blue-600', ring: 'group-hover:ring-blue-200' },
    exam: { bg: 'from-brand-500 to-red-500', light: 'bg-brand-50', text: 'text-brand-600', ring: 'group-hover:ring-brand-200' },
    notes: { bg: 'from-emerald-500 to-green-600', light: 'bg-emerald-50', text: 'text-emerald-600', ring: 'group-hover:ring-emerald-200' },
    community: { bg: 'from-violet-500 to-purple-600', light: 'bg-violet-50', text: 'text-violet-600', ring: 'group-hover:ring-violet-200' },
    recorded: { bg: 'from-cyan-500 to-teal-600', light: 'bg-cyan-50', text: 'text-cyan-600', ring: 'group-hover:ring-cyan-200' },
    progress: { bg: 'from-amber-500 to-orange-600', light: 'bg-amber-50', text: 'text-amber-600', ring: 'group-hover:ring-amber-200' },
};

export default function FeatureItem({ title, description, icon, index = 0 }) {
    const IconComponent = iconMap[icon] || HiOutlinePlayCircle;
    const colors = colorMap[icon] || colorMap.live;
    const stepNumber = String(index + 1).padStart(2, '0');

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8 }}
            className={`group relative bg-white rounded-3xl p-7 md:p-8 shadow-card hover:shadow-card-hover transition-all duration-500 border border-slate-100/80 hover:border-transparent overflow-hidden`}
        >
            {/* Hover background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-3xl`} />

            {/* Step number watermark */}
            <div className="absolute top-4 right-5 text-[48px] font-extrabold text-slate-50 leading-none select-none pointer-events-none group-hover:text-brand-50 transition-colors duration-500">
                {stepNumber}
            </div>

            {/* Icon Container with ring effect */}
            <div className="relative mb-5">
                <div
                    className={`w-14 h-14 rounded-2xl ${colors.light} flex items-center justify-center group-hover:scale-110 transition-all duration-300 ring-0 ring-transparent ${colors.ring} group-hover:ring-4`}
                >
                    <IconComponent className={`w-7 h-7 ${colors.text} group-hover:animate-bounce transition-transform`} />
                </div>
                {/* Glow behind icon on hover */}
                <div className={`absolute inset-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
            </div>

            <h3 className="relative text-lg font-bold text-navy-800 mb-2 group-hover:text-navy-900 transition-colors duration-300">
                {title}
            </h3>

            <p className="relative text-slate-500 text-sm leading-relaxed">
                {description}
            </p>

            {/* Bottom gradient accent line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.bg} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
        </motion.div>
    );
}
