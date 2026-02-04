"use client"
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 py-12 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
                    <p className="text-zinc-400 max-w-md mb-6">
                        Looking for a developer who cares about proper design and code quality? Reach out and let's discuss your next project.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white hover:scale-110 transform duration-200">
                            <Github size={20} />
                        </a>
                        <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white hover:scale-110 transform duration-200">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white hover:scale-110 transform duration-200">
                            <Twitter size={20} />
                        </a>
                        <a href="mailto:hello@example.com" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white hover:scale-110 transform duration-200">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2">
                    <p className="text-zinc-500 text-sm">© {new Date().getFullYear()} Anshul Singh. All rights reserved.</p>
                    <p className="text-zinc-600 text-xs">Built with Next.js, React, Tailwind & Framer Motion</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
