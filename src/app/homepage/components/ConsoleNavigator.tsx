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
  const researchRoles = workExperience.filter((item) => item.role.toLowerCase().includes('research'));
  const engineeringRoles = workExperience.filter((item) => !item.role.toLowerCase().includes('research'));
  const researchProjects = projects.filter((item) => item.id === 7);
  const productProjects = projects.filter((item) => item.id !== 7);

  return [
    {
      key: 'profile',
      label: 'Profile',
      rows: [
        {
          id: 'profile-role',
          title: 'Shashank Bindal',
          meta: 'Full-Stack + AI',
          detail: { text: ['Full-stack products · AI systems · developer tools.'], chips: ['Next.js', 'FastAPI', 'Python'] },
        },
        {
          id: 'profile-study',
          title: 'B.Tech Information Technology',
          meta: 'RGIPT',
          detail: { text: ['Research and product engineering.'] },
        },
        {
          id: 'profile-resume',
          title: 'Resume',
          meta: 'PDF',
          href: RESUME_URL,
          action: 'Open',
          detail: {},
        },
      ],
    },
    {
      key: 'projects',
      label: 'Projects',
      rows: productProjects.map((p) => ({
        id: `p-${p.id}`,
        title: p.title,
        meta: p.period,
        href: p.url,
        action: 'Open',
        detail: { text: [p.subtitle], chips: p.stack.slice(0, 3) },
      })),
    },
    {
      key: 'research',
      label: 'Research',
      rows: [
        ...researchRoles.map((w) => ({
          id: `research-role-${w.id}`,
          title: `${w.company}`,
          meta: w.role,
          href: w.projectUrl,
          action: 'Open',
          detail: { text: [w.projectName], chips: w.stack.slice(0, 3) },
        })),
        ...researchProjects.map((p) => ({
          id: `research-project-${p.id}`,
          title: p.title,
          meta: p.period,
          href: p.url,
          action: 'Open',
          detail: { text: [p.subtitle], chips: p.stack.slice(0, 3) },
        })),
      ],
    },
    {
      key: 'experience',
      label: 'Experience',
      rows: engineeringRoles.map((w) => ({
        id: `w-${w.id}`,
        title: `${w.role} · ${w.company}`,
        meta: w.period,
        href: w.projectUrl,
        action: 'Open',
        detail: { text: [w.projectName], chips: w.stack.slice(0, 3) },
      })),
    },
    {
      key: 'achievements',
      label: 'Achievements',
      rows: achievements.map((a) => ({
        id: `a-${a.id}`,
        title: a.title,
        meta: a.category,
        detail: {},
      })),
    },
    {
      key: 'skills',
      label: 'Skills',
      rows: skillGroups.map((g) => ({
        id: `s-${g.title}`,
        title: g.title,
        meta: `${g.items.length} skills`,
        detail: { chips: g.items.slice(0, 5) },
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
          detail: {},
        },
        {
          id: 'c-li',
          title: 'LinkedIn',
          meta: '/in/shashankbindal07',
          href: 'https://linkedin.com/in/shashankbindal07',
          action: 'Open',
          detail: {},
        },
        {
          id: 'c-gh',
          title: 'GitHub',
          meta: '/shashankbindal',
          href: 'https://github.com/shashankbindal',
          action: 'Open',
          detail: {},
        },
        {
          id: 'c-x',
          title: 'Twitter / X',
          meta: '@isshshank',
          href: 'https://twitter.com/isshshank',
          action: 'Open',
          detail: {},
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
          detail: {},
        },
        {
          id: 'b-2',
          title: "I promised myself I wouldn't go home this summer.",
          meta: 'May 2025',
          href: '/blog/summer-promise',
          action: 'Read',
          detail: {},
        },
      ],
    },
  ];
}

/* ─── Small presentational pieces ───────────────────────────────────────── */

type Btn = 'up' | 'down' | 'left' | 'right' | 'a' | 'b' | 'x' | 'y' | 'home' | 'start' | 'power';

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
      className={`pad3d flex items-center justify-center select-none ${className}`}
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
  const [powered, setPowered] = useState(true);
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

  const playSound = useCallback((kind: 'move' | 'select' | 'back' | 'start') => {
    if (!soundEnabled || typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = soundRef.current ?? new AudioContextClass();
    soundRef.current = context;
    if (context.state === 'suspended') void context.resume();
    const now = context.currentTime;
    const notes = kind === 'start'
      ? [[261.63, 0, 0.16], [329.63, 0.12, 0.17], [392, 0.24, 0.2], [523.25, 0.38, 0.34]]
      : kind === 'select'
        ? [[523.25, 0, 0.08], [783.99, 0.055, 0.12]]
        : kind === 'back'
          ? [[220, 0, 0.09], [146.83, 0.05, 0.12]]
          : [[330, 0, 0.055]];

    notes.forEach(([frequency, delay, duration], index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startAt = now + delay;
      oscillator.type = kind === 'start' || kind === 'select' ? 'square' : 'triangle';
      oscillator.frequency.setValueAtTime(frequency, startAt);
      if (kind === 'move') oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.82, startAt + duration);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(kind === 'start' ? 0.14 : kind === 'move' ? 0.11 : 0.13, startAt + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + duration + 0.02);
      if (index === notes.length - 1 && kind === 'start') {
        oscillator.detune.setValueAtTime(3, startAt);
      }
    });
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
      if (btn === 'power') {
        playSound(powered ? 'back' : 'start');
        setPowered((value) => !value);
        setStarted(false);
        setBooting(false);
        return;
      }
      if (!powered) return;
      const soundKind = btn === 'start' ? 'start' : btn === 'b' || btn === 'left' ? 'back' : ['a', 'x', 'y', 'home'].includes(btn) ? 'select' : 'move';
      playSound(soundKind);
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(btn === 'start' ? 24 : 10);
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
            }, 780);
          }
          break;
      }
    },
    [focus, cat.rows.length, categories.length, row, openRow, started, booting, playSound, powered]
  );

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches('input, textarea, select, [contenteditable="true"]')) return;
      const map: Record<string, Btn> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
        Enter: started ? 'a' : 'start',
        ' ': started ? 'a' : 'start',
        Escape: 'b',
        Backspace: 'b',
        PageDown: 'x',
        PageUp: 'y',
        Home: 'home',
        h: 'home',
        H: 'home',
        s: 'start',
        S: 'start',
        p: 'power',
        P: 'power',
      };
      const btn = map[event.key];
      if (!btn) return;
      event.preventDefault();
      press(btn);
    };
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [press, started]);

  const light = true;
  const accent = '#5576c8';
  const accentText = '#fffaf4';
  const panelBg = 'rgba(246,244,236,.94)';
  const rowBg = 'rgba(255,253,247,.93)';
  const shellBg = '#d2cbc0';
  const text = '#2e3150';
  const muted = '#686c7f';

  return (
    <section id="navigator" className="console-stage relative min-h-screen overflow-x-hidden px-2 pb-5 pt-3 sm:px-4 sm:py-6 lg:px-8 xl:px-12" aria-label="Portfolio console navigator" style={{ background: shellBg }}>
      <nav
        className="relative z-30 mx-auto mb-7 flex w-full max-w-[1540px] items-center justify-between gap-3 rounded-2xl border px-2.5 py-2 sm:px-4"
        aria-label="Console utilities"
        style={{ borderColor: light ? 'rgba(72,62,72,.22)' : '#30352a', background: light ? 'rgba(244,240,232,.96)' : 'rgba(12,14,12,.96)', boxShadow: light ? '0 8px 24px rgba(65,51,43,.12)' : '0 8px 24px rgba(0,0,0,.28)' }}
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <img src="/assets/images/shashank-mark.png" alt="" className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9" />
          <div className="hidden min-w-0 min-[430px]:block">
            <div className="truncate font-display text-base font-900 uppercase tracking-[0.16em] sm:text-xl" style={{ color: text }}>Shashank Bindal</div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {onOpenCleanView && (
            <button
              type="button"
              onClick={onOpenCleanView}
              className="grid h-8 w-8 place-items-center rounded-full border text-[11px] font-display font-900 uppercase sm:h-auto sm:w-auto sm:px-3 sm:py-1.5 sm:text-[9px] sm:tracking-[0.14em]"
              style={{ borderColor: light ? '#9c95a7' : '#41464d', color: light ? '#1e2749' : '#c8ff00', background: light ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)' }}
              aria-label="Open clean portfolio view"
            >
              <span className="sm:hidden" aria-hidden="true">◇</span><span className="hidden sm:inline">Clean view</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSoundEnabled((value) => !value)}
            className="grid h-8 w-8 place-items-center rounded-full border text-[11px] font-display font-900 uppercase sm:h-auto sm:w-auto sm:px-3 sm:py-1.5 sm:text-[9px] sm:tracking-[0.14em]"
            style={{ borderColor: light ? '#9c95a7' : '#41464d', color: light ? '#1e2749' : '#c8ff00', background: light ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)' }}
            aria-label={soundEnabled ? 'Mute console sounds' : 'Enable console sounds'}
          >
            <span className="sm:hidden" aria-hidden="true">{soundEnabled ? '♪' : '×'}</span><span className="hidden sm:inline">{soundEnabled ? 'Sound on' : 'Sound off'}</span>
          </button>
        </div>
      </nav>
      <style>{`
        .console-stage{font-family:var(--font-pixel),ui-monospace,monospace;background-image:radial-gradient(circle at 50% 10%,#f4f0e8 0,rgba(244,240,232,.76) 24%,transparent 57%),linear-gradient(145deg,#d9d2c7 0%,#c8c0b5 55%,#b8b1a8 100%),linear-gradient(135deg,rgba(255,255,255,.08) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.08) 50%,rgba(255,255,255,.08) 75%,transparent 75%);background-size:auto,auto,9px 9px}
        .console-stage .font-display{font-family:var(--font-pixel),ui-monospace,monospace}
        .console-stage *{font-style:normal!important}
        .console-stage .font-600,.console-stage .font-700,.console-stage .font-800,.console-stage .font-900{font-weight:400!important}
        .console-stage .console-menu-label{font-size:16px!important;font-weight:700!important;line-height:1.25}
        .console-stage .console-menu-count{font-size:13px!important;font-weight:700!important}
        .console-stage .console-row-title{font-size:14px!important;font-weight:700!important;line-height:1.4}
        .console-stage .console-row-meta{font-size:12px!important;font-weight:600!important;line-height:1.3}
        .console-stage .console-row-detail{font-size:13px!important;font-weight:500!important;line-height:1.65}
        .console-stage .console-chip{font-size:12px!important;font-weight:700!important;border:1px solid #98a9cf;border-radius:4px;background:#dfe7f7!important;color:#24325d!important;box-shadow:inset 0 1px rgba(255,255,255,.8)}
        .console-stage .console-hint-bar{font-size:11px!important;font-weight:600!important;line-height:1.4}
        .console-stage .console-direct-links a{font-size:10px!important;font-weight:700!important}
        body:has(.console-stage:hover) .cursor{opacity:0!important}
        .console-stage,.console-stage *{cursor:default!important}
        .console-stage button,.console-stage a,.console-stage [role="listitem"]{cursor:pointer!important}
        @media(min-width:640px){.console-stage .console-menu-label{font-size:18px!important}.console-stage .console-menu-count{font-size:14px!important}.console-stage .console-row-title{font-size:16px!important}.console-stage .console-row-detail{font-size:14px!important}.console-stage .console-hint-bar{font-size:12px!important}.console-stage .console-direct-links a{font-size:11px!important}}
        @media(min-width:1024px){.console-stage .console-menu-label{font-size:20px!important}.console-stage .console-row-title{font-size:18px!important}.console-stage .console-row-detail{font-size:15px!important}}
        .console-shell{position:relative;isolation:isolate}
        .console-shell:before{content:"SCROLL DOWN FOR RESUME & CONTACT";position:absolute;left:50%;top:-20px;transform:translateX(-50%);font:700 9px/1 var(--font-pixel),monospace;letter-spacing:.16em;color:${light ? '#5f5962' : '#7b8170'};white-space:nowrap}
        .console-shell:after{content:"";position:absolute;inset:5px;border:1px solid rgba(255,255,255,.16);border-radius:26px;pointer-events:none}
        .console-screen-bezel{position:relative}
        .console-display{contain:paint}
        .console-display:before{content:"";position:absolute;inset:0;z-index:30;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(20,16,25,.025) 0,rgba(20,16,25,.025) 1px,transparent 1px,transparent 4px),linear-gradient(110deg,rgba(255,255,255,.06),transparent 28%)}
        .console-display:after{content:"";position:absolute;inset:0;z-index:31;pointer-events:none;box-shadow:inset 0 0 42px rgba(17,14,23,.26)}
        .pad3d{border:1px solid rgba(15,18,28,.38);box-shadow:0 5px 0 rgba(0,0,0,.5),0 8px 12px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.28),inset 0 -2px 0 rgba(0,0,0,.16);transition:translate .08s ease,scale .08s ease,box-shadow .08s ease,filter .12s ease}
        .pad3d:hover{filter:brightness(1.08)}
        .pad3d:active{translate:0 4px;scale:.98;box-shadow:0 1px 0 rgba(0,0,0,.55),0 2px 4px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.12),inset 0 -1px 0 rgba(0,0,0,.2)}
        .game-ready{animation:ready-pop .78s steps(6,end) both}
        .screen-ready{animation:screen-in .42s cubic-bezier(.22,1,.36,1) both}
        .pixel-game{position:absolute;inset:0;overflow:hidden;contain:strict;background:linear-gradient(#78c8f5 0 58%,#b8e8a0 58% 70%,#65a96b 70%);image-rendering:pixelated;transition:opacity .25s ease}
        .pixel-game.is-paused .pixel-cloud,.pixel-game.is-paused .pixel-coin,.pixel-game.is-paused .pixel-hero{animation-play-state:paused}
        .pixel-game:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(35,45,78,.035) 0 1px,transparent 1px 4px)}
        .pixel-sun{position:absolute;right:12%;top:13%;width:58px;height:58px;border-radius:50%;background:#ffe48a;box-shadow:0 0 0 7px rgba(255,244,173,.32),0 0 34px rgba(255,233,125,.75)}
        .pixel-cloud{position:absolute;z-index:1;width:72px;height:20px;background:#fff8e9;border:4px solid #46537d;box-shadow:18px -14px 0 -2px #fff8e9,18px -14px 0 2px #46537d,42px -8px 0 -2px #fff8e9,42px -8px 0 2px #46537d;animation:cloud-drift 15s linear infinite}
        .pixel-cloud.one{left:8%;top:18%}.pixel-cloud.two{left:62%;top:31%;scale:.72;animation-duration:19s;animation-delay:-8s}
        .pixel-hills{position:absolute;inset:auto 0 22%;height:28%;background:linear-gradient(135deg,transparent 0 25%,#88bd79 25% 48%,transparent 48%) 0 0/230px 100% repeat-x;opacity:.82}
        .pixel-platform{position:absolute;z-index:3;height:22px;border:4px solid #5e402c;background:repeating-linear-gradient(90deg,#c68245 0 28px,#e0a25c 28px 32px);box-shadow:inset 0 5px #f0bd70,0 5px #3d633d}
        .pixel-platform.one{left:9%;bottom:31%;width:23%}.pixel-platform.two{right:9%;bottom:42%;width:25%}
        .pixel-ground{position:absolute;z-index:4;inset:auto 0 0;height:23%;border-top:8px solid #78bd4f;background:repeating-linear-gradient(135deg,#6c4934 0 12px,#523629 12px 24px);box-shadow:inset 0 7px #a9d65c}
        .pixel-coin{position:absolute;z-index:4;width:14px;height:20px;border:3px solid #ae702c;border-radius:50%;background:#ffd65b;box-shadow:inset 3px 0 #fff3a2;animation:coin-bob 1s steps(2,end) infinite}.pixel-coin.one{left:37%;bottom:43%}.pixel-coin.two{left:44%;bottom:49%;animation-delay:.25s}.pixel-coin.three{left:51%;bottom:43%;animation-delay:.5s}
        .pixel-hero{position:absolute;z-index:6;left:20%;bottom:23%;width:26px;height:34px;background:#516fd0;border:4px solid #26345f;box-shadow:0 -15px 0 -4px #f4c88e,0 -22px 0 -3px #7c5cc4,-8px 23px 0 -6px #26345f,8px 23px 0 -6px #26345f;animation:hero-run 4.2s steps(12,end) infinite}
        .pixel-flag{position:absolute;right:16%;bottom:23%;z-index:5;width:5px;height:118px;background:#eef6ef;border:2px solid #354461}.pixel-flag:after{content:"";position:absolute;left:3px;top:8px;width:48px;height:30px;background:#7359bd;border:4px solid #3f306a;clip-path:polygon(0 0,100% 0,78% 50%,100% 100%,0 100%)}
        @keyframes cloud-drift{from{translate:-140px 0}to{translate:900px 0}}
        @keyframes coin-bob{50%{translate:0 -8px;scale:.55 1}}
        @keyframes hero-run{0%{left:12%;translate:0 0}45%{translate:0 0}50%{translate:0 -54px}60%{translate:0 0}100%{left:82%;translate:0 0}}
        @media(max-width:480px){
          .console-content{flex-direction:column;padding-top:3.2rem}
          .console-nav{width:100%!important;height:3.25rem;flex:none;flex-direction:row;gap:.25rem;overflow-x:auto;border-right:0!important;border-bottom:1px solid;padding:.3rem;scrollbar-width:none}
          .console-nav::-webkit-scrollbar{display:none}
          .console-nav button{flex:0 0 auto;min-width:8.4rem;padding:.65rem .8rem}
          .console-nav-spacer{display:none}
          .console-row-list{min-height:0}
        }
        @keyframes ready-pop{0%{opacity:0;scale:.45}45%{opacity:1;scale:1.15}75%{opacity:1;scale:1}100%{opacity:0;scale:1}}
        @keyframes screen-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion:reduce){.game-ready,.screen-ready,.pixel-cloud,.pixel-coin,.pixel-hero{animation:none!important}.pad3d{transition:none!important}}
      `}</style>
      <div
        className="mx-auto flex w-full min-h-[calc(100svh-5rem)] max-w-[1540px] flex-col items-center justify-center xl:min-h-[calc(100vh-7rem)]"
        style={{ perspective: '1400px' }}
      >
        <div className="console-unit w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div className="relative w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div
          tabIndex={0}
          role="application"
          aria-label="Portfolio console. Arrow keys to move, Enter to open, Escape to go back."
          className="console-shell flex w-full items-stretch justify-center rounded-t-[28px] rounded-b-none outline-none focus-visible:ring-2 sm:rounded-t-[34px] xl:rounded-b-[34px]"
          style={{ ['--tw-ring-color' as string]: accent, background: 'linear-gradient(145deg,#f8feff 0%,#d7edf0 48%,#a9cdd2 100%)', border: '1px solid rgba(103,140,149,.5)', padding: '0.65rem', transformStyle: 'preserve-3d', boxShadow: '0 9px 0 #9bb9bd,0 15px 0 #78979c,0 25px 32px rgba(57,64,78,.3),0 48px 80px rgba(52,48,44,.34),inset 0 2px 2px rgba(255,255,255,.95),inset 0 -2px 4px rgba(69,107,116,.18)' }}
        >
          {/* Left Joy-Con */}
          <div className="hidden xl:flex w-[clamp(160px,13vw,200px)] shrink-0 flex-col items-center justify-between rounded-l-[30px] border border-r-0 py-10" style={{ ...joyBody, transform: 'translateZ(18px)', borderColor: light ? '#a8c8cd' : '#3b3e43', background: light ? 'linear-gradient(160deg,#e5f2f2 0%,#b9dadd 100%)' : joyBody.background }}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <Stick ring={light ? '#c4b9a6' : '#27d3e6'} size={94} />
            <div className="relative h-[124px] w-[124px]">
              <PadButton aria="Up" label="▲" onPress={() => press('up')} className="absolute left-1/2 top-0 h-10 w-10 -translate-x-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Down" label="▼" onPress={() => press('down')} className="absolute bottom-0 left-1/2 h-10 w-10 -translate-x-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Left" label="◀" onPress={() => press('left')} className="absolute left-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
              <PadButton aria="Right" label="▶" onPress={() => press('right')} className="absolute right-0 top-1/2 h-10 w-10 -translate-y-1/2 rounded-md text-xs" style={{ background: light ? '#2a2d31' : '#17181b', color: '#c9cdd3' }} />
            </div>
            <span className="text-[9px] font-display uppercase tracking-[0.24em]" style={{ color: light ? '#696270' : '#858b95' }}>D-pad</span>
            <div className="flex flex-col items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: powered ? '#8fcf58' : '#68706a', boxShadow: powered ? '0 0 8px #8fcf58' : 'inset 0 1px 2px #20251f' }} aria-hidden="true" />
              <PadButton aria={powered ? 'Turn console off' : 'Turn console on'} label="⏻" onPress={() => press('power')} className="h-9 w-9 rounded-full text-sm font-900" style={{ background: '#202329', color: powered ? '#dff7c8' : '#a4a7ad' }} />
              <span className="font-display text-[7px] font-800 uppercase tracking-[0.18em]" style={{ color: '#696270' }}>Power</span>
            </div>
          </div>

          {/* Screen */}
          <div
            className="console-screen-bezel min-w-0 flex-1 rounded-[18px] bg-[#090a0b] p-3 pb-8 sm:p-4 sm:pb-9 xl:rounded-none xl:p-4"
            style={{ background: light ? '#1c1d22' : '#090a0b', transform: 'translateZ(34px)', boxShadow: light ? 'inset 0 0 0 2px #0a0b0d, 0 14px 30px rgba(37,49,85,.32)' : 'inset 0 0 0 2px #1a1c1f, 0 14px 30px rgba(0,0,0,0.6)' }}
          >
            <div
              className="console-display relative overflow-hidden rounded-[10px]"
              style={{
                background: light ? '#5a91ef' : 'linear-gradient(180deg, #20250f 0%, #10150a 100%)',
                border: `3px solid ${accent}`,
                boxShadow: light ? '0 0 0 7px #17181c, inset 0 0 30px rgba(25,14,45,.16)' : '0 0 0 7px #252a14, inset 0 0 30px rgba(200,255,0,0.04)',
              }}
            >
              {/* Title tab */}
              <div className="absolute left-1/2 top-6 -translate-x-1/2 z-10 sm:top-0">
                <div
                  className="px-4 py-1 text-[10px] sm:px-7 sm:py-2 sm:text-xs md:text-sm font-display font-800 uppercase tracking-[0.22em] border-2"
                  style={{ background: accent, color: accentText, borderColor: light ? '#283b73' : '#11130b', boxShadow: `0 3px 0 ${light ? '#283b73' : '#11130b'}`, fontFamily: light ? "'Courier Prime', monospace" : undefined }}
                >
                  Portfolio
                </div>
              </div>

              <div className="absolute left-3 top-2 z-10 text-[7px] sm:left-4 sm:top-3 sm:text-[8px] font-display uppercase tracking-[0.25em]" style={{ color: light ? '#3c568f' : '#c8ff00' }}>
                SHASHANK / PORTFOLIO
              </div>
              <div className="absolute right-3 top-2 z-10 text-[7px] sm:right-4 sm:top-3 sm:text-[8px] font-display uppercase tracking-[0.18em]" style={{ color: light ? '#69708b' : '#8d966e' }}>
                BATTERY 100%
              </div>

              <div className={`console-content relative flex h-[clamp(300px,50svh,460px)] pt-14 sm:h-[clamp(390px,56svh,540px)] sm:pt-12 xl:h-[600px] ${started ? 'screen-ready' : ''}`}>
                <div className={`pixel-game ${started ? 'is-paused' : ''}`} aria-hidden="true" style={{ opacity: started ? 0.16 : 1 }}>
                  <span className="pixel-sun" />
                  <span className="pixel-cloud one" />
                  <span className="pixel-cloud two" />
                  <span className="pixel-hills" />
                  <span className="pixel-platform one" />
                  <span className="pixel-platform two" />
                  <span className="pixel-coin one" />
                  <span className="pixel-coin two" />
                  <span className="pixel-coin three" />
                  <span className="pixel-flag" />
                  <span className="pixel-hero" />
                  <span className="pixel-ground" />
                </div>
                {!powered && (
                  <div className="absolute inset-0 z-30 grid place-items-center bg-[#090b11]">
                    <span className="font-display text-[9px] font-800 uppercase tracking-[0.3em] text-[#6f7481]">Console off</span>
                  </div>
                )}
                {powered && !started && (
                  <div onClick={() => press('start')} className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center" style={{ background: light ? 'linear-gradient(rgba(255,255,255,.08),rgba(31,17,48,.2))' : 'rgba(16,21,10,.9)' }}>
                    {booting ? (
                      <div className="game-ready flex flex-col items-center gap-2 text-center text-white [text-shadow:4px_4px_0_#2d315d]">
                        <div className="font-display text-[clamp(2rem,7vw,4.5rem)] font-900 uppercase tracking-[0.12em]">Ready!</div>
                        <span className="font-display text-[9px] font-900 uppercase tracking-[0.3em]">Level 01</span>
                      </div>
                    ) : (
                      <div className="flex w-[calc(100%-1.5rem)] max-w-[390px] flex-col items-center gap-3 text-center sm:gap-5">
                        <span className="rounded bg-[#2d315d] px-3 py-1 font-display text-[8px] font-900 uppercase tracking-[0.28em] text-[#fff7d9]">Shashank&apos;s portfolio</span>
                        <div className="font-display text-[clamp(2rem,7vw,4.2rem)] font-900 uppercase leading-[.9] tracking-[0.05em] text-[#fff8df] [text-shadow:4px_0_0_#4c3d82,-4px_0_0_#4c3d82,0_4px_0_#4c3d82,0_-4px_0_#4c3d82,7px_7px_0_#26345f]">Pixel<br />Quest</div>
                        <button type="button" onClick={(event) => { event.stopPropagation(); press('start'); }} className="pad3d mt-1 rounded-lg border-2 px-8 py-3 text-xs font-display font-900 uppercase tracking-[0.18em]" style={{ background: accent, color: accentText, borderColor: '#2d315d' }}>
                          Press start
                        </button>
                        <span className="font-display text-[8px] font-900 uppercase tracking-[0.22em] text-[#fff8df] [text-shadow:2px_2px_0_#3c416f]">Run · collect · explore</span>
                      </div>
                    )}
                  </div>
                )}
                {/* Menu */}
                <nav className="console-nav relative z-10 w-[40%] shrink-0 flex flex-col gap-1.5 border-r p-1.5 sm:w-[29%] sm:gap-2 sm:p-3" style={{ background: panelBg, borderColor: light ? '#c6c8d5' : '#353b20', opacity: started ? 1 : 0, pointerEvents: started ? 'auto' : 'none', transition: 'opacity .25s ease' }} aria-label="Sections">
                  {categories.map((item, i) => {
                    const selected = i === c;
                    const isLast = i === categories.length - 1;
                    return (
                      <React.Fragment key={item.key}>
                        {isLast && <div className="console-nav-spacer flex-1" />}
                        <button
                          type="button"
                          onClick={() => {
                            setC(i);
                            setR(0);
                            setFocus('menu');
                          }}
                          aria-current={selected}
                          className="console-menu-label flex items-center justify-between gap-2 text-left px-2 py-3 font-display sm:px-3 sm:py-3.5 transition-colors"
                          style={{
                            background: selected ? (focus === 'menu' ? accent : (light ? '#bcaac0' : '#53691a')) : rowBg,
                            color: selected && focus === 'menu' ? accentText : text,
                            clipPath: selected ? 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)' : undefined,
                          }}
                        >
                          <span className="min-w-0 truncate">{item.label}</span>
                          <span className="console-menu-count shrink-0 pr-1 opacity-75 sm:pr-0">{item.rows.length}</span>
                        </button>
                      </React.Fragment>
                    );
                  })}
                </nav>

                {/* Rows */}
                <div ref={listRef} className="console-row-list relative z-10 flex-1 min-w-0 overflow-y-auto p-1.5 sm:p-2 md:p-3 flex flex-col gap-2" role="list" aria-label={`${cat.label} list`} style={{ background: light ? 'rgba(246,247,242,.96)' : undefined, opacity: started ? 1 : 0, pointerEvents: started ? 'auto' : 'none', transition: 'opacity .25s ease', contain: 'layout paint' }}>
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
                        <div className="flex items-center justify-between gap-3 px-1.5 py-2 sm:px-3 sm:py-2.5">
                          <span
                            className="console-row-title px-2 py-1 font-display sm:px-3"
                            style={{
                              background: active ? accent : 'transparent',
                              color: active ? accentText : text,
                            }}
                          >
                            {item.title}
                            {active && <span aria-hidden="true" className="ml-2 inline-block animate-pulse" style={{ color: accent }}>▋</span>}
                          </span>
                          {item.meta && (
                            <span className="console-row-meta hidden shrink-0 uppercase tracking-[0.08em] sm:block" style={{ color: muted }}>
                              {item.meta}
                            </span>
                          )}
                        </div>

                        {selected && (
                          <div className="console-row-detail px-3 pb-4 pt-1 sm:px-4" style={{ color: muted }}>
                            {active && item.detail.metrics && (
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
                            {item.detail.text?.slice(0, active ? undefined : 1).map((t, k) => (
                              <p key={k} className={`${k === 0 ? 'mb-2' : 'mb-1.5'} ${active ? '' : 'line-clamp-2'}`} style={{ color: k === 0 && item.detail.text!.length > 1 ? text : undefined }}>
                                {t}
                              </p>
                            ))}
                            {item.detail.chips && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {item.detail.chips.slice(0, active ? undefined : 3).map((chip) => (
                                  <span
                                    key={chip}
                                    className="console-chip px-2 py-1"
                                    style={{ background: '#dfe7f7', color: '#24325d' }}
                                  >
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            )}
                            {item.href && (
                               <div className="mt-3 text-[10px] font-display font-600 uppercase tracking-[0.14em]" style={{ color: accent }}>
                                {active ? `Tap again to ${item.action?.toLowerCase() ?? 'open'} ↗` : 'A · View details'}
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
                className="console-hint-bar flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2.5 uppercase tracking-[0.08em] font-display sm:tracking-[0.1em]"
                style={{ background: panelBg, color: muted, borderTop: `1px solid ${light ? '#c8cbd7' : '#353b20'}`, opacity: started ? 1 : 0, transition: 'opacity .35s ease' }}
              >
                <span>
                  {cat.label} · {Math.min(r, cat.rows.length - 1) + 1}/{cat.rows.length}
                </span>
                <span className="flex gap-2 whitespace-nowrap sm:gap-3">
                  <span>▲▼ Move</span>
                  <span>A {focus === 'menu' ? 'Pick' : row.action ?? 'Open'}</span>
                  <span>B Back</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Joy-Con */}
          <div className="hidden xl:flex w-[clamp(160px,13vw,200px)] shrink-0 flex-col items-center justify-between rounded-r-[30px] border border-l-0 py-10" style={{ ...joyBody, transform: 'translateZ(18px)', borderColor: light ? '#a8c8cd' : '#3b3e43', background: light ? 'linear-gradient(160deg,#e5f2f2 0%,#b9dadd 100%)' : joyBody.background }}>
            <div className="h-1.5 w-8 rounded-full" style={{ background: '#17181b' }} aria-hidden="true" />
            <div className="relative h-[136px] w-[136px]">
              <PadButton aria="X: next section" label="X" onPress={() => press('x')} className="absolute left-1/2 top-0 h-12 w-12 -translate-x-1/2 rounded-full text-sm font-700" style={{ background: light ? '#8b79b5' : '#17181b', color: '#fff' }} />
              <PadButton aria="B: back" label="B" onPress={() => press('b')} className="absolute bottom-0 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full text-sm font-700" style={{ background: light ? '#8b79b5' : '#17181b', color: '#fff' }} />
              <PadButton aria="Y: previous section" label="Y" onPress={() => press('y')} className="absolute left-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full text-sm font-700" style={{ background: light ? '#8b79b5' : '#17181b', color: '#fff' }} />
              <PadButton aria="A: select" label="A" onPress={() => press('a')} className="absolute right-0 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full text-sm font-700" style={{ background: accent, color: accentText }} />
            </div>
            <span className="text-[9px] font-display uppercase tracking-[0.24em]" style={{ color: light ? '#696270' : '#858b95' }}>Action</span>
            <Stick ring={light ? '#94c8ce' : '#8f7cff'} size={94} />
            <div className="flex items-center gap-3">
              <PadButton aria="Home" label={<span className="flex items-center gap-1"><span className="text-sm">⌂</span><span>Home</span></span>} onPress={() => press('home')} className="h-8 rounded-full px-3 text-[8px] font-display font-900 uppercase tracking-[0.12em]" style={{ background: '#4d5262', color: '#fff' }} />
              <PadButton aria="Start portfolio" label="Start" onPress={() => press('start')} className="h-8 rounded-full px-4 text-[8px] font-display font-900 uppercase tracking-[0.14em]" style={{ background: accent, color: '#fff' }} />
            </div>
            <SpeakerGrille light={light} />
            <div className="h-9" aria-hidden="true" />
          </div>
        </div>
        </div>

        {/* Integrated controls deck for touch and laptop layouts */}
        <div className="-mt-px flex w-full items-center justify-between gap-3 rounded-b-[28px] border border-t-0 px-4 py-5 sm:rounded-b-[34px] sm:px-8 xl:hidden" style={{ background: light ? 'linear-gradient(180deg,#e5f2f2,#b9dadd)' : 'linear-gradient(180deg,#272a2e,#17191c)', borderColor: light ? '#9ebfc4' : '#3b3e43', boxShadow: light ? '0 10px 0 #91aeb2,0 22px 34px rgba(53,57,74,.25),inset 0 1px rgba(255,255,255,.5)' : '0 10px 0 #08090a,0 22px 34px rgba(0,0,0,.6)' }}>
          <div className="grid h-[108px] w-[108px] shrink-0 grid-cols-3 grid-rows-3">
            <PadButton aria="Up" label="▲" onPress={() => press('up')} className="col-start-2 row-start-1 rounded-t-md text-[10px]" style={{ background: '#292b31', color: '#d7d8dc' }} />
            <PadButton aria="Left" label="◀" onPress={() => press('left')} className="col-start-1 row-start-2 rounded-l-md text-[10px]" style={{ background: '#292b31', color: '#d7d8dc' }} />
            <div className="col-start-2 row-start-2 bg-[#292b31]" aria-hidden="true"><div className="m-auto mt-[13px] h-2.5 w-2.5 rounded-full bg-[#17181c]" /></div>
            <PadButton aria="Right" label="▶" onPress={() => press('right')} className="col-start-3 row-start-2 rounded-r-md text-[10px]" style={{ background: '#292b31', color: '#d7d8dc' }} />
            <PadButton aria="Down" label="▼" onPress={() => press('down')} className="col-start-2 row-start-3 rounded-b-md text-[10px]" style={{ background: '#292b31', color: '#d7d8dc' }} />
          </div>

          <div className="flex flex-1 flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: powered ? '#8fcf58' : '#68706a', boxShadow: powered ? '0 0 7px #8fcf58' : 'none' }} aria-hidden="true" />
              <PadButton aria={powered ? 'Turn console off' : 'Turn console on'} label="⏻" onPress={() => press('power')} className="h-8 w-8 rounded-full text-xs font-900" style={{ background: '#202329', color: powered ? '#dff7c8' : '#a4a7ad' }} />
            </div>
            <div className="flex gap-2">
              <PadButton aria="Home" label="⌂ HOME" onPress={() => press('home')} className="h-7 rounded-full px-3 text-[7px] font-900" style={{ background: '#4d5262', color: '#eee' }} />
              <PadButton aria="Start portfolio" label="START" onPress={() => press('start')} className="h-7 rounded-full px-4 text-[7px] font-900" style={{ background: accent, color: '#fff' }} />
            </div>
          </div>

          <div className="relative h-[100px] w-[100px] shrink-0 rotate-[-8deg] sm:h-[112px] sm:w-[112px]">
            <PadButton aria="Y: previous section" label="Y" onPress={() => press('y')} className="absolute left-0 top-[30px] h-10 w-10 rounded-full text-[11px] font-800 sm:top-9 sm:h-11 sm:w-11 sm:text-xs" style={{ background: light ? '#75628c' : '#39333f', color: '#fff' }} />
            <PadButton aria="X: next section" label="X" onPress={() => press('x')} className="absolute left-[30px] top-0 h-10 w-10 rounded-full text-[11px] font-800 sm:left-9 sm:h-11 sm:w-11 sm:text-xs" style={{ background: light ? '#a49ab6' : '#4d4653', color: '#fff' }} />
            <PadButton aria="B: back" label="B" onPress={() => press('b')} className="absolute bottom-0 left-[30px] h-10 w-10 rounded-full text-[11px] font-800 sm:left-9 sm:h-11 sm:w-11 sm:text-xs" style={{ background: light ? '#a49ab6' : '#4d4653', color: '#fff' }} />
            <PadButton aria="A: select" label="A" onPress={() => press('a')} className="absolute right-0 top-[30px] h-10 w-10 rounded-full text-[11px] font-900 sm:top-9 sm:h-11 sm:w-11 sm:text-xs" style={{ background: accent, color: accentText }} />
          </div>
        </div>
        </div>

        <div
          className="mt-8 flex w-full max-w-[920px] flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl border px-4 py-3 text-center font-display text-[8px] font-700 uppercase tracking-[0.13em] sm:text-[9px] xl:mt-6"
          style={{ color: muted, borderColor: light ? 'rgba(68,59,69,.2)' : '#30352a', background: light ? 'rgba(239,234,224,.5)' : 'rgba(10,12,10,.52)' }}
          aria-label="Console controls"
        >
          <span className="font-900" style={{ color: accent }}>How to play</span>
          <span>▲▼ Move</span>
          <span>A Select / Open</span>
          <span>B Back</span>
          <span>X / Y Sections</span>
          <span className="hidden sm:inline">Keyboard · Arrows / Enter / Esc / S · H Home · P Power</span>
        </div>
        <nav className="console-direct-links mt-3 flex w-full max-w-[920px] flex-wrap items-center justify-center gap-2" aria-label="Direct links">
          {[
            ['Resume', RESUME_URL],
            ['GitHub', 'https://github.com/shashankbindal'],
            ['LinkedIn', 'https://linkedin.com/in/shashankbindal07'],
            ['X / Twitter', 'https://twitter.com/isshshank'],
            ['Email', 'mailto:bindalshashank.89@gmail.com'],
            ['Blog', '/blog'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') || href === RESUME_URL ? '_blank' : undefined}
              rel={href.startsWith('http') || href === RESUME_URL ? 'noopener noreferrer' : undefined}
              className="pad3d rounded-lg border px-3 py-2 font-display text-[8px] font-900 uppercase tracking-[0.14em] sm:text-[9px]"
              style={{ background: '#f9f7f0', borderColor: '#aaa3b4', color: '#29335c' }}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
