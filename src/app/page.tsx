"use client"
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import TechStack from '../components/TechStack';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Loader from '../components/Loader';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="bg-black min-h-screen text-white">
      <AnimatePresence mode='wait'>
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <>
            <Navbar />
            <Hero />
            <TechStack />
            <Projects />
            <Skills />
            <Experience />
            <Footer />
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
