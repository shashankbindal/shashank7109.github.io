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

type Btn = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'x' | 'y' | 'home';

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

function Stick({ ring }: { ring: string }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-full flex items-center justify-center"
      style={{ width: 74, height: 74, background: '#1c1e22', boxShadow: `0 0 0 3px ${ring}, inset 0 2px 6px rgba(0,0,0,0.7)` }}
    >
      <div className="rounded-full" style={{ width: 52, height: 52, background: '#2a2d32', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.08)' }} />
    </div>
  );
}

const joyBody: React.CSSProperties = {
  background: 'linear-gradient(160deg, #34373c 0%, #25272b 100%)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 10px 30px rgba(0,0,0,0.5)',
};

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function ConsoleNavigator() {
  const router = useRouter();
  const categories = useMemo(buildCategories, []);
  const [c, setC] = useState(0);
  const [r, setR] = useState(0);
  const [focus, setFocus] = useState<'menu' | 'list'>('menu');
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cat = categories[c];
  const row = cat.rows[Math.min(r, cat.rows.length - 1)];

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
      }
    },
    [focus, cat.rows.length, categories.length, row, openRow]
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
    };
    const btn = map[e.key];
    if (!btn) return;
    e.preventDefault();
    press(btn);
  };

  const accentText = 'var(--bg)';
  const panelBg = 'color-mix(in srgb, var(--accent) 8%, var(--bg-card))';
  const rowBg = 'color-mix(in srgb, var(--fg) 6%, var(--bg-card))';

  return (
    <section id="navigator" className="py-16 md:py-24 px-5 sm:px-8 md:px-12" aria-label="Portfolio console navigator">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-8 text-center">
          <span className="text-[10px] font-display font-600 uppercase tracking-[0.25em]" style={{ color: 'var(--fg-muted)' }}>
            Navigator
          </span>
          <h2
            className="mt-3 font-display font-800"
            style={{ color: 'var(--fg)', fontSize: 'clamp(1.6rem, 4.2vw, 3rem)', letterSpacing: '-0.03em' }}
          >
            Everything, on one screen
          </h2>
          <p className="mt-3 text-sm" style={{ color: 'var(--fg-muted)' }}>
            Click the screen, then use the arrow keys, Enter and Esc. Or just tap the buttons.
          </p>
        </div>

        {/* Console body */}
        <div
          tabIndex={0}
          role="application"
          aria-label="Portfolio console. Arrow keys to move, Enter to open, Escape to go back."
          onKeyDown={onKeyDown}
          className="flex items-stretch justify-center outline-none focus-visible:ring-2 rounded-[44px]"
          style={{ ['--tw-ring-color' as string]: 'var(--accent)' }}
        >
          {/* Left Joy-Con */}
          <div className="hidden md:flex flex-col items-center justify-between py-8 w-[150px] shrink-0 rounded-l-[44px]" style={joyBody}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <Stick ring="#27d3e6" />
            <div className="relative w-[96px] h-[96px]">
              <PadButton aria="Up" label="▲" onPress={() => press('up')} className="absolute left-1/2 top-0 -translate-x-1/2 w-8 h-8 rounded-md text-[10px]" style={{ background: '#17181b', color: '#9aa0a8' }} />
              <PadButton aria="Down" label="▼" onPress={() => press('down')} className="absolute left-1/2 bottom-0 -translate-x-1/2 w-8 h-8 rounded-md text-[10px]" style={{ background: '#17181b', color: '#9aa0a8' }} />
              <PadButton aria="Left" label="◀" onPress={() => press('left')} className="absolute top-1/2 left-0 -translate-y-1/2 w-8 h-8 rounded-md text-[10px]" style={{ background: '#17181b', color: '#9aa0a8' }} />
              <PadButton aria="Right" label="▶" onPress={() => press('right')} className="absolute top-1/2 right-0 -translate-y-1/2 w-8 h-8 rounded-md text-[10px]" style={{ background: '#17181b', color: '#9aa0a8' }} />
            </div>
            <div className="h-6 w-6 rounded-sm" style={{ background: '#17181b' }} aria-hidden="true" />
          </div>

          {/* Screen */}
          <div
            className="flex-1 min-w-0 p-3 md:p-4 md:rounded-none rounded-[32px]"
            style={{ background: '#0b0c0e', boxShadow: '0 0 0 2px #1a1c1f, 0 20px 60px rgba(0,0,0,0.55)' }}
          >
            <div
              className="relative rounded-md overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, color-mix(in srgb, var(--accent) 10%, var(--bg)) 0%, var(--bg) 100%)',
                border: '1px solid var(--border-hover)',
              }}
            >
              {/* Title tab */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10">
                <div
                  className="px-6 py-1.5 text-xs md:text-sm font-display font-700 uppercase tracking-[0.2em] border-2"
                  style={{ background: 'var(--accent)', color: accentText, borderColor: 'var(--fg)' }}
                >
                  Portfolio
                </div>
              </div>

              <div className="flex h-[440px] md:h-[470px] pt-11">
                {/* Menu */}
                <nav className="w-[38%] sm:w-[30%] shrink-0 flex flex-col gap-2 p-2 md:p-3" style={{ background: panelBg }} aria-label="Sections">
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
                          className="flex items-center justify-between text-left px-3 py-2.5 font-display font-600 text-xs md:text-sm transition-colors"
                          style={{
                            background: selected ? (focus === 'menu' ? 'var(--accent)' : 'color-mix(in srgb, var(--accent) 45%, var(--bg-card))') : rowBg,
                            color: selected && focus === 'menu' ? accentText : 'var(--fg)',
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
                          background: selected ? 'color-mix(in srgb, var(--accent) 12%, var(--bg-card))' : rowBg,
                          border: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                          <span
                            className="px-3 py-1 font-display italic font-600 text-xs md:text-sm"
                            style={{
                              background: active ? 'var(--accent)' : 'transparent',
                              color: active ? accentText : 'var(--fg)',
                            }}
                          >
                            {item.title}
                          </span>
                          {item.meta && (
                            <span className="hidden sm:block text-[10px] uppercase tracking-[0.12em] shrink-0" style={{ color: 'var(--fg-muted)' }}>
                              {item.meta}
                            </span>
                          )}
                        </div>

                        {selected && (
                          <div className="px-4 pb-4 pt-1 text-xs md:text-[13px] leading-6" style={{ color: 'var(--fg-muted)' }}>
                            {item.detail.metrics && (
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                                {item.detail.metrics.map((m) => (
                                  <div key={m.label}>
                                    <div className="font-display font-800 text-base" style={{ color: 'var(--accent)' }}>
                                      {m.value}
                                    </div>
                                    <div className="text-[9px] uppercase tracking-[0.12em]">{m.label}</div>
                                  </div>
                                ))}
                              </div>
                            )}
                            {item.detail.text?.map((t, k) => (
                              <p key={k} className={k === 0 ? 'mb-2' : 'mb-1.5'} style={{ color: k === 0 && item.detail.text!.length > 1 ? 'var(--fg)' : undefined }}>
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
                              <div className="mt-3 text-[10px] font-display font-600 uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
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
                style={{ background: panelBg, color: 'var(--fg-muted)', borderTop: '1px solid var(--border)' }}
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
          <div className="hidden md:flex flex-col items-center justify-between py-8 w-[150px] shrink-0 rounded-r-[44px]" style={joyBody}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <div className="relative w-[104px] h-[104px]">
              <PadButton aria="X: next section" label="X" onPress={() => press('x')} className="absolute left-1/2 top-0 -translate-x-1/2 w-9 h-9 rounded-full text-xs font-700" style={{ background: '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="B: back" label="B" onPress={() => press('b')} className="absolute left-1/2 bottom-0 -translate-x-1/2 w-9 h-9 rounded-full text-xs font-700" style={{ background: '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Y: previous section" label="Y" onPress={() => press('y')} className="absolute top-1/2 left-0 -translate-y-1/2 w-9 h-9 rounded-full text-xs font-700" style={{ background: '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="A: select" label="A" onPress={() => press('a')} className="absolute top-1/2 right-0 -translate-y-1/2 w-9 h-9 rounded-full text-xs font-700" style={{ background: 'var(--accent)', color: accentText }} />
            </div>
            <Stick ring="#ff4d5a" />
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
                style={{ background: '#25272b', color: '#c9cdd3' }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <PadButton aria="B: back" label="B" onPress={() => press('b')} className="w-11 h-11 rounded-full text-sm font-700" style={{ background: '#25272b', color: '#c9cdd3' }} />
            <PadButton aria="A: select" label="A" onPress={() => press('a')} className="w-11 h-11 rounded-full text-sm font-700" style={{ background: 'var(--accent)', color: accentText }} />
          </div>
        </div>
      </div>
    </section>
  );
}
