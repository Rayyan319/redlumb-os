# Redlumb OS

An internal operations platform for an agency that runs work for several client companies at once. Each person signs in and lands on the view that fits their role: the CEO and managers see the whole agency, employees see their own work.

> **Status:** prototype v0.1. Sign-in, role-based routing, the CEO dashboard and task creation work against a live Supabase backend. The employee and company pages still use sample data, and the Tasks, Chat, Calendar, Reports and Settings pages in the sidebar are planned.

## Why it exists
Work across several client companies was tracked in chats, sheets and memory. Nobody had one place to see who was doing what, for which client, and what was overdue. Redlumb OS puts the agency's people, clients and tasks in one system, with each role seeing only what it needs.

## What works now
- **Sign-in with Supabase Auth.** After login the app looks up the user's profile and sends them to the right place by role: CEO and Manager to `/dashboard`, Employee to `/employee`.
- **CEO dashboard with live numbers:** employee count, client companies, open tasks and completed tasks, plus the five most recent tasks and who they are assigned to.
- **Task creation:** title, description, priority (Low to Critical), due date, assignee, client company and an optional file attachment, stored in Supabase Storage.
- **Shared layout:** sidebar navigation, a header with the signed-in user's initials and role, and logout.

## Roles
| Role | Lands on | Sees |
|---|---|---|
| CEO | `/dashboard` | Whole agency: people, clients, all tasks |
| Manager | `/dashboard` | Same control panel (manager-specific scope planned) |
| Employee | `/employee` | Their assigned tasks and progress |

## Planned
- Task board with status changes and filters
- Company workspaces with per-client progress from real data
- Team chat, calendar and reports
- Row-level security so each role can only read its own data in the database, not just in the UI

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Auth, Postgres, Storage)

## Data model (Supabase)
- `users`: `auth_id`, `name`, `role` (CEO, Manager, Employee)
- `companies`: client companies
- `tasks`: `title`, `description`, `priority`, `status`, `due_date`, `assigned_to`, `assigned_by`, `company_id`, `file_url`, `created_at`
- Storage bucket `task-files` for attachments

## Run it locally
```bash
npm install
```
Create `.env.local` in the project root with your own Supabase project's values:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
Then:
```bash
npm run dev
```
Open http://localhost:3000. `.env*` files are git-ignored, so keys never get committed.
