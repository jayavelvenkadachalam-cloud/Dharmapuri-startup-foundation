# Dharmapuri Startup Foundation (DSF)

Complete, responsive, bilingual (**English & Tamil**) startup ecosystem website and community platform for **Dharmapuri Startup Foundation (DSF)** built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

> **Transparency Notice:** Dharmapuri Startup Foundation is a new initiative. Sample entries shown in demo mode or `supabase/seed.sql` are explicitly marked **`DEMO DATA`** / **`மாதிரித் தரவு`** and do not represent verified government approvals, official partnerships, investors, funding commitments, credentials, or statistics.

## Features Implemented

### Public Website (All 21 Pages)
1. `/` — Home
2. `/about` — About Us
3. `/ecosystem` — Ecosystem
4. `/startups` — Startups Directory (search, industry & stage filters)
5. `/startups/[slug]` — Individual Startup Profile
6. `/submit-startup` — Submit Your Startup (bilingual form + image/PDF upload validation)
7. `/programmes` — Programmes
8. `/programmes/[slug]` — Programme Details + Application Form
9. `/funding` — Funding Opportunities
10. `/mentors` — Mentors + Register as Mentor Form
11. `/mentors/[slug]` — Mentor Profile + Request Mentorship Form
12. `/events` — Events
13. `/events/[slug]` — Event Details + Registration Form
14. `/opportunities` — Dharmapuri District Opportunities (labelled as potential opportunities)
15. `/resources` — Resources
16. `/resources/[slug]` — Resource Details
17. `/contact` — Contact & Partnership Enquiries
18. `/privacy` — Privacy Policy (editable template)
19. `/terms` — Terms and Conditions (editable template)
20. `/disclaimer` — Disclaimer
21. `not-found.tsx` — Custom 404 Page

### Authentication & Dashboards
- **Auth:** `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/callback`
- **Founder Dashboard (`/dashboard`):** Overview, Profile, My Startups, Applications, Mentorship, Event Registrations, Saved Resources, Notifications, Account Settings
- **Admin Console (`/admin`):** Overview & Stats, Users (role management), Startups Review (approve/reject), Programmes, Applications, Funding, Mentors, Events, Resources, Enquiries, Opportunities, EN/TA CMS Content, Audit Logs

### Bilingual Support (English & Tamil)
- Instant language toggle in the Navbar persisted via `dsf_lang` cookie.
- Typography: **Inter / Manrope** for English and **Noto Sans Tamil** for Tamil.

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Supabase env vars configured, the site automatically renders clearly labelled **DEMO DATA** so you can explore every page immediately.

## Supabase Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. In the **SQL Editor**, run [supabase/schema.sql](supabase/schema.sql) to create all 15+ tables, enums, indexes, `is_admin()`, role-escalation protection trigger, `handle_new_user()` trigger, and Row Level Security (RLS) policies.
3. Optionally run [supabase/seed.sql](supabase/seed.sql) for clearly labelled demo entries.
4. Create a storage bucket named `dsf-uploads` (limit: `5MB`, MIME types: `image/jpeg`, `image/png`, `image/webp`, `application/pdf`).
5. Copy your Project URL and Anon Key into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
   - Optional: `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL`
6. After registering your account, promote it to administrator once in the Supabase SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```

## Security Highlights
- Strict PostgreSQL **Row Level Security (RLS)** on every table.
- Database trigger `prevent_role_self_escalation()` blocks non-admins from changing their own `role` or `is_active` flag.
- Server-side `requireAdmin()` checks on all admin mutations + automatic `audit_logs`.
- Safe upload validation (`JPG/PNG/WebP/PDF`, max `5 MB`).
- Safe URL sanitization (`http`/`https` only) and `zod` input validation on all Server Actions.

## Deployment (Vercel)
1. Push the repository to GitHub/GitLab.
2. Import into Vercel and set all environment variables from `.env.example`.
3. Update Supabase Auth **Redirect URLs** to include `https://your-domain.com/auth/callback` and `https://your-domain.com/auth/reset-password`.
4. Deploy.

## Testing Checklist
```bash
npm run typecheck
npm run build
```
- Toggle between **EN** and **தமிழ்** across public pages, forms, and dashboards.
- Search and filter `/startups` by industry and stage.
- Submit `/submit-startup` with invalid file type/oversize file to confirm validation.
- Verify unauthenticated access to `/dashboard` and `/admin` redirects when Supabase is connected.
- Verify non-admin accounts cannot update `profiles.role` or call admin Server Actions.
