# Brick & Sand Builders — Site Register

A simple mobile-first web app for a land development and road construction company.

- **Admins** create projects, add people and choose which site engineers work on each project. They see every site task, the cost of each task, the total per material and the total per project, and can export a PDF report or CSV.
- **Site engineers** see only their projects and add site tasks: the work done (for example 120 m road, 0+000 to 0+120), the materials used with quantity, unit and rate, and optional photos of receipts or progress. Material names already used on the project are suggested so totals add up.

Frontend: static `index.html`, `style.css`, `app.js` (no build step), deployed on Vercel.
Backend: Supabase (Postgres with row-level security, Auth, private Storage, Realtime). Tables: `bsb_sites`, `bsb_site_tasks`, `bsb_task_materials`, `bsb_task_photos`, `bsb_users`. User admin runs in the `bsb-admin` Edge Function.
