"use client"
import { motion } from 'framer-motion';

const TechStack = () => {
    const technologies = [
        { name: 'React', level: 'Advanced' },
        { name: 'TypeScript', level: 'Intermediate' },
        { name: 'Node.js', level: 'Intermediate' },
        { name: 'TailwindCSS', level: 'Advanced' },
        { name: 'Next.js', level: 'Intermediate' },
        { name: 'Framer Motion', level: 'Intermediate' },
        { name: 'MongoDB', level: 'Intermediate' },
        { name: 'Git', level: 'Advanced' },
    ];

    return (
        <section id="tech" className="py-20 bg-black relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-12 text-center"
                >
                    My Tech Stack
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, borderColor: 'rgba(59, 130, 246, 0.5)' }}
                            className="p-6 rounded-xl bg-zinc-900/50 border border-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-3 group"
                        >
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                <span className="text-xl font-bold text-zinc-400 group-hover:text-blue-400">
                                    {tech.name.substring(0, 2)}
                                </span>
                            </div>
                            <h3 className="font-semibold text-lg">{tech.name}</h3>
                            <span className="text-xs text-zinc-500">{tech.level}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
