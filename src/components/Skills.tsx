"use client"
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Skills = () => {
    const verifiedSkills = [
        "AWS Cloud Foundations",
        "Google Generative AI",
        "Postman API Expert",
        "Advanced React Patterns",
        "Frontend Systems Design",
        "Machine Learning Basics"
    ];

    return (
        <section className="py-20 bg-zinc-900/30">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold mb-10 text-center"
                >
                    Verified Expertise
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {verifiedSkills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 p-4 rounded-lg bg-black border border-white/5 hover:border-green-500/50 transition-colors"
                        >
                            <CheckCircle className="text-green-500" size={20} />
                            <span className="font-medium">{skill}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
