# Next Play Board

A polished Kanban task board built with React + TypeScript + Supabase.

## Features

- Drag-and-drop between columns (powered by @dnd-kit)
- Guest authentication (Supabase anonymous sign-in)
- Row Level Security — each user sees only their own data
- Real-time updates via Supabase subscriptions
- Task comments + activity log
- Team members + assignees
- Labels, priority, due dates with visual indicators
- Search + filter bar

## Quick Start

### 1. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `schema.sql`
3. Go to **Authentication → Providers** and enable **Anonymous sign-ins**
4. Copy your **Project URL** and **anon key** from Settings → API

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env and paste your Supabase URL and anon key
```

### 3. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy to Vercel

```bash
npm run build
# Push to GitHub, import in Vercel
# Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel env vars
```

## Tech Stack

| Layer     | Tech                          |
|-----------|-------------------------------|
| Frontend  | React 18 + TypeScript         |
| Build     | Vite                          |
| Drag/Drop | @dnd-kit/core + sortable      |
| Backend   | Supabase (Postgres + Auth)    |
| Styling   | CSS-in-JS (inline styles)     |
| Toasts    | react-hot-toast               |
| Icons     | lucide-react                  |
| Date util | date-fns                      |

## Database Schema

See `schema.sql` for the full annotated schema. Tables: `tasks`, `comments`, `activity_log`, `team_members`.
