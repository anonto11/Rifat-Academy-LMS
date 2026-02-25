import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function AnimatedCounter({ target, suffix = '', duration = 2200 }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) setStarted(true);
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [started, target, duration]);

    const formatNumber = (num) => num.toLocaleString('bn-BD');

    return (
        <span ref={ref} className="tabular-nums">
            {formatNumber(count)}{suffix}
        </span>
    );
}

export default function StatsBar({ stats, variant = 'dark' }) {
    const isDark = variant === 'dark';

    return (
        <section
            className={`relative py-14 md:py-20 overflow-hidden ${isDark ? 'bg-gradient-hero noise-overlay' : 'bg-white'
                }`}
        >
            {/* Decorative for dark variant */}
            {isDark && (
                <>
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-0 left-1/4 w-80 h-80 bg-brand-500/[0.05] rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 right-1/3 w-60 h-60 bg-accent-500/[0.04] rounded-full blur-[80px]" />
                    </div>
                </>
            )}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, scale: 0.85, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ scale: 1.05 }}
                            className={`text-center p-5 md:p-7 rounded-3xl ${isDark
                                    ? 'glass-dark'
                                    : 'bg-slate-50/80 border border-slate-100 shadow-sm'
                                } group transition-all duration-300 relative overflow-hidden`}
                        >
                            {/* Bottom accent line on hover */}
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-60 transition-opacity duration-500" />

                            <div className="text-4xl sm:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300 relative">
                                {stat.icon}
                                {/* Glow ring behind icon */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="w-12 h-12 rounded-full bg-brand-500/0 group-hover:bg-brand-500/10 blur-lg transition-all duration-500" />
                                </div>
                            </div>
                            <div
                                className={`text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1.5 tracking-tight ${isDark ? 'text-brand-400' : 'text-brand-500'
                                    }`}
                            >
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <div
                                className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-white/50' : 'text-slate-400'
                                    }`}
                            >
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
