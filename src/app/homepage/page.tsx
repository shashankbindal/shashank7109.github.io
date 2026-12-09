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
  const [view, setView] = useState<'choose' | 'console' | 'clean'>('choose');

  useEffect(() => {
    const theme = view === 'clean' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [view]);

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      {view === 'choose' ? (
        <main id="main-content" className="relative grid min-h-screen place-items-center overflow-hidden bg-[#d8d1c6] px-4 py-10 text-[#283052]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,.92),transparent_42%),linear-gradient(145deg,rgba(255,255,255,.18),transparent_55%)]" aria-hidden="true" />
          <section className="relative z-10 w-full max-w-4xl rounded-[2rem] border border-[#a9a2aa] bg-[#f5f1e9]/95 p-5 shadow-[0_12px_0_#aaa298,0_30px_70px_rgba(48,45,55,.28),inset_0_1px_rgba(255,255,255,.9)] sm:p-9" aria-labelledby="view-title">
            <div className="mb-8 flex items-center justify-center gap-3 text-center sm:mb-10">
              <img src="/assets/images/shashank-mark.png" alt="" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
              <div className="text-left">
                <p className="font-pixel text-xs uppercase tracking-[0.2em] text-[#69708b]">Shashank Bindal</p>
                <h1 id="view-title" className="mt-1 font-pixel text-2xl font-700 uppercase tracking-[0.08em] sm:text-4xl">Choose your view</h1>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <button
                type="button"
                onClick={() => setView('console')}
                className="group min-h-[240px] rounded-2xl border-2 border-[#34487d] bg-[#5576c8] p-6 text-left text-white shadow-[0_8px_0_#30436f,0_18px_28px_rgba(43,55,91,.3),inset_0_2px_rgba(255,255,255,.22)] transition-[translate,box-shadow,filter] hover:brightness-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#5576c8] active:translate-y-1 active:shadow-[0_3px_0_#30436f,0_8px_14px_rgba(43,55,91,.25)]"
              >
                <span className="mb-8 grid h-14 w-20 grid-cols-3 place-items-center rounded-xl border-2 border-white/45 bg-[#2d315d] font-pixel text-lg shadow-[0_4px_0_#1c2245]" aria-hidden="true">▲ A</span>
                <span className="block font-pixel text-2xl font-700 uppercase tracking-[0.08em] sm:text-3xl">Gamified console</span>
                <span className="mt-3 block text-sm font-500 leading-relaxed text-white/90 sm:text-base">Playful controller navigation, sounds and animated game screen.</span>
                <span className="mt-6 inline-block font-pixel text-xs uppercase tracking-[0.18em]">Start game →</span>
              </button>

              <button
                type="button"
                onClick={() => setView('clean')}
                className="group min-h-[240px] rounded-2xl border-2 border-[#aaa3b4] bg-[#fffdf7] p-6 text-left text-[#283052] shadow-[0_8px_0_#b8b0a6,0_18px_28px_rgba(52,48,58,.2),inset_0_2px_rgba(255,255,255,.95)] transition-[translate,box-shadow,filter] hover:brightness-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#5576c8] active:translate-y-1 active:shadow-[0_3px_0_#b8b0a6,0_8px_14px_rgba(52,48,58,.16)]"
              >
                <span className="mb-8 flex h-14 w-20 flex-col justify-center gap-2 rounded-xl border-2 border-[#78809b] bg-[#edf0f7] px-3 shadow-[0_4px_0_#b8bdca]" aria-hidden="true"><i className="h-1.5 rounded bg-[#5576c8]" /><i className="h-1.5 w-4/5 rounded bg-[#929ab4]" /><i className="h-1.5 w-3/5 rounded bg-[#929ab4]" /></span>
                <span className="block font-pixel text-2xl font-700 uppercase tracking-[0.08em] sm:text-3xl">Clean portfolio</span>
                <span className="mt-3 block text-sm font-500 leading-relaxed text-[#5b6075] sm:text-base">Classic scrolling layout for quick reading, résumé and contact.</span>
                <span className="mt-6 inline-block font-pixel text-xs uppercase tracking-[0.18em] text-[#4967b1]">Open clean view →</span>
              </button>
            </div>
          </section>
        </main>
      ) : view === 'console' ? (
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
