# Next Play Board — Claude Code Instructions

This is a full-stack Kanban task board built with React + TypeScript + Vite + Supabase.

## Project Structure

```
src/
  components/     # React UI components
  hooks/          # Custom React hooks (useTasks, useTeam, useAuth)
  lib/            # supabase client, db queries, utilities
  types/          # TypeScript types and constants
  styles/         # Global CSS design tokens
  main.tsx        # Entry point
  App.tsx         # Root component
```

## Key Architecture Decisions

- **Auth**: Supabase anonymous sign-in. Guest sessions persist via `supabase.auth.getSession()`.
- **RLS**: All tables have row-level security — users can only see their own data.
- **Drag & Drop**: `@dnd-kit/core` + `@dnd-kit/sortable` for accessible drag-and-drop.
- **Optimistic Updates**: `useTasks.moveTask()` updates local state immediately, reverts on DB error.
- **Realtime**: Supabase `postgres_changes` channel re-fetches tasks on any change.
- **State**: No global state library — all state lives in hooks, passed down as props.

## Environment Variables

Copy `.env.example` to `.env` and fill in:
- `VITE_SUPABASE_URL` — your project URL
- `VITE_SUPABASE_ANON_KEY` — your public anon key (never the service role key)

## Database

Run `schema.sql` in Supabase SQL Editor. Enable anonymous auth in Supabase dashboard.

## Commands

```bash
npm install        # install deps
npm run dev        # start dev server at localhost:5173
npm run build      # production build
npm run preview    # preview production build
```

## What to improve / extend

- [ ] Add board-level real-time with `.on('presence', ...)` for multi-user cursors
- [ ] Add subtasks table with parent_id FK
- [ ] Add file attachment support via Supabase Storage
- [ ] Add custom label creation UI
- [ ] Add avatar image upload for team members
- [ ] Add keyboard shortcuts (n = new task, / = search)
- [ ] Add swimlane view (group by assignee)
- [ ] Deploy to Vercel with env vars set in project settings
