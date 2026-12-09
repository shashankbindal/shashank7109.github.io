# Engineering Overview — Shashank Bindal

Architecture, technical terms and measured numbers drawn from the GitHub account [`shashankbindal`](https://github.com/shashankbindal) (formerly `shashank7109`). Snapshot taken December 2026.

> **Honesty note.** Every figure below comes from the repositories' own READMEs, result files or the GitHub API. Where a number was measured on synthetic data or a proxy (asking prices, seeded demo data), it says so. Private repositories (marked *private*) are included; they are planned to be made public later.

---

## 1. Account at a glance

| Metric | Value |
|---|---|
| Account created | Aug 2021 |
| Repositories owned (non-fork) | 53 |
| Public repositories | 35 |
| Followers | 24 |
| Contributions, trailing 12 months | 1,952 total |
| Commit contributions | 611 public + 1,046 private/restricted |
| Pull requests opened | 87 |
| Issues opened | 168 |
| Repositories created in the period | 31 |
| Source code across original repos | ~17.3 MB of tracked source |

### Language mix (original, non-fork repositories, by bytes)

| Language | Share | Bytes |
|---|---|---|
| Python | 27.3% | 4.72 M |
| JavaScript | 26.0% | 4.49 M |
| TypeScript | 25.8% | 4.46 M |
| Jupyter Notebook | 5.9% | 1.02 M |
| HTML | 3.4% | 0.59 M |
| Java | 2.8% | 0.49 M |
| CSS | 2.7% | 0.47 M |
| Kotlin | 2.5% | 0.43 M |
| MDX | 2.1% | 0.37 M |
| Dart | 1.4% | 0.24 M |

Python, JavaScript and TypeScript together make up **79%** of the code: roughly a three-way split between ML/backend, Node services and typed frontends.

---

## 2. Flagship systems

### 2.1 Threadline — impression-first brand governance

*Repo:* `threadline` · *Live:* threadline.shashankbindal.me · *Stack:* React + TypeScript (React Flow), FastAPI, MongoDB, Render

**Idea.** Brand checkers ask "does this text break a rule?". Threadline asks "what will a reader walk away believing, and can we prove it?" Every claim is traced to approved evidence, routed to a reviewer, decided by a human and sealed in a signed Proof Card. Principle: **AI recommends, people decide.**

**Pipeline**

```
Brand Graph → Intent → Ingest → Reader Lens → Evidence Check → Precedents → Fix & Route → Approval → Proof Card
```

**Technical terms**

- **Reader Lens:** splits a draft into atomic claims, labels each one (rules + optional LLM judge) with confidence, rationale and cited evidence.
- **Evidence labels:** Supported / Partial / Gap / Contradicted, matched against Brand Graph rules (R-), facts (F-), terms (T-) and assets (A-).
- **Deterministic validation of model output:** schema check, label enum, cited evidence IDs must be a subset of the retrieved IDs, confidence clamped. Bad answers fall back to rules + retrieval and the source is badged honestly.
- **Injection-resistant ingestion:** Unicode normalisation, control/zero-width/bidi stripping, 20,000-char bound, rate limiting (HTTP 429), per-request random-nonce delimiter, tool-less model call.
- **Precedent retrieval:** TF-IDF over word + character n-grams, with same-rule Allowed/Rejected conflict flags.
- **Proof Cards:** canonical-JSON **Ed25519** signature, in-app verification, tamper demo, **C2PA-signed PNG** export and re-upload verification.
- **Stress Test:** per-guideline clarity and reviewer agreement from real annotator disagreement (**Fleiss' kappa**, unit-tested against the textbook example).
- **Auth/RBAC:** bcrypt + JWT, four roles (Legal, Brand, Compliance, Viewer), append-only audit trail, server-enforced human-only decisions.

**Numbers**

| Metric | Value |
|---|---|
| Commits | 12 |
| Tracked files | 72 |
| Code split | TypeScript 126 KB · Python 126 KB · JavaScript 20 KB |
| Benchmark v2 | 157 hand-written examples (v1: 50) |
| Hostile-input test corpus | 15 strings |
| Input bound | 20,000 characters |
| User roles | 4 |

**Limits stated in the repo:** no dedicated NLI model (does not fit the 512 MB free instance); no image analysis; embedding retrieval exists but was not deployed; brand data is fictional.

---

### 2.2 Lok Sutra — AICTE complaint coordination layer (Smart India Hackathon 2026)

*Repos:* `sih26` (public), `SIH26_backend` / `SIH26_frontend` (private) · *Live:* sih.shashankbindal.me · *Problem statement:* SIH26264 · *Team:* Neurals Knight

**Idea.** Complaints about one institution arrive through CSS, CPGRAMS, e-mail, regional registers and bureau files, under different spellings and reference numbers. Lok Sutra resolves them to one institution, detects relationships between open cases, and shows every bureau the same truth.

```mermaid
flowchart LR
    S[CSS / CPGRAMS / e-mail / RO registers / bureau files] --> I[Intake: manual, paste e-mail, CSV/XLSX]
    I --> N[Normalise + transliterate]
    N --> R[CaseLink: institution resolution]
    R --> L[CaseLink: relationship detection]
    L --> DB[(PostgreSQL)]
    DB --> API[FastAPI]
    API --> UI[React web app]
    API --> P[Case Passport hash chain]
    API --> K[Policy clocks + scheduler]
```

**Technical terms**

- **CaseLink institution resolution:** Permanent ID → remembered alias → probabilistic score over name, district and pincode (RapidFuzz, jellyfish, `pg_trgm`); reads Devanagari, Hinglish and English (`indic-transliteration`); uncertain matches go to a review queue.
- **Relationship detection:** classifies case pairs as duplicate / related / conflicting / unrelated; nothing is merged automatically, every decision is versioned and reversible.
- **Pre-Action Check:** before an institution-level action (NOC, security-deposit release, show-cause, closure) lists every open matter and the PGRC → Vigilance → Approval NOC clearance chain.
- **Policy clocks:** three separate timers (CPGRAMS 21 days, CSS 72 hours, 7-day refund duty) with on-track / amber / breached / paused / met states and escalation.
- **Case Passport:** append-only, **hash-chained** audit trail; a verify action recomputes the chain and names the first broken entry.
- **RBAC + privacy:** 8 roles, complainant identity masked across bureaus, reveal requires a written reason and is logged.
- **Platform:** React 18, Vite, strict TypeScript, TanStack Query, ECharts, Leaflet · Python 3.12, FastAPI, SQLAlchemy 2, Alembic, Pydantic v2, APScheduler, scikit-learn, ReportLab · PostgreSQL (`pg_trgm`, `unaccent`, `pgcrypto`, `citext`) · Vercel + Render + Neon.

**Numbers**

| Metric | Value |
|---|---|
| Commits | 21 |
| Tracked files | 302 |
| Code split | Python 950 KB · TypeScript 611 KB |
| Seed data | 200 institutions, 600 cases, 12 users |
| Roles | 8 |
| Right institution among suggested + review candidates | **98.8%** (169 synthetic complaints) |
| Alert precision | **83.3%** (12 alerts, small sample) |
| Backend memory | ~270 MB peak inside a 512 MB instance |

All accuracy figures are on a synthetic held-out set the thresholds were not tuned on.

---

### 2.3 GharMoolya — explainable property valuation for Indian home loans

*Repo:* `ihack` · *Live:* ihack.shashankbindal.me · *Event:* Hero Housing Fintech Challenge, PS1 · *Team:* Neural Knights

**Idea.** An automated valuation model (AVM) that returns a value, a calibrated 80% range, an A–D confidence grade, the factors that move the value, comparables and a routing decision (auto-accept / desktop review / physical valuation), following RBI Housing Finance Company Directions, 2025 (tiered LTV caps, two valuer reports at ₹75 lakh and above).

**Pipeline**

| Step | Technique |
|---|---|
| Listings | CC0 Kaggle dataset; licence and fetch time recorded |
| Geocoding | Nominatim, bounded to 60 km of city, ~700 localities cached |
| Geo features | OpenStreetMap extracts via `pyosmium` (~750–800 MB); POI distances; 0.5 / 1 / 3 km counts; **H3** cells |
| Cleaning | Price parsing (Rs, lakh, crore); validity bounds; robust-z (3.5) outliers on log price/sqft per city; dedup; all before any split |
| Models | B0 city median → B1 hedonic ridge → B2 GBM (attributes) → B3 GBM (all features) → **M+ = B3 + spatial kNN on out-of-fold residuals** |
| Intervals | **Conformalized quantile regression**, Mondrian by city |
| Routing | Grade A–D from interval width, comparables, shadow-model gap, OOD checks |
| Explanation | **TreeSHAP** converted to ₹/sqft steps, model-adjusted comparables |
| Serving | FastAPI `POST /valuate`, Streamlit UI, React/Vite frontend (5 pages) |

**Evaluation protocol.** 5-fold GroupKFold over **H3 resolution-7 cells**, so every test neighbourhood is absent from training. A second grouped-by-project split avoids leaking a project's price list.

**Numbers**

| Metric | Value |
|---|---|
| Cities / listings | 4 / 4,361 |
| Median absolute error (ours) | **15.3%** |
| Median absolute error (city-median baseline) | 21.6% (a 29% relative reduction) |
| 80% interval coverage | **78.9%** |
| p95 API latency | **119 ms** |
| Commits / files | 22 / 141 |
| Code split | Python 217 KB · TypeScript 120 KB · HTML 95 KB |

**Caveat in the repo:** errors are measured against listing *asking prices* from a 2020 snapshot, a noisy upward-biased proxy for transaction value.

---

### 2.4 Unhold — predicting PayPal payment holds (PayPal AI Hackathon 2026)

*Repo:* `unhold` · *Stack:* Node.js 18+, Express-style server, Groq (`gpt-oss-120b`, tool calling), Render Workflows

**Idea.** Small sellers complain about held funds more than anything else. Unhold scores every open order for hold risk, finds the product behind rising refunds and takes the steps PayPal recommends. **Code decides, the model explains, the seller approves.**

**Technical terms**

- **Transparent rule scoring** (`risk.js`): fixed points per rule, capped at 100, medium ≥ 35, high ≥ 60. Rules include not shipped after 7+ days (30), no tracking (25), order > 2× median value (20), sales spike (5 per 1×, max 35), product refund rate > 2× shop average (15), dispute rate > 1% (10), account < 90 days (10).
- **Tool-calling agent with server-enforced limits:** the model can only name an order; tracking numbers come from the shipping export and refund amounts from code; calls for unflagged orders are rejected.
- **Approval integrity:** each refund approval is bound to a **SHA-256** of `{order, capture, amount}`, single-use, re-verified before PayPal is called.
- **Quote verification:** a root-cause quote is shown only if it appears word-for-word in stored refund notes.
- **Deep prevention scan on Render Workflows:** `preventionScan` → `scoreShop` + `rootCauseForSku × N` (retry up to 4× with exponential backoff) + `forecastGrowth` over 1× / 1.5× / 2× / 3× growth with **8 fix combinations** each, one Render instance per task, in-process fallback locally.
- **PayPal APIs used:** OAuth 2.0, Orders v2 (create/capture/get), Order tracking, Payments v2 refunds, Disputes.

**Numbers**

| Metric | Value |
|---|---|
| Risk rules | 8 |
| Demo shop risk score after approving one refund | 66 → 43 |
| Commits / files | 24 / 32 |
| Code split | JavaScript 122 KB · CSS 26 KB · HTML 17 KB |
| PayPal API endpoints integrated | 7 |

Holds and 30-day history are simulated (the PayPal sandbox never withholds funds); the app labels them as such.

---

### 2.5 Assistive-vision restoration research (IIT BHU)

*Repo:* `iitbhu_research` · *Companion:* `VisAssist_frontend` (client-side demo)

**Idea.** Train a small restoration network **R_θ** that improves what an OCR/VQA system can read from blind users' phone photos, optimising **readability (Character Error Rate)** rather than PSNR/SSIM, and longer-term with no clean ground truth.

**Technical terms:** synthetic blind-capture degradation (motion blur, defocus, low light, sensor noise, JPEG) with reproducible seeding · frozen OCR (EasyOCR) as the supervisor · residual **U-Net** (Config A) · **FiLM** recognition-guided modulation (Config B) · physics-derived **MAP / Wiener-deconvolution unrolled** restorer · identity-preservation loss · ONNX export · frozen 61-label benchmark used for every comparison.

| Model (frozen 61-label eval) | CER ↓ | Params | Status |
|---|---|---|---|
| raw | 0.536 | — | baseline |
| RT-Focuser (pretrained, generic) | 0.455 | 5.85 M | baseline |
| **R_θ Config A (U-Net)** | **0.462** | **0.44 M** | deployable |
| R_θ Config B (FiLM) | 0.498 | 0.51 M | shelved, diagnosed |
| R_θ Unrolled (MAP) | 0.544 | 0.08 M | shelved, diagnosed |
| oracle (sharp) | 0.034 | — | upper bound |

**Result:** statistically ties a 5.85 M-parameter baseline on readability with **13× fewer parameters** (and ~12× smaller on disk, 1.92 MB ONNX vs 23.7 MB), and never degrades already-sharp input. Two negative results are documented rather than hidden. 18 commits, 31 files, ~137 KB of Python.

---

### 2.6 Quelltest — open-source Python testing CLI

*Repos:* `quelltest-npm`, `quelltest_newfrontend` (private), `quelltest-lib` (fork), `quelltest_mcp` (private) · *Live:* quelltest.com

| Metric | Value |
|---|---|
| PyPI downloads | 17K+ |
| Releases | 16 |
| Constraint types handled offline | 8 |
| Verification gates | 5 |
| MCP connector tools | 8 |
| Frontend repo | 98 commits, 193 files (TypeScript 487 KB, MDX 327 KB) |
| npm wrapper repo | 32 commits, 63 files |

**Technical terms:** AST analysis, `libcst` code transformation, untested guard-clause detection, rule-based test synthesis with no LLM key required, optional LLM fix suggestions (Anthropic / OpenAI / Ollama), CI threshold scoring, GitHub PR analysis mode, OAuth 2.0 PKCE MCP connector.

---

### 2.7 Other shipped systems

| System | Repo(s) | Stack | Numbers |
|---|---|---|---|
| **AlertyAI** (Google Play, `com.alertyai.app`) | `AlertyAI`, `AlertyAi_apk`, `alertyai_backend` | Kotlin, Jetpack Compose, MVVM, Room, Hilt, Retrofit, FastAPI, MongoDB, ML Kit OCR, Sarvam STT | Web repo: 47 commits, 84 files. Android repo: 17 commits, 3,823 files (Java 479 KB, Kotlin 428 KB) |
| **AIChE SRC 2026 platform** | `src262` | React, Express, MongoDB, Cloudinary, PDFKit, JWT, OAuth | 176 commits, 260 files, ~634 KB JavaScript + 224 KB CSS |
| **RGIPT T&P platform** | `TNP_RGIPT` (private) | Next.js, Express, Prisma, PostgreSQL, Cloudflare R2, Argon2 | Typed monorepo, 4 role tiers |
| **Nexus / Vault** | `nexus_frontend`, `nexus_backend` (private) | React, TypeScript, FastAPI, PostgreSQL, SQLAlchemy | 22 end-to-end tests, Locust load-test harness |
| **SnapRoll API** | `snaproll_backend` | Node 20, PostgreSQL 15, Google OAuth 2.0 + PKCE | Server-enforced `@rgipt.ac.in` domain check; stores no face images or Google tokens |
| **AuthX** | `AuthX` | Node, dual-portal certificate verification | 5 commits |
| **KodeKurrent** | `kodekurrent` | JavaScript | 182 files, ~336 KB JavaScript |
| **CNN lab** | `24IT3056_shashank_CNN` | Jupyter | ~640 KB notebooks |

---

## 3. Recurring architecture patterns

1. **Code decides, models explain, people approve.** Threadline and Unhold both put deterministic validation around LLM output and require a human click for consequential actions.
2. **Honest evaluation.** Spatial-block CV (GharMoolya), frozen benchmarks (IIT BHU), held-out synthetic sets with sample sizes (Lok Sutra), and "what is not claimed" sections in every flagship README.
3. **Tamper-evident records.** Ed25519 + C2PA (Threadline), SHA-256-bound approvals (Unhold), hash-chained Case Passport (Lok Sutra).
4. **Typed full-stack monorepos.** React/Next + TypeScript on the client; FastAPI/Express + Prisma/SQLAlchemy on the server; OpenAPI-generated types (Lok Sutra).
5. **Free-tier engineering.** Designs that fit a 512 MB Render instance (270 MB peak), with cold-start handling and graceful fallbacks.
6. **Auth hardening.** OAuth 2.0 with PKCE, domain-restricted sign-in, HttpOnly JWT sessions, bcrypt/Argon2, RBAC from 4 to 8 roles.

## 4. Technical vocabulary index

**ML / data:** AVM · conformalized quantile regression · Mondrian conformal · TreeSHAP · GBM · hedonic ridge · spatial-block CV · GroupKFold · H3 geospatial index · OOD checks · CER · U-Net · FiLM · Wiener deconvolution · MAP estimation · ONNX · TF-IDF n-grams · Fleiss' kappa · RapidFuzz · transliteration.

**Backend:** FastAPI · SQLAlchemy 2 · Alembic · Pydantic v2 · Express · Prisma · APScheduler · MongoDB · PostgreSQL (`pg_trgm`, `pgcrypto`) · DynamoDB · Redis · Render Workflows · hash chains · RBAC.

**Frontend:** React 18/19 · Next.js · Vite · TypeScript strict · TanStack Query · React Flow · ECharts · Leaflet · Recharts · Tailwind.

**Security / trust:** OAuth 2.0 + PKCE · JWT · Ed25519 · C2PA · SHA-256 payload binding · prompt-injection defence · rate limiting.

**Mobile / infra:** Kotlin · Jetpack Compose · Room · Hilt · Retrofit · ML Kit · Docker · AWS Bedrock/Lambda · Vercel · Render · Neon.

---

*Forks (for example langflow, supabase) are not counted as authored work.*
