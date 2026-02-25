import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTAButton({
    children,
    to,
    href,
    onClick,
    variant = 'primary',
    size = 'md',
    pulse = false,
    className = '',
    ...props
}) {
    const baseClasses =
        'inline-flex items-center justify-center font-bold rounded-2xl cursor-pointer transition-all duration-300 focus:outline-none focus:ring-4 relative overflow-hidden';

    const variants = {
        primary:
            'bg-gradient-cta text-white shadow-cta hover:shadow-cta-hover focus:ring-brand-300/40',
        secondary:
            'bg-white text-navy-800 border border-slate-200 shadow-card hover:shadow-card-hover hover:border-brand-300 hover:text-brand-600 focus:ring-navy-200/40',
        outline:
            'bg-white/[0.06] text-white border border-white/20 hover:bg-white/[0.12] hover:border-white/40 focus:ring-white/20',
    };

    const sizes = {
        sm: 'px-5 py-2.5 text-[13px] gap-1.5',
        md: 'px-7 py-3 text-sm gap-2',
        lg: 'px-8 py-3.5 text-base gap-2.5',
        xl: 'px-10 py-4.5 text-lg gap-3',
    };

    const combinedClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${pulse ? 'animate-pulse-glow' : ''
        } ${className}`;

    const motionProps = {
        whileHover: { scale: 1.03, y: -2 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring', stiffness: 400, damping: 15 },
    };

    // Inner shimmer element for primary variant
    const shimmer = variant === 'primary' && (
        <span className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <span className="absolute inset-0 shimmer-bg" />
        </span>
    );

    if (to) {
        return (
            <motion.div {...motionProps} className="inline-block">
                <Link to={to} className={combinedClasses} {...props}>
                    {shimmer}
                    <span className="relative z-10 flex items-center gap-2">{children}</span>
                </Link>
            </motion.div>
        );
    }

    if (href) {
        return (
            <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={combinedClasses}
                {...motionProps}
                {...props}
            >
                {shimmer}
                <span className="relative z-10 flex items-center gap-2">{children}</span>
            </motion.a>
        );
    }

    return (
        <motion.button
            onClick={onClick}
            className={combinedClasses}
            {...motionProps}
            {...props}
        >
            {shimmer}
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </motion.button>
    );
}
