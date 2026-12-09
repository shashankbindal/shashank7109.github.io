 'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConsoleNavigator from './components/ConsoleNavigator';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import OpenSourceSection from './components/OpenSourceSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';

export default function Homepage() {
  const [view, setView] = useState<'console' | 'clean'>('console');

  useEffect(() => {
    if (view !== 'clean') return;
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('portfolio-theme', 'dark');
  }, [view]);

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      {view === 'console' ? (
        <main id="main-content" className="min-h-screen overflow-x-hidden">
          <ConsoleNavigator onOpenCleanView={() => setView('clean')} />
        </main>
      ) : (
        <div className="clean-view min-h-screen">
          <button
            type="button"
            onClick={() => setView('console')}
            className="clean-view-return fixed bottom-5 right-5 z-[120] rounded-full border px-5 py-3 text-[11px] font-display font-700 uppercase tracking-[0.14em] shadow-2xl"
          >
            Console view
          </button>
          <Header />
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <OpenSourceSection />
            <BlogSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
