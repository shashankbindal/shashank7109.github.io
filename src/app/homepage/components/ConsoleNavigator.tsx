'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { achievements, projects, workExperience } from './ProjectsSection';

/* ─── Types ─────────────────────────────────────────────────────────────── */

interface RowDetail {
  text?: string[];
  chips?: string[];
  metrics?: { value: string; label: string }[];
}

interface Row {
  id: string;
  title: string;
  meta?: string;
  href?: string;
  action?: string; // label shown for the A button on this row
  detail: RowDetail;
}

interface Category {
  key: string;
  label: string;
  rows: Row[];
}

/* ─── Data ──────────────────────────────────────────────────────────────── */

const RESUME_URL = '/assets/resume/Shashank_resume_new.pdf';

const skillGroups: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Kotlin', 'Java', 'SQL'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind', 'TanStack Query', 'ECharts', 'Recharts'] },
  { title: 'Backend', items: ['FastAPI', 'Express', 'Node.js', 'SQLAlchemy', 'Prisma', 'Alembic', 'Pydantic'] },
  { title: 'AI / ML', items: ['PyTorch', 'LangChain', 'RAG', 'AWS Bedrock', 'scikit-learn', 'SHAP', 'OCR', 'NLP'] },
  { title: 'Data & Infra', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'Redis', 'Docker', 'AWS Lambda', 'Vercel', 'Render'] },
  { title: 'Security', items: ['OAuth 2.0 + PKCE', 'JWT', 'RBAC', 'Argon2', 'Ed25519', 'SHA-256'] },
];

function buildCategories(): Category[] {
  return [
    {
      key: 'projects',
      label: 'Projects',
      rows: projects.map((p) => ({
        id: `p-${p.id}`,
        title: p.title,
        meta: p.period,
        href: p.url,
        action: 'Open',
        detail: { text: [p.subtitle, ...p.bullets], chips: p.stack },
      })),
    },
    {
      key: 'experience',
      label: 'Experience',
      rows: workExperience.map((w) => ({
        id: `w-${w.id}`,
        title: `${w.role} · ${w.company}`,
        meta: w.period,
        href: w.projectUrl,
        action: 'Open',
        detail: { text: w.bullets, chips: w.stack, metrics: w.metrics },
      })),
    },
    {
      key: 'resume',
      label: 'Resume',
      rows: [
        {
          id: 'r-view',
          title: 'View resume (PDF)',
          meta: 'Opens in a new tab',
          href: RESUME_URL,
          action: 'Open',
          detail: { text: ['The full one-page resume with education, experience, projects and achievements.'] },
        },
        {
          id: 'r-edu',
          title: 'Education',
          meta: 'RGIPT Amethi',
          detail: {
            text: ['B.Tech in Information Technology at Rajiv Gandhi Institute of Petroleum Technology (RGIPT), Amethi.'],
          },
        },
        {
          id: 'r-focus',
          title: 'Focus areas',
          meta: 'What I build',
          detail: {
            text: ['Full-stack products, applied AI systems and deep learning research, shipped end to end.'],
            chips: ['Full-Stack', 'AI Systems', 'Computer Vision', 'NLP', 'Open Source'],
          },
        },
        {
          id: 'r-status',
          title: 'Open to',
          meta: 'Internships · Research',
          detail: { text: ['Global research and engineering internships.'] },
        },
      ],
    },
    {
      key: 'achievements',
      label: 'Achievements',
      rows: achievements.map((a) => ({
        id: `a-${a.id}`,
        title: a.title,
        meta: a.category,
        detail: { text: [a.detail] },
      })),
    },
    {
      key: 'skills',
      label: 'Skills',
      rows: skillGroups.map((g) => ({
        id: `s-${g.title}`,
        title: g.title,
        meta: `${g.items.length} skills`,
        detail: { chips: g.items },
      })),
    },
    {
      key: 'contact',
      label: 'Contact',
      rows: [
        {
          id: 'c-mail',
          title: 'Email',
          meta: 'bindalshashank.89@gmail.com',
          href: 'mailto:bindalshashank.89@gmail.com',
          action: 'Write',
          detail: { text: ['Best way to reach me for internships, research and collaborations.'] },
        },
        {
          id: 'c-li',
          title: 'LinkedIn',
          meta: '/in/shashankbindal07',
          href: 'https://linkedin.com/in/shashankbindal07',
          action: 'Open',
          detail: { text: ['Professional profile and experience.'] },
        },
        {
          id: 'c-gh',
          title: 'GitHub',
          meta: '/shashankbindal',
          href: 'https://github.com/shashankbindal',
          action: 'Open',
          detail: { text: ['Source code for the projects listed here.'] },
        },
        {
          id: 'c-x',
          title: 'Twitter / X',
          meta: '@isshshank',
          href: 'https://twitter.com/isshshank',
          action: 'Open',
          detail: { text: ['Thoughts and builds.'] },
        },
      ],
    },
    {
      key: 'blog',
      label: 'Blog',
      rows: [
        {
          id: 'b-1',
          title: 'The engineering student who got tired of waiting to build something real',
          meta: 'April 2026',
          href: '/blog/engineering-student-waiting-to-build',
          action: 'Read',
          detail: { text: ['On the words that stop you, the words that keep you going, and building something people use.'] },
        },
        {
          id: 'b-2',
          title: "I promised myself I wouldn't go home this summer.",
          meta: 'May 2025',
          href: '/blog/summer-promise',
          action: 'Read',
          detail: { text: ['On chasing internships, getting humbled by silence, and the gap between ambition and reality.'] },
        },
      ],
    },
  ];
}

/* ─── Small presentational pieces ───────────────────────────────────────── */

type Btn = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'x' | 'y' | 'home' | 'start';

function PadButton({
  label,
  aria,
  onPress,
  className = '',
  style,
}: {
  label: React.ReactNode;
  aria: string;
  onPress: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      aria-label={aria}
      onClick={(e) => {
        e.stopPropagation();
        onPress();
      }}
      className={`flex items-center justify-center select-none transition-transform active:scale-90 ${className}`}
      style={style}
    >
      {label}
    </button>
  );
}

function Stick({ ring, size = 88 }: { ring: string; size?: number }) {
  const inner = Math.round(size * 0.7);
  return (
    <div
      aria-hidden="true"
      className="rounded-full flex items-center justify-center"
      style={{ width: size, height: size, background: '#1c1e22', boxShadow: `0 0 0 4px ${ring}, inset 0 2px 8px rgba(0,0,0,0.7)` }}
    >
      <div className="rounded-full" style={{ width: inner, height: inner, background: '#2a2d32', boxShadow: 'inset 0 2px 5px rgba(255,255,255,0.08)' }} />
    </div>
  );
}

function SpeakerGrille({ light }: { light: boolean }) {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((bar) => (
        <span key={bar} className="h-10 w-1.5 rotate-45 rounded-full" style={{ background: light ? '#a9a39a' : '#17181b' }} />
      ))}
    </div>
  );
}

const joyBody: React.CSSProperties = {
  background: 'linear-gradient(160deg, #34373c 0%, #25272b 100%)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 30px rgba(0,0,0,0.5)',
};

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function ConsoleNavigator({ onOpenCleanView }: { onOpenCleanView?: () => void }) {
  const router = useRouter();
  const categories = useMemo(buildCategories, []);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [started, setStarted] = useState(false);
  const [booting, setBooting] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundRef = useRef<AudioContext | null>(null);
  const [c, setC] = useState(0);
  const [r, setR] = useState(0);
  const [focus, setFocus] = useState<'menu' | 'list'>('menu');
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cat = categories[c];
  const row = cat.rows[Math.min(r, cat.rows.length - 1)];

  const playSound = useCallback((kind: 'move' | 'select' | 'start') => {
    if (!soundEnabled || typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = soundRef.current ?? new AudioContextClass();
    soundRef.current = context;
    if (context.state === 'suspended') void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    const frequency = kind === 'start' ? 392 : kind === 'select' ? 520 : 260;
    oscillator.type = kind === 'start' ? 'square' : 'triangle';
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(kind === 'start' ? 784 : frequency * 0.72, now + (kind === 'start' ? 0.18 : 0.07));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(kind === 'start' ? 0.09 : 0.045, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'start' ? 0.24 : 0.1));
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + (kind === 'start' ? 0.25 : 0.11));
  }, [soundEnabled]);

  // Keep the selected row visible inside the screen without scrolling the page.
  useEffect(() => {
    const el = rowRefs.current[r];
    const box = listRef.current;
    if (!el || !box) return;
    const top = el.offsetTop - 8;
    const bottom = el.offsetTop + el.offsetHeight + 8;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, bottom - box.clientHeight);
  }, [r, c, focus]);

  const openRow = useCallback(
    (target: Row) => {
      if (!target.href) return;
      if (target.href.startsWith('/') && !target.href.startsWith('/assets')) router.push(target.href);
      else if (target.href.startsWith('mailto:') || target.href.startsWith('tel:')) window.location.href = target.href;
      else window.open(target.href, '_blank', 'noopener,noreferrer');
    },
    [router]
  );

  const press = useCallback(
    (btn: Btn) => {
      const soundKind = btn === 'start' ? 'start' : ['a', 'b', 'x', 'y', 'home'].includes(btn) ? 'select' : 'move';
      playSound(soundKind);
      switch (btn) {
        case 'up':
          if (focus === 'menu') {
            setC((v) => Math.max(0, v - 1));
            setR(0);
          } else setR((v) => Math.max(0, v - 1));
          break;
        case 'down':
          if (focus === 'menu') {
            setC((v) => Math.min(categories.length - 1, v + 1));
            setR(0);
          } else setR((v) => Math.min(cat.rows.length - 1, v + 1));
          break;
        case 'right':
          setFocus('list');
          break;
        case 'left':
        case 'b':
          setFocus('menu');
          break;
        case 'a':
          if (focus === 'menu') setFocus('list');
          else openRow(row);
          break;
        case 'x':
          setC((v) => (v + 1) % categories.length);
          setR(0);
          break;
        case 'y':
          setC((v) => (v - 1 + categories.length) % categories.length);
          setR(0);
          break;
        case 'home':
          setC(0);
          setR(0);
          setFocus('menu');
          break;
        case 'start':
          if (!started && !booting) {
            setBooting(true);
            window.setTimeout(() => {
              setStarted(true);
              setBooting(false);
            }, 850);
          }
          break;
      }
    },
    [focus, cat.rows.length, categories.length, row, openRow, started, booting, playSound]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map: Record<string, Btn> = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
      Enter: 'a',
      ' ': 'a',
      Escape: 'b',
      Backspace: 'b',
      PageDown: 'x',
      PageUp: 'y',
      Home: 'home',
      s: 'start',
      S: 'start',
    };
    const btn = map[e.key];
    if (!btn) return;
    e.preventDefault();
    press(btn);
  };

  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  };

  const light = theme === 'light';
  const accent = light ? '#8e174b' : '#c8ff00';
  const accentText = light ? '#f7f2e8' : '#11130b';
  const panelBg = light ? '#e5e0d4' : '#171b0c';
  const rowBg = light ? '#f2eee4' : '#232522';
  const shellBg = light ? '#d8d3c7' : '#08090a';
  const text = light ? '#1e2749' : 'var(--fg)';
  const muted = light ? '#69708b' : 'var(--fg-muted)';

  return (
    <section id="navigator" className="relative min-h-screen overflow-x-hidden px-2 pb-5 pt-24 sm:px-4 sm:py-8 md:px-8 lg:px-12" aria-label="Portfolio console navigator" style={{ background: shellBg, transition: 'background 0.35s ease' }}>
      <div className="absolute right-4 top-4 z-20 flex flex-wrap justify-end gap-2 sm:right-8 sm:top-7">
        {onOpenCleanView && (
          <button
            type="button"
            onClick={onOpenCleanView}
            className="rounded-full border px-3 py-1.5 text-[10px] font-display font-700 uppercase tracking-[0.16em]"
            style={{ borderColor: light ? '#9c95a7' : '#41464d', color: light ? '#1e2749' : '#c8ff00', background: light ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)' }}
          >
            Clean view
          </button>
        )}
        <button
          type="button"
          onClick={() => setSoundEnabled((value) => !value)}
          className="rounded-full border px-3 py-1.5 text-[10px] font-display font-700 uppercase tracking-[0.16em]"
          style={{ borderColor: light ? '#9c95a7' : '#41464d', color: light ? '#1e2749' : '#c8ff00', background: light ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)' }}
        >
          {soundEnabled ? 'Sound on' : 'Sound off'}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border px-3 py-1.5 text-[10px] font-display font-700 uppercase tracking-[0.16em] transition-colors"
          style={{ borderColor: light ? '#9c95a7' : '#41464d', color: light ? '#1e2749' : '#c8ff00', background: light ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)' }}
          aria-label={`Switch to ${light ? 'dark' : 'light'} theme`}
        >
          {light ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-[1540px] items-center" style={{ perspective: '1600px' }}>
        <div
          tabIndex={0}
          role="application"
          aria-label="Portfolio console. Arrow keys to move, Enter to open, Escape to go back."
          onKeyDown={onKeyDown}
          className="flex w-full items-stretch justify-center rounded-[32px] outline-none focus-visible:ring-2"
          style={{ ['--tw-ring-color' as string]: accent, background: light ? '#ede8dd' : '#111214', padding: '0.5rem', boxShadow: light ? '0 32px 65px rgba(78,63,42,0.28), inset 0 0 0 1px #c8c0b1' : '0 34px 90px rgba(0,0,0,0.72), inset 0 0 0 1px #292c31' }}
        >
          {/* Left Joy-Con */}
          <div className="hidden md:flex w-[200px] shrink-0 flex-col items-center justify-between rounded-l-[38px] border border-r-0 py-10" style={{ ...joyBody, borderColor: light ? '#bbb4a8' : '#3b3e43', background: light ? 'linear-gradient(160deg, #f3efe6 0%, #d8d2c7 100%)' : joyBody.background }}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <Stick ring={light ? '#c4b9a6' : '#27d3e6'} size={94} />
            <div className="relative h-[124px] w-[124px]">
              <PadButton aria="Up" label="▲" onPress={() => press('up')} className="absolute left-1/2 top-0 h-10 w-10 -translate-x-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Down" label="▼" onPress={() => press('down')} className="absolute bottom-0 left-1/2 h-10 w-10 -translate-x-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Left" label="◀" onPress={() => press('left')} className="absolute left-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Right" label="▶" onPress={() => press('right')} className="absolute right-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
            </div>
            <span className="text-[9px] font-display uppercase tracking-[0.24em]" style={{ color: light ? '#696270' : '#858b95' }}>D-pad</span>
            <div className="h-6 w-6 rounded-sm" style={{ background: '#17181b' }} aria-hidden="true" />
          </div>

          {/* Screen */}
          <div
            className="min-w-0 flex-1 bg-[#090a0b] p-2 sm:p-3 md:p-4"
            style={{ background: light ? '#3e3a46' : '#090a0b', boxShadow: light ? 'inset 0 0 0 2px #c5bdaf' : 'inset 0 0 0 2px #1a1c1f' }}
          >
            <div
              className="relative rounded-md overflow-hidden"
              style={{
                background: light ? 'linear-gradient(180deg, #f7f2e8 0%, #e9e1d2 100%)' : 'linear-gradient(180deg, #20250f 0%, #10150a 100%)',
                border: `3px solid ${accent}`,
                boxShadow: light ? '0 0 0 7px #d3cbbb, inset 0 0 30px rgba(142,23,75,0.05)' : '0 0 0 7px #252a14, inset 0 0 30px rgba(200,255,0,0.04)',
              }}
            >
              {/* Title tab */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10">
                <div
                  className="px-7 py-2 text-xs md:text-sm font-display font-800 uppercase tracking-[0.22em] border-2"
                  style={{ background: accent, color: accentText, borderColor: light ? '#46142d' : '#11130b', boxShadow: `0 3px 0 ${light ? '#46142d' : '#11130b'}`, fontFamily: light ? "'Courier Prime', monospace" : undefined }}
                >
                  Portfolio
                </div>
              </div>

              <div className="absolute left-4 top-3 z-10 text-[8px] font-display uppercase tracking-[0.25em]" style={{ color: light ? '#8e174b' : '#c8ff00' }}>
                SHASHANK / PORTFOLIO
              </div>
              <div className="absolute right-4 top-3 z-10 text-[8px] font-display uppercase tracking-[0.18em]" style={{ color: light ? '#69708b' : '#8d966e' }}>
                BATTERY 100%
              </div>

              <div className="relative flex h-[500px] pt-12 sm:h-[560px] md:h-[600px]">
                {!started && (
                  <div className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-500 ${booting ? 'opacity-0' : 'opacity-100'}`} style={{ background: light ? 'rgba(231,224,211,0.97)' : 'rgba(16,21,10,0.97)' }}>
                    <div className="flex flex-col items-center gap-5 text-center">
                      <div className="text-[clamp(1.1rem,3vw,2rem)] font-display font-800 uppercase tracking-[0.22em]" style={{ color: text }}>Shashank OS</div>
                      <div className="text-[10px] font-display uppercase tracking-[0.3em]" style={{ color: muted }}>Portfolio cartridge ready</div>
                      <button type="button" onClick={() => press('start')} className="rounded-full px-7 py-3 text-xs font-display font-800 uppercase tracking-[0.2em] transition-transform hover:scale-105 active:scale-95" style={{ background: accent, color: accentText, boxShadow: `0 5px 0 ${light ? '#46142d' : '#11130b'}` }}>
                        Press Start
                      </button>
                      <div className="text-[9px] font-display uppercase tracking-[0.18em]" style={{ color: muted }}>S key / START button</div>
                    </div>
                  </div>
                )}
                {/* Menu */}
                <nav className="w-[36%] shrink-0 flex flex-col gap-2 border-r p-2 sm:w-[29%] sm:p-3" style={{ background: panelBg, borderColor: light ? '#c8c0b1' : '#353b20' }} aria-label="Sections">
                  {categories.map((item, i) => {
                    const selected = i === c;
                    const isLast = i === categories.length - 1;
                    return (
                      <React.Fragment key={item.key}>
                        {isLast && <div className="flex-1" />}
                        <button
                          type="button"
                          onClick={() => {
                            setC(i);
                            setR(0);
                            setFocus('menu');
                          }}
                          aria-current={selected}
                          className="flex items-center justify-between text-left px-3 py-3 font-display font-600 text-xs md:text-sm transition-colors"
                          style={{
                            background: selected ? (focus === 'menu' ? accent : (light ? '#bcaac0' : '#53691a')) : rowBg,
                            color: selected && focus === 'menu' ? accentText : text,
                            clipPath: selected ? 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)' : undefined,
                          }}
                        >
                          <span>{item.label}</span>
                          <span className="text-[10px] opacity-70">{item.rows.length}</span>
                        </button>
                      </React.Fragment>
                    );
                  })}
                </nav>

                {/* Rows */}
                <div ref={listRef} className="flex-1 min-w-0 overflow-y-auto p-2 md:p-3 flex flex-col gap-2 relative" role="list" aria-label={`${cat.label} list`}>
                  {cat.rows.map((item, i) => {
                    const selected = i === r;
                    const active = selected && focus === 'list';
                    return (
                      <div
                        key={item.id}
                        ref={(el) => {
                          rowRefs.current[i] = el;
                        }}
                        role="listitem"
                        onClick={() => {
                          if (selected && focus === 'list') openRow(item);
                          else {
                            setR(i);
                            setFocus('list');
                          }
                        }}
                        className="cursor-pointer transition-colors"
                        style={{
                          background: selected ? (light ? '#ebe4d6' : '#27320e') : rowBg,
                          border: `2px solid ${active ? accent : 'transparent'}`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                          <span
                            className="px-3 py-1 font-display italic font-600 text-xs md:text-sm"
                            style={{
                              background: active ? accent : 'transparent',
                              color: active ? accentText : text,
                            }}
                          >
                            {item.title}
                            {active && <span aria-hidden="true" className="ml-2 inline-block animate-pulse" style={{ color: accent }}>▋</span>}
                          </span>
                          {item.meta && (
                            <span className="hidden sm:block text-[10px] uppercase tracking-[0.12em] shrink-0" style={{ color: muted }}>
                              {item.meta}
                            </span>
                          )}
                        </div>

                        {selected && (
                          <div className="px-4 pb-4 pt-1 text-xs md:text-[13px] leading-6" style={{ color: muted }}>
                            {item.detail.metrics && (
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                                {item.detail.metrics.map((m) => (
                                  <div key={m.label}>
                                     <div className="font-display font-800 text-base" style={{ color: accent }}>
                                      {m.value}
                                    </div>
                                    <div className="text-[9px] uppercase tracking-[0.12em]">{m.label}</div>
                                  </div>
                                ))}
                              </div>
                            )}
                            {item.detail.text?.map((t, k) => (
                              <p key={k} className={k === 0 ? 'mb-2' : 'mb-1.5'} style={{ color: k === 0 && item.detail.text!.length > 1 ? text : undefined }}>
                                {t}
                              </p>
                            ))}
                            {item.detail.chips && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {item.detail.chips.map((chip) => (
                                  <span
                                    key={chip}
                                    className="px-2 py-0.5 text-[10px]"
                                    style={{ background: 'color-mix(in srgb, var(--fg) 8%, transparent)', color: 'var(--fg)' }}
                                  >
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            )}
                            {item.href && (
                               <div className="mt-3 text-[10px] font-display font-600 uppercase tracking-[0.14em]" style={{ color: accent }}>
                                {focus === 'list' ? 'Press A or click again' : 'Select this list'} to {item.action?.toLowerCase() ?? 'open'} ↗
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hint bar */}
              <div
                className="flex items-center justify-between gap-3 px-3 py-2 text-[10px] uppercase tracking-[0.12em] font-display"
                style={{ background: panelBg, color: muted, borderTop: `1px solid ${light ? '#c8c0b1' : '#353b20'}` }}
              >
                <span>
                  {cat.label} · {Math.min(r, cat.rows.length - 1) + 1}/{cat.rows.length}
                </span>
                <span className="flex gap-3">
                  <span>▲▼ Select</span>
                  <span>A {focus === 'menu' ? 'Enter' : row.action ?? 'Open'}</span>
                  <span>B Back</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Joy-Con */}
          <div className="hidden md:flex w-[200px] shrink-0 flex-col items-center justify-between rounded-r-[38px] border border-l-0 py-10" style={{ ...joyBody, borderColor: light ? '#bbb4a8' : '#3b3e43', background: light ? 'linear-gradient(160deg, #f3efe6 0%, #d8d2c7 100%)' : joyBody.background }}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <div className="relative h-[136px] w-[136px]">
              <PadButton aria="X: next section" label="X" onPress={() => press('x')} className="absolute left-1/2 top-0 h-12 w-12 -translate-x-1/2 rounded-full text-sm font-700" style={{ background: light ? '#a9285b' : '#17181b', color: '#fff' }} />
              <PadButton aria="B: back" label="B" onPress={() => press('b')} className="absolute bottom-0 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full text-sm font-700" style={{ background: light ? '#a9285b' : '#17181b', color: '#fff' }} />
              <PadButton aria="Y: previous section" label="Y" onPress={() => press('y')} className="absolute left-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full text-sm font-700" style={{ background: light ? '#a9285b' : '#17181b', color: '#fff' }} />
              <PadButton aria="A: select" label="A" onPress={() => press('a')} className="absolute right-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full text-sm font-700" style={{ background: accent, color: accentText }} />
            </div>
            <span className="text-[9px] font-display uppercase tracking-[0.24em]" style={{ color: light ? '#696270' : '#858b95' }}>Action</span>
            <Stick ring={light ? '#c4b9a6' : '#ff4d5a'} size={94} />
            <div className="flex items-end gap-4">
              <div className="flex flex-col items-center gap-1"><div className="h-2 w-12 rounded-full" style={{ background: light ? '#9f988c' : '#17181b' }} /><span className="text-[8px] font-display uppercase tracking-[0.12em]" style={{ color: light ? '#696270' : '#858b95' }}>Select</span></div>
              <PadButton aria="Start portfolio" label={<><div className="h-2 w-12 rounded-full" style={{ background: light ? '#9f988c' : '#17181b' }} /><span className="text-[8px] font-display uppercase tracking-[0.12em]">Start</span></>} onPress={() => press('start')} className="flex flex-col items-center gap-1" style={{ color: light ? '#696270' : '#858b95' }} />
            </div>
            <SpeakerGrille light={light} />
            <PadButton aria="Home" label="⌂" onPress={() => press('home')} className="w-7 h-7 rounded-full text-sm" style={{ background: '#17181b', color: '#c9cdd3' }} />
          </div>
        </div>

        {/* Touch controls for small screens, where the Joy-Cons are hidden */}
        <div className="md:hidden mt-4 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            {(['left', 'up', 'down', 'right'] as const).map((d) => (
              <PadButton
                key={d}
                aria={d}
                label={{ left: '◀', up: '▲', down: '▼', right: '▶' }[d]}
                onPress={() => press(d)}
                className="w-11 h-11 rounded-lg text-sm"
                style={{ background: light ? '#2a2d31' : '#25272b', color: '#c9cdd3' }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <PadButton aria="B: back" label="B" onPress={() => press('b')} className="w-11 h-11 rounded-full text-sm font-700" style={{ background: light ? '#a9285b' : '#25272b', color: '#fff' }} />
            <PadButton aria="A: select" label="A" onPress={() => press('a')} className="w-11 h-11 rounded-full text-sm font-700" style={{ background: accent, color: accentText }} />
          </div>
        </div>
      </div>
    </section>
  );
}
