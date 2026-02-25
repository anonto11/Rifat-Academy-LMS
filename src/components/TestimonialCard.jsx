import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi2';
import { HiOutlineShieldCheck } from 'react-icons/hi2';

export default function TestimonialCard({ testimonial, index = 0, compact = false }) {
    const gradients = [
        'from-brand-400 to-rose-500',
        'from-accent-400 to-indigo-500',
        'from-emerald-400 to-teal-500',
        'from-violet-400 to-purple-500',
        'from-pink-400 to-red-500',
        'from-cyan-400 to-blue-500',
        'from-amber-400 to-orange-500',
        'from-rose-400 to-pink-500',
        'from-teal-400 to-emerald-500',
    ];
    const gradient = gradients[index % gradients.length];

    const borderColors = [
        'border-l-brand-500',
        'border-l-accent-500',
        'border-l-emerald-500',
        'border-l-violet-500',
        'border-l-pink-500',
        'border-l-cyan-500',
        'border-l-amber-500',
        'border-l-rose-500',
        'border-l-teal-500',
    ];
    const borderColor = borderColors[index % borderColors.length];

    const Card = compact ? 'div' : motion.div;
    const cardProps = compact
        ? {}
        : {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: '-30px' },
            transition: { duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] },
        };

    return (
        <Card
            {...cardProps}
            className={`group relative bg-white rounded-3xl ${compact ? 'p-5' : 'p-6 sm:p-7'} shadow-card hover:shadow-card-hover transition-all duration-500 border border-slate-100/80 overflow-hidden border-l-4 ${borderColor} ${compact ? 'w-[340px] sm:w-[380px] shrink-0' : ''
                }`}
        >
            {/* Hover gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/[0.02] to-accent-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

            {/* Large decorative quote mark */}
            <div className="absolute -top-1 right-4 text-[100px] leading-none text-slate-50 font-serif pointer-events-none select-none group-hover:text-brand-50 transition-colors duration-500">
                &ldquo;
            </div>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <HiStar key={i} className="w-4 h-4 text-amber-400 drop-shadow-sm" />
                ))}
                <span className="ml-2 text-[11px] text-slate-300 font-medium">{testimonial.rating}.0</span>
            </div>

            {/* Quote */}
            <p className={`relative z-10 text-slate-600 ${compact ? 'text-[13px]' : 'text-sm'} leading-[1.85] mb-5`}>
                &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Before → After tag */}
            {testimonial.beforeResult && testimonial.afterResult && (
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] bg-red-50 text-red-500 font-bold px-2.5 py-1 rounded-lg border border-red-100">
                        আগে: {testimonial.beforeResult}
                    </span>
                    <span className="text-slate-300 text-xs">→</span>
                    <span className="text-[10px] bg-green-50 text-green-600 font-bold px-2.5 py-1 rounded-lg border border-green-100">
                        পরে: {testimonial.afterResult}
                    </span>
                </div>
            )}

            {/* Student Info */}
            <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {/* Avatar with ring */}
                    <div className="relative">
                        <div
                            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md ring-2 ring-white`}
                        >
                            <span className="text-white text-sm font-bold">
                                {testimonial.name.charAt(0)}
                            </span>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-navy-800 font-bold text-sm flex items-center gap-1.5">
                            {testimonial.name}
                            <HiOutlineShieldCheck className="w-3.5 h-3.5 text-accent-500" title="যাচাইকৃত" />
                        </h4>
                        <p className="text-slate-400 text-[11px] font-medium">{testimonial.class}</p>
                    </div>
                </div>

                {/* GPA Badge */}
                {testimonial.result && (
                    <span className="bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 text-[11px] font-bold px-3 py-1.5 rounded-xl border border-green-200/60 flex items-center gap-1 shadow-sm">
                        <span>🏆</span>
                        {testimonial.result}
                    </span>
                )}
            </div>
        </Card>
    );
}
