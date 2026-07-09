# ProposalAI — Fiverr Proposal AI

> Generate winning freelance proposals, cover letters, and follow-ups in seconds with AI.

A production-grade, full-stack SaaS application with a premium, dark-first, AI-native interface inspired by Linear, Vercel, OpenAI, Notion, and Stripe.

![Stack](https://img.shields.io/badge/Next.js-15-black) ![Stack](https://img.shields.io/badge/NestJS-11-red) ![Stack](https://img.shields.io/badge/MongoDB-Atlas-green) ![Stack](https://img.shields.io/badge/Gemini-AI-blue)

---

## ✨ Features

- **AI Proposal Generation** — streamed, token-by-token, with a live "thinking" experience
- **Cover Letters & Follow-Ups** — generated alongside every proposal
- **Proposal History** — searchable, filterable, savable
- **Smart Templates** — battle-tested starting points per niche
- **Dashboard** — animated stat cards + Recharts visualizations
- **Auth** — JWT in secure, HttpOnly cookies
- **Premium UI** — glassmorphism, aurora gradients, Framer Motion throughout, fully responsive

---

## 🧱 Tech Stack

| Layer        | Technology                                                            |
| ------------ | --------------------------------------------------------------------- |
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind v4, ShadCN-style UI, Framer Motion |
| **State**    | Zustand                                                               |
| **Forms**    | React Hook Form + Zod                                                 |
| **Charts**   | Recharts                                                              |
| **Backend**  | NestJS, TypeScript, REST                                              |
| **Database** | MongoDB Atlas (Mongoose)                                              |
| **Auth**     | JWT + HttpOnly cookies, Passport                                      |
| **AI**       | Google Gemini (free API) with structured prompts + streaming         |
| **Hardening**| Helmet, rate limiting (Throttler), global validation, logging, error filter |

---

## 📁 Project Structure

```
fiverr-proposal-ai/
├── backend/                      # NestJS API
│   └── src/
│       ├── common/               # filters, interceptors, decorators
│       ├── config/               # env config + validation
│       ├── modules/
│       │   ├── auth/             # register / login / logout / me (JWT cookies)
│       │   ├── users/            # profile, plan, usage tracking
│       │   ├── proposals/        # CRUD + stats + SSE streaming generation
│       │   ├── ai/               # Gemini service + prompt engineering
│       │   └── templates/        # smart template catalog
│       └── main.ts
└── frontend/                     # Next.js 15 app
    ├── app/
    │   ├── (auth)/               # login + register
    │   ├── dashboard/            # home, generate, history, templates, settings
    │   └── page.tsx              # landing page
    ├── components/               # ui (ShadCN), marketing, dashboard, shared
    ├── lib/                      # api client, types, validations, utils
    └── store/                    # Zustand stores
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+
- **MongoDB** — local (`mongod`) or a free **MongoDB Atlas** cluster
- **Gemini API key** (optional) — get one free at <https://aistudio.google.com/app/apikey>
  - _Without a key, the app runs in **demo mode** using a built-in generator, so everything still works._

### 1. Backend

```bash
cd backend
cp .env.example .env          # then edit values
npm install
npm run start:dev             # → http://localhost:4000/api
```

Key env vars (`backend/.env`):

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/fiverr-proposal-ai
JWT_SECRET=<a-long-random-string>
GEMINI_API_KEY=<your-key-or-leave-empty-for-demo-mode>
CLIENT_URL=http://localhost:3000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev                   # → http://localhost:3000
```

`frontend/.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Open <http://localhost:3000>, create an account, and start generating.

---

## 🔌 API Overview

All responses are wrapped as `{ "success": true, "data": ... }`. Auth uses an HttpOnly cookie.

| Method | Endpoint                          | Description                          |
| ------ | --------------------------------- | ------------------------------------ |
| POST   | `/api/auth/register`              | Create account, set auth cookie      |
| POST   | `/api/auth/login`                 | Log in, set auth cookie              |
| POST   | `/api/auth/logout`                | Clear auth cookie                    |
| GET    | `/api/auth/me`                    | Current user                         |
| PATCH  | `/api/users/me`                   | Update profile / plan                |
| POST   | `/api/proposals/generate/stream`  | **SSE** streamed generation          |
| GET    | `/api/proposals`                  | List (supports `?saved` & `?q`)      |
| GET    | `/api/proposals/stats`            | Dashboard metrics                    |
| PATCH  | `/api/proposals/:id`              | Edit a section                       |
| POST   | `/api/proposals/:id/save`         | Toggle saved                         |
| DELETE | `/api/proposals/:id`              | Delete                               |
| GET    | `/api/templates`                  | Smart template catalog               |

The streaming endpoint emits SSE events: `meta`, `section`, `chunk`, `done`, `error`.

---

## 🏗️ Production Builds

```bash
cd backend  && npm run build   # → dist/
cd frontend && npm run build   # → .next/
```

Both type-check and build cleanly.

---

## 🗺️ Roadmap-ready

The architecture is set up for easy extension: file storage is local for the MVP but structured to swap in Cloudinary, and plans/usage tracking are ready for a real billing integration.
