# 📘 ProposalAI — Complete Project Overview

> **Fiverr Proposal AI** — an AI-native SaaS that turns any freelance job post into a winning proposal, cover letter, and follow-up in seconds.

This document is the single source of truth for **what the product does**, **how it works internally**, and **the end-to-end workflow** — complete with system and user-journey flowcharts.

---

## 1. What It Is

ProposalAI is a full-stack, production-grade SaaS application. A freelancer pastes a job description, picks a few options, and the app streams back three ready-to-send pieces of writing — a **proposal**, a **cover letter**, and a **follow-up message** — tailored to the job, their skills, and their chosen tone.

The experience is designed to feel like a funded 2026 AI startup: dark-first, glassmorphic, aurora gradients, and motion everywhere, modelled on Linear, Vercel, OpenAI, Notion, and Stripe.

| | |
| --- | --- |
| **Frontend** | Next.js 15 · TypeScript · Tailwind v4 · ShadCN-style UI · Framer Motion · Zustand · React Hook Form + Zod · Recharts |
| **Backend** | NestJS · TypeScript · REST · Passport JWT |
| **Database** | MongoDB Atlas (Mongoose) |
| **AI** | Google Gemini (free API) — structured prompts + streaming responses |
| **Security** | HttpOnly JWT cookies · Helmet · rate limiting · global validation · centralized error handling · request logging |

---

## 2. Feature Catalog

### 🎯 Core AI Workspace
- **AI Proposal Generation** — streamed token-by-token with a live "thinking" experience (`Analyzing requirements → Understanding goals → Generating → Finalizing`).
- **Cover Letters** — a more formal companion piece, generated in the same run.
- **Follow-Up Messages** — a short, value-adding nudge for clients who go quiet.
- **Tone control** — Professional, Friendly, Persuasive, Concise, Enthusiastic.
- **Platform targeting** — Fiverr, Upwork, Freelancer, Toptal, Contra, and more.
- **Skills personalization** — tag your skills; the AI weaves them in (falls back to your saved default skills).
- **Inline actions** — Copy, Edit (with autosave), and Regenerate on every result.

### 📊 Dashboard
- Animated **stat cards**: Total Proposals, Saved Proposals, Usage This Month, Avg Success Score.
- **Recharts visualizations**: 7-day activity area chart + platform-breakdown donut.
- **Recent proposals** feed with quick access to history.

### 🗂️ Proposal History
- Every generation is auto-saved and searchable.
- Filter by **All** / **Saved**; bookmark, view (tabbed dialog), or delete.
- Optimistic UI for instant feel.

### 🧩 Smart Templates
- 8 niche starting points (Web Dev, Branding, Content, Video, Mobile, VA, Marketing, UI/UX).
- One click prefills the generator with a realistic job + skills + tone.

### 👤 Account & Settings
- Editable profile (name, professional headline, default skills).
- **Plans**: Free (15/mo) · Pro (500/mo) · Agency (unlimited) with live plan switching.
- **Usage & quota** tracking with a monthly reset window enforced server-side.

### 🔐 Authentication
- Email + password register / login / logout.
- JWT issued into a **secure, HttpOnly cookie** (not accessible to JS).
- Protected dashboard routes with automatic redirect.

### 🎨 Experience & Quality
- Dark-mode-first, fully responsive (native-app feel on mobile, no horizontal scroll).
- Glassmorphism, subtle gradients, soft shadows, aurora hero, floating particles.
- Framer Motion page transitions, hover effects, staggered reveals, count-up animations.
- **Demo mode**: works with zero AI key via a built-in fallback generator.

---

## 3. How the Application Works

### 3.1 High-Level Architecture

```mermaid
flowchart LR
    subgraph Client["🖥️  Browser — Next.js 15"]
        UI["Landing / Auth / Dashboard"]
        Z["Zustand stores<br/>(auth · ui)"]
        API["API client (axios + fetch SSE)"]
        UI <--> Z
        UI <--> API
    end

    subgraph Server["⚙️  NestJS API  (/api)"]
        G["Guards · ValidationPipe<br/>Helmet · Throttler"]
        AUTH["Auth module<br/>JWT cookies"]
        PROP["Proposals module<br/>CRUD + SSE stream"]
        USER["Users module<br/>profile · quota"]
        TMPL["Templates module"]
        AI["AI service<br/>(Gemini + fallback)"]
        G --> AUTH & PROP & USER & TMPL
        PROP --> AI
    end

    DB[("🗄️ MongoDB Atlas<br/>users · proposals")]
    GEM["🤖 Google Gemini API"]

    API -- "HTTPS + HttpOnly cookie" --> G
    AUTH <--> DB
    PROP <--> DB
    USER <--> DB
    AI -- "structured prompt<br/>(streaming)" --> GEM
```

**Key idea:** the browser never holds a raw token — auth rides in an HttpOnly cookie sent automatically with every credentialed request. The backend validates, enforces quota, calls Gemini with engineered prompts, and streams text straight back to the UI.

### 3.2 Response Conventions
- All standard responses are wrapped: `{ "success": true, "data": ... }`.
- Errors are normalized by a global filter: `{ success: false, statusCode, error, message, path, timestamp }`.
- The streaming endpoint bypasses the envelope and emits **Server-Sent Events**.

### 3.3 The Proposal Generation Flow (the heart of the app)

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend (Generator)
    participant API as NestJS /proposals/generate/stream
    participant Q as Users (quota)
    participant AI as AI Service
    participant G as Gemini API
    participant DB as MongoDB

    U->>FE: Fill job title, description, skills, tone → Generate
    FE->>FE: Validate with Zod (React Hook Form)
    FE->>API: POST (fetch, credentials: include)
    API->>Q: hasQuota(user)?
    alt Over plan limit
        Q-->>API: false
        API-->>FE: 403 → toast "Upgrade to keep generating"
    else Within quota
        API-->>FE: SSE: event "meta" { fallback }
        loop proposal → coverLetter → followUp
            API-->>FE: SSE: event "section" { kind }
            AI->>G: streamed prompt (or local fallback)
            loop tokens
                G-->>AI: chunk
                AI-->>API: chunk
                API-->>FE: SSE: event "chunk" { kind, text }
                FE->>FE: append + typewriter cursor
            end
        end
        API->>DB: save Proposal (+ win score)
        API->>Q: incrementUsage()
        API-->>FE: SSE: event "done" { id, score }
        FE->>U: Show editable/copyable result cards
    end
```

**What the user perceives:** a glowing "AI is working" panel cycling through thinking steps, then text typing itself out into Proposal → Cover Letter → Follow-Up cards — finishing with a "Generated & saved" badge.

### 3.4 Authentication Flow

```mermaid
flowchart TD
    A["Register / Login form<br/>(RHF + Zod)"] --> B["POST /api/auth/*"]
    B --> C{Valid?}
    C -- No --> D["401 / 409 → toast error"]
    C -- Yes --> E["Hash check (bcrypt)<br/>Sign JWT"]
    E --> F["Set HttpOnly cookie<br/>(7-day, secure in prod)"]
    F --> G["Zustand auth store → authenticated"]
    G --> H["Redirect to /dashboard"]

    I["Any dashboard route"] --> J["AuthProvider runs fetchMe()<br/>GET /api/auth/me"]
    J --> K{Cookie valid?}
    K -- Yes --> L["Render protected UI"]
    K -- No --> M["Redirect to /login"]
```

---

## 4. End-to-End User Journey

```mermaid
flowchart TD
    Start([Visitor lands on site]) --> Landing["🌌 Landing page<br/>hero · stats · features · pricing"]
    Landing --> Decide{Has account?}
    Decide -- No --> Register["📝 Register (free)"]
    Decide -- Yes --> Login["🔑 Login"]
    Register --> Dash
    Login --> Dash

    Dash["🏠 Dashboard home<br/>stats + charts + recent"] --> Choose{What next?}

    Choose -- "Start fresh" --> Gen["✨ Generate Proposal"]
    Choose -- "Use a template" --> Tmpl["🧩 Smart Templates"]
    Choose -- "Reuse past work" --> Hist["🗂️ Proposal History"]
    Choose -- "Manage account" --> Set["⚙️ Settings & Plan"]

    Tmpl -- "prefills generator" --> Gen
    Gen --> Stream["⚡ Live streamed generation"]
    Stream --> Result["📄 Proposal · Cover Letter · Follow-Up"]
    Result --> Act{Action}
    Act -- Copy --> Send["📤 Paste & send to client"]
    Act -- Edit --> Result
    Act -- Regenerate --> Stream
    Act -- Auto-saved --> Hist

    Hist --> View["👁️ View / 🔖 Save / 🗑️ Delete"]
    Set --> Plan["Switch Free / Pro / Agency"]
    Send --> Win([🏆 Win the client])
```

### Narrative walkthrough
1. **Discover** — A visitor hits the landing page, sees the animated hero and live generator preview, and clicks **Start Free**.
2. **Onboard** — They register; a JWT cookie is set and they land on the dashboard.
3. **Orient** — The dashboard shows their stats (zero at first) and a prompt to generate their first proposal.
4. **Create** — In the generator they paste a job post (or load a template), set skills/platform/tone, and hit **Generate**.
5. **Watch** — The AI streams a proposal, cover letter, and follow-up in real time.
6. **Refine** — They copy, tweak inline (autosaved), or regenerate until it's perfect.
7. **Reuse** — Everything is saved to History, searchable and bookmarkable.
8. **Scale** — As usage grows, they upgrade their plan in Settings.

---

## 5. Data Models

```mermaid
erDiagram
    USER ||--o{ PROPOSAL : "generates"
    USER {
        string name
        string email
        string password "hashed, hidden"
        string plan "free | pro | agency"
        string headline
        string[] skills
        number proposalsGenerated
        number monthlyUsage
        date usageResetAt
    }
    PROPOSAL {
        objectId user
        string jobTitle
        string jobDescription
        string[] skills
        string platform
        string tone
        string proposal
        string coverLetter
        string followUp
        boolean saved
        number score "0–99 win likelihood"
        string status
        date createdAt
    }
```

---

## 6. API Surface

All routes are prefixed with `/api`. 🔒 = requires auth cookie.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/auth/register` | Create account, set cookie |
| `POST` | `/auth/login` | Log in, set cookie |
| `POST` | `/auth/logout` | Clear cookie |
| `GET`  | `/auth/me` 🔒 | Current user |
| `PATCH`| `/users/me` 🔒 | Update profile / plan |
| `POST` | `/proposals/generate/stream` 🔒 | **SSE** streamed generation |
| `GET`  | `/proposals` 🔒 | List (`?saved`, `?q`) |
| `GET`  | `/proposals/stats` 🔒 | Dashboard metrics |
| `GET`  | `/proposals/:id` 🔒 | Single proposal |
| `PATCH`| `/proposals/:id` 🔒 | Edit a section |
| `POST` | `/proposals/:id/save` 🔒 | Toggle saved |
| `DELETE`| `/proposals/:id` 🔒 | Delete |
| `GET`  | `/templates` 🔒 | Template catalog |
| `GET`  | `/health` | Liveness check |

**SSE events** from the stream endpoint: `meta` → `section` → `chunk` (repeated) → `done` (or `error`).

---

## 7. How to Run

See [`README.md`](./README.md) for full setup. In short:

```bash
# Backend  → http://localhost:4000/api
cd backend && cp .env.example .env && npm install && npm run start:dev

# Frontend → http://localhost:3000
cd frontend && cp .env.example .env.local && npm install && npm run dev
```

> Works in **demo mode** without a Gemini key. Add `GEMINI_API_KEY` in `backend/.env` for live AI (free key: <https://aistudio.google.com/app/apikey>).

---

## 8. Why It's Built This Way

- **Streaming-first** — perceived speed and the "AI is alive" feel come from SSE, not a spinner.
- **HttpOnly cookies** — tokens are never exposed to JavaScript, mitigating XSS token theft.
- **Server-enforced quota** — plan limits live in the backend, not the UI.
- **Graceful degradation** — a deterministic fallback generator means the product is always demonstrable.
- **Reusable design system** — a single set of tokens + ShadCN-style primitives keeps every screen consistent and expensive-looking.
- **Cloud-ready** — local file handling and plans/usage are structured to swap in Cloudinary and real billing without rearchitecting.
