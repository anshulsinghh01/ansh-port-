"use client"
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight, FileText } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Available for Work
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        Building Digital <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                            Realities.
                        </span>
                    </h1>

                    <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
                        I craft high-performance, visually stunning web experiences. Merging clean code with premium design to deliver impact.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Button icon={<ArrowRight size={18} />}>
                            View Work
                        </Button>
                        <Button variant="secondary" icon={<FileText size={18} />}>
                            Resume
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center md:justify-end"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96 group">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse" />

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-zinc-900">
                            <img
                                src="/profile-1.png"
                                alt="Anshul Singh"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
