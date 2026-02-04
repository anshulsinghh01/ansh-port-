"use client"
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoaderProps {
    onComplete: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
    const text = "NAMASTE";
    const letters = text.split("");

    useEffect(() => {
        // Wait for animation to finish then trigger onComplete
        const timer = setTimeout(() => {
            onComplete();
        }, 2500); // Adjust time as needed based on animation duration
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex overflow-hidden text-5xl md:text-8xl font-bold tracking-widest">
                {letters.map((letter, index) => (
                    <motion.span
                        key={index}
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.2,
                            ease: [0.43, 0.13, 0.23, 0.96]
                        }}
                    >
                        {letter}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

export default Loader;
