# Brick & Sand Builders — Site Management Portal

Mobile-first web app for running construction projects: projects and phases, daily site diaries with photos,
tasks with curing/shuttering schedules, quality checklists, materials and stores, equipment, thekedar work orders
and running bills, finance (client installments, supplier khata, petty cash, expenses, cheques, P&L) and reports.

- **Frontend:** a single static `index.html` (no build step). Deploys as-is on Vercel.
- **Backend:** Supabase (Postgres + Auth + Storage + Realtime). Tables are prefixed `bsb_` and protected by row-level security per role and project.
- **Admin actions** (create users, reset passwords, deactivate) run in the `bsb-admin` Supabase Edge Function.

## First use
Open the site. While no owner exists, the sign-in page shows **Create the owner account**. After that the owner adds
everyone else from **Users & roles**. Sign-in is by mobile number and password.

## Roles
Owner, Project Manager, Site Engineer, Storekeeper, Accounts, Client (read-only view of their own project).
