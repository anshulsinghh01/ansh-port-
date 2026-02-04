"use client"
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline';
    children: React.ReactNode;
    icon?: React.ReactNode;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    children,
    icon,
    className = '',
    ...props
}) => {
    const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium transition-all duration-300 rounded-lg group";

    const variants = {
        primary: "bg-white text-black hover:bg-gray-200 border border-transparent shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]",
        secondary: "bg-zinc-900 text-white border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800",
        outline: "bg-transparent text-white border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900/50",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            <span className="relative flex items-center gap-2">
                {children}
                {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
            </span>
        </motion.button>
    );
};

export default Button;
