"use client"
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Button from './Button';

const Projects = () => {
    const projects = [
        {
            title: 'AI Trip Planner',
            description: 'A smart travel companion app that generates personalized itineraries using Gemini API. Features authentic local recommendations and real-time mapping.',
            tags: ['Next.js', 'Gemini API', 'Tailwind', 'Clerk'],
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop', // Placeholder
            github: '#',
            demo: '#',
        },
        {
            title: 'Modern Blog Platform',
            description: 'A full-featured blogging platform with markdown support, user authentication, and an interactive comment system.',
            tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
            image: 'https://images.unsplash.com/photo-1499750310159-5b5f22693257?q=80&w=2070&auto=format&fit=crop', // Placeholder
            github: '#',
            demo: '#',
        },
        {
            title: 'Python Assistant',
            description: 'An intelligent desktop assistant capable of automating daily tasks, managing files, and answering queries using NLP.',
            tags: ['Python', 'NLP', 'TensorFlow', 'Automation'],
            image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop', // Placeholder
            github: '#',
            demo: '#',
        },
    ];

    return (
        <section id="projects" className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-center"
                >
                    Selected Projects
                </motion.h2>

                <div className="flex flex-col gap-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}
                        >
                            <div className="w-full md:w-1/2 relative group">
                                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                        <Button variant="secondary" icon={<Github size={18} />} className="!p-3 rounded-full">Code</Button>
                                        <Button variant="primary" icon={<ExternalLink size={18} />} className="!p-3 rounded-full">Live</Button>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 flex flex-col gap-4">
                                <h3 className="text-3xl font-bold">{project.title}</h3>
                                <p className="text-zinc-400 text-lg leading-relaxed">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-blue-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.github} className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors border-b border-transparent hover:border-white">
                                        <Github size={18} /> View Code
                                    </a>
                                    <a href={project.demo} className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors border-b border-transparent hover:border-white">
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
