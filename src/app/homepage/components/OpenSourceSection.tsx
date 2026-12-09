'use client';

import React from 'react';

/* ─── Data (source: GITHUB_TECHNICAL_OVERVIEW.md) ───────────────────────── */

const githubStats = [
  { value: '53', label: 'Original repositories' },
  { value: '1,952', label: 'Contributions (12 mo)' },
  { value: '87', label: 'Pull requests' },
  { value: '168', label: 'Issues opened' },
  { value: '~17.3 MB', label: 'Source authored' },
];

const languages = [
  { name: 'Python', pct: 27.3, color: '#c8ff00' },
  { name: 'JavaScript', pct: 26.0, color: '#f5d442' },
  { name: 'TypeScript', pct: 25.8, color: '#4aa8ff' },
  { name: 'Jupyter', pct: 5.9, color: '#ff8a3d' },
  { name: 'HTML', pct: 3.4, color: '#ff5f7a' },
  { name: 'Java / Kotlin', pct: 5.3, color: '#b46eff' },
  { name: 'Other', pct: 6.3, color: '#6b6b6b' },
];

interface System {
  index: string;
  title: string;
  tagline: string;
  repo: string;
  url: string;
  pipeline: string[];
  terms: string[];
  metrics: { value: string; label: string }[];
  caveat: string;
}

const systems: System[] = [
  {
    index: '01',
    title: 'Threadline',
    tagline: 'Impression-first brand governance. AI recommends, people decide.',
    repo: 'threadline',
    url: 'https://github.com/shashankbindal/threadline',
    pipeline: ['Brand Graph', 'Ingest', 'Reader Lens', 'Evidence Check', 'Precedents', 'Approval', 'Proof Card'],
    terms: [
      'Ed25519 signatures',
      'C2PA-signed PNG',
      'Fleiss\' kappa',
      'Prompt-injection defence',
      'TF-IDF n-gram retrieval',
      'Deterministic LLM-output validation',
      'FastAPI',
      'React Flow',
    ],
    metrics: [
      { value: '157', label: 'Benchmark examples' },
      { value: '4', label: 'RBAC roles' },
      { value: '15', label: 'Hostile-input tests' },
      { value: '12', label: 'Commits' },
    ],
    caveat: 'Brand data is fictional; model verification is optional and badged.',
  },
  {
    index: '02',
    title: 'Lok Sutra',
    tagline: 'Institution-centric complaint coordination for AICTE (SIH 2026).',
    repo: 'sih26',
    url: 'https://github.com/shashankbindal/sih26',
    pipeline: ['Intake', 'Normalise + transliterate', 'Institution resolution', 'Relationship detection', 'PostgreSQL', 'FastAPI', 'React'],
    terms: [
      'Probabilistic record linkage',
      'RapidFuzz · pg_trgm',
      'Devanagari / Hinglish',
      'Hash-chained audit trail',
      'Policy clocks',
      '8-role RBAC',
      'Alembic · SQLAlchemy 2',
      'APScheduler',
    ],
    metrics: [
      { value: '98.8%', label: 'Institution match (169)' },
      { value: '83.3%', label: 'Alert precision (12)' },
      { value: '302', label: 'Files' },
      { value: '270 MB', label: 'Peak memory' },
    ],
    caveat: 'Measured on synthetic held-out data.',
  },
  {
    index: '03',
    title: 'GharMoolya',
    tagline: 'Explainable property valuation for Indian home loans.',
    repo: 'ihack',
    url: 'https://github.com/shashankbindal/ihack',
    pipeline: ['Listings + OSM', 'H3 features', 'GBM + spatial kNN', 'Conformal intervals', 'A–D routing', 'TreeSHAP', 'FastAPI'],
    terms: [
      'Conformalized quantile regression',
      'Mondrian calibration',
      'Spatial-block GroupKFold',
      'H3 res-7 cells',
      'TreeSHAP',
      'Out-of-distribution checks',
      'RBI HFC Directions 2025',
      'Streamlit · Vite',
    ],
    metrics: [
      { value: '15.3%', label: 'Median abs. error' },
      { value: '78.9%', label: '80% interval coverage' },
      { value: '119 ms', label: 'p95 latency' },
      { value: '4,361', label: 'Listings, 4 cities' },
    ],
    caveat: 'Error is vs. listing asking prices (a proxy); baseline city-median error is 21.6%.',
  },
  {
    index: '04',
    title: 'Unhold',
    tagline: 'Predicts PayPal payment holds and fixes the cause. PayPal AI Hackathon 2026.',
    repo: 'unhold',
    url: 'https://github.com/shashankbindal/unhold',
    pipeline: ['Order snapshot', 'Rule scoring', 'LLM tool-calling agent', 'Seller approval', 'PayPal API', 'Audit log'],
    terms: [
      'Code decides · model explains',
      'SHA-256 payload-bound approvals',
      'Single-use approvals',
      'Quote verification',
      'Render Workflows',
      'Exponential backoff',
      'Orders v2 · Disputes · Refunds',
      'gpt-oss-120b on Groq',
    ],
    metrics: [
      { value: '8', label: 'Risk rules' },
      { value: '66→43', label: 'Demo risk score' },
      { value: '8', label: 'Fix combos / forecast' },
      { value: '7', label: 'PayPal endpoints' },
    ],
    caveat: 'Holds are simulated in the PayPal sandbox and labelled as such.',
  },
  {
    index: '05',
    title: 'Assistive Vision Restoration',
    tagline: 'Readability-first image restoration for blind users\' photos (IIT BHU).',
    repo: 'iitbhu_research',
    url: 'https://github.com/shashankbindal/iitbhu_research',
    pipeline: ['Synthetic degradation', 'R_θ U-Net', 'Frozen OCR (EasyOCR)', 'CER on frozen 61-label set', 'ONNX export'],
    terms: [
      'Character Error Rate',
      'Residual U-Net',
      'FiLM modulation',
      'Wiener deconvolution + MAP',
      'Identity-preservation loss',
      'Recognition-supervised training',
      'PyTorch · ONNX',
    ],
    metrics: [
      { value: '0.462', label: 'CER (vs 0.455 baseline)' },
      { value: '13×', label: 'Fewer parameters' },
      { value: '0.44M', label: 'Parameters' },
      { value: '1.9 MB', label: 'ONNX size' },
    ],
    caveat: 'Two negative results (FiLM, unrolled MAP) are diagnosed and documented.',
  },
];

const patterns = [
  { title: 'Code decides, models explain, people approve', detail: 'Deterministic validation around every LLM output; human-only decisions.' },
  { title: 'Honest evaluation', detail: 'Spatial-block CV, frozen benchmarks, held-out sets with sample sizes, and "what is not claimed" sections.' },
  { title: 'Tamper-evident records', detail: 'Ed25519 + C2PA, SHA-256-bound approvals, hash-chained audit trails.' },
  { title: 'Free-tier engineering', detail: 'Designed to fit a 512 MB instance (270 MB peak) with cold-start handling.' },
];

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function OpenSourceSection() {
  return (
    <section
      id="engineering"
      className="py-24 md:py-32 px-5 sm:px-8 md:px-12"
      aria-label="Engineering by the numbers"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <span
          className="text-[10px] font-display font-600 uppercase tracking-[0.25em]"
          style={{ color: 'var(--fg-muted)' }}
        >
          Engineering
        </span>
        <h2
          className="mt-3 font-display font-800"
          style={{
            color: 'var(--fg)',
            fontSize: 'clamp(1.6rem, 4.2vw, 3rem)',
            letterSpacing: '-0.03em',
          }}
        >
          Architecture &amp; Numbers
        </h2>
        <p className="mt-4 max-w-2xl text-sm md:text-base leading-7" style={{ color: 'var(--fg-muted)' }}>
          How the systems are built and what was measured, taken straight from the repositories.
          Where a number comes from synthetic data or a proxy, it says so.
        </p>

        {/* GitHub stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3">
          {githubStats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border p-4"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
            >
              <div className="font-display font-800 text-2xl md:text-3xl" style={{ color: 'var(--fg)' }}>
                {s.value}
              </div>
              <div
                className="mt-1 text-[10px] font-display font-600 uppercase tracking-[0.15em]"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Language mix */}
        <div
          className="mt-3 rounded-2xl border p-4 md:p-5"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
        >
          <div
            className="text-[10px] font-display font-600 uppercase tracking-[0.2em] mb-3"
            style={{ color: 'var(--fg-subtle)' }}
          >
            Language mix by bytes
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full" role="img" aria-label="Language mix bar">
            {languages.map((l) => (
              <div key={l.name} style={{ width: `${l.pct}%`, background: l.color }} title={`${l.name} ${l.pct}%`} />
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            {languages.map((l) => (
              <li key={l.name} className="flex items-center gap-2 text-xs" style={{ color: 'var(--fg-muted)' }}>
                <span className="inline-block h-2 w-2 rounded-full" style={{ background: l.color }} />
                {l.name} <span style={{ color: 'var(--fg-subtle)' }}>{l.pct}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* System cards */}
        <div className="mt-10 flex flex-col gap-6">
          {systems.map((sys) => (
            <article
              key={sys.index}
              className="rounded-3xl border p-5 md:p-7"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    className="text-[10px] font-display font-600 uppercase tracking-[0.2em]"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {sys.index}
                  </span>
                  <h3 className="mt-1 font-display font-700 text-xl md:text-2xl" style={{ color: 'var(--fg)' }}>
                    {sys.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: 'var(--fg-muted)' }}>
                    {sys.tagline}
                  </p>
                </div>
                <a
                  href={sys.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-display font-600 uppercase tracking-[0.14em] border rounded-full px-4 py-2 transition-colors"
                  style={{ color: 'var(--fg)', borderColor: 'var(--border)' }}
                >
                  {sys.repo} ↗
                </a>
              </div>

              {/* Metrics */}
              <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
                {sys.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display font-800 text-xl md:text-2xl" style={{ color: 'var(--accent, var(--fg))' }}>
                      {m.value}
                    </div>
                    <div
                      className="text-[10px] font-display font-600 uppercase tracking-[0.12em]"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pipeline */}
              <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2" aria-label={`${sys.title} pipeline`}>
                {sys.pipeline.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span
                      className="rounded-full border px-3 py-1 text-[11px]"
                      style={{ borderColor: 'var(--border)', color: 'var(--fg)' }}
                    >
                      {step}
                    </span>
                    {i < sys.pipeline.length - 1 && (
                      <span aria-hidden="true" style={{ color: 'var(--fg-subtle)' }}>
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>

              {/* Terms */}
              <ul className="mt-4 flex flex-wrap gap-2">
                {sys.terms.map((t) => (
                  <li
                    key={t}
                    className="rounded-md px-2.5 py-1 text-[11px]"
                    style={{ background: 'var(--bg-secondary)', color: 'var(--fg-muted)' }}
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs leading-5" style={{ color: 'var(--fg-subtle)' }}>
                {sys.caveat}
              </p>
            </article>
          ))}
        </div>

        {/* Patterns */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-3">
          {patterns.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border p-5"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
            >
              <h4 className="font-display font-700 text-base" style={{ color: 'var(--fg)' }}>
                {p.title}
              </h4>
              <p className="mt-2 text-sm leading-6" style={{ color: 'var(--fg-muted)' }}>
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
