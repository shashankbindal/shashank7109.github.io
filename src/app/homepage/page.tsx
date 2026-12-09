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
        <>
          <button
            type="button"
            onClick={() => setView('console')}
            className="fixed right-5 top-5 z-[120] rounded-full border px-4 py-2 text-[10px] font-display font-700 uppercase tracking-[0.14em]"
            style={{ color: 'var(--fg-muted)', borderColor: 'var(--border-hover)', background: 'var(--bg-card)' }}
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
        </>
      )}
    </>
  );
}
