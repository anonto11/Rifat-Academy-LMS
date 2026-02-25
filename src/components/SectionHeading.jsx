import { motion } from 'framer-motion';

/**
 * SectionHeading — সেকশন শিরোনাম
 */
export default function SectionHeading({
    title,
    subtitle,
    badge,
    centered = true,
    light = false,
    className = '',
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''} ${className}`}
        >
            {/* Optional badge */}
            {badge && (
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-1.5 rounded-full mb-4 ${light
                        ? 'bg-white/[0.08] text-white/70 border border-white/10'
                        : 'bg-brand-50 text-brand-600 border border-brand-100/60'
                    }`}>
                    {badge}
                </span>
            )}

            <h2
                className={`text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold leading-tight tracking-tight ${light ? 'text-white' : 'text-navy-900'
                    }`}
            >
                {title}
            </h2>

            {/* Animated gradient underline */}
            <div className={`mt-5 ${centered ? 'mx-auto' : ''} flex items-center gap-1.5 w-fit`}>
                <span
                    className="block w-12 h-1.5 rounded-full"
                    style={{
                        background: 'linear-gradient(90deg, #fb923c, #f97316, #ea580c, #3b82f6, #fb923c)',
                        backgroundSize: '200% 100%',
                        animation: 'gradient-shift 3s ease infinite',
                    }}
                />
                <span className="block w-3 h-1.5 rounded-full bg-brand-300/60" />
                <span className="block w-1.5 h-1.5 rounded-full bg-brand-200/40" />
            </div>

            {subtitle && (
                <p
                    className={`mt-4 text-[15px] sm:text-base md:text-lg max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''
                        } ${light ? 'text-white/50' : 'text-slate-400'}`}
                >
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}
