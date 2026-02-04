"use client"
import { motion } from 'framer-motion';

const Experience = () => {
    const history = [
        {
            year: '2026',
            role: 'Expected Graduation',
            company: 'AKGEC',
            description: 'Bachelor of Technology in Computer Science. Focusing on full-stack development and AI systems.'
        },
        {
            year: '2025',
            role: 'Full Stack Intern',
            company: 'Codec Technologies',
            description: 'Developed scalable web applications using MERN stack. Optimized database queries and improved UI performance by 40%.'
        },
        {
            year: '2024',
            role: 'Freelance Developer',
            company: 'Self-Employed',
            description: 'Delivered custom web solutions for diverse clients. Specialized in creating high-converting landing pages and e-commerce setups.'
        }
    ];

    return (
        <section id="experience" className="py-20 bg-black relative overflow-hidden">
            {/* Decorative line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />

            <div className="max-w-4xl mx-auto px-6 relative">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-center"
                >
                    Journey
                </motion.h2>

                <div className="flex flex-col gap-12">
                    {history.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className={`min-h-[150px] relative flex flex-col md:flex-row gap-6 ${index % 2 !== 0 ? 'md:flex-row-reverse text-left md:text-right' : ''}`}
                        >
                            {/* Dot on timeline */}
                            <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-0 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10" />

                            <div className="flex-1 md:w-1/2 pt-1 pl-6 md:pl-0">
                                <span className="text-blue-400 font-mono text-sm mb-2 block">{item.year}</span>
                                <h3 className="text-xl font-bold mb-1">{item.role}</h3>
                                <div className="text-zinc-400 text-sm mb-3">@{item.company}</div>
                                <p className="text-zinc-500 text-sm leading-relaxed max-w-sm ml-0 md:ml-auto">
                                    {item.description}
                                </p>
                            </div>
                            <div className="hidden md:block flex-1" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
