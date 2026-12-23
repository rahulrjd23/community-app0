# Kinora

Kinora is an original social networking application built with Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL and Supabase. This repository is the **first runnable full-stack increment**, not the completed 21-section platform.

## Implemented in this increment

- Responsive app shell, desktop sidebar, mobile navigation, dark mode, loading skeletons and error boundary.
- Supabase email/password registration and login, Google OAuth hook, email verification callback, password recovery, logout and protected routes.
- Registration details: name, username, email, password, date of birth and optional avatar upload.
- Prisma relational schema covering users, privacy profiles, friendships, follows, posts, media, polls, reactions, threaded comments, stories, conversations, messages, notifications, groups, listings, reports, blocks and saved posts.
- Text/image/video post creation (up to four validated files), editing, soft deletion, saving, sharing and reporting.
- Six reactions, optimistic reaction UI, comments and one-level replies.
- Feed ranking using friendship/follow relationship, engagement, recency and hashtags from recent viewer reactions.
- Profile pages, profile/privacy settings, friend request send/cancel/accept, friends page and saved posts page.
- Notifications page with mark-all-read and global people/post/group search.
- Twenty clearly labelled development seed profiles plus posts, comments, reactions, relationships, stories, groups and a sample conversation.

## Deliberately not claimed as implemented

Stories UI/creation, realtime messaging, full notification dropdown/preferences, groups UI and moderation tools, video feed, marketplace UI, admin dashboard, production caching, automated end-to-end tests and payment functionality are later-phase work. Database models for several of these exist, but a model alone is not a working feature. Navigation entries for future sections are visibly disabled and labelled “SOON”.

## Requirements

- Node.js 20.9+ (Node 22 LTS recommended)
- A Supabase project with PostgreSQL and Storage
- npm 10+

## Local setup

1. Copy `.env.example` to `.env` and fill every value. Use the Supabase pooled connection for `DATABASE_URL` and the direct connection for `DIRECT_URL`.
2. Install dependencies and generate the Prisma client:

```bash
npm install
npx prisma generate
```

3. Create and apply the initial migration:

```bash
npx prisma migrate dev --name init
```

4. In Supabase Storage, create **public** buckets named `post-media` and `avatars`. Public URLs are used only for public social content in this increment. Do not use these buckets for private attachments. Add authenticated owner policies; a starting point is below.

5. Enable Email auth. For Google, enable the Google provider and add `http://localhost:3000/auth/callback` plus your production callback to Authentication → URL Configuration → Redirect URLs.

6. Seed and start:

```bash
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`. Seed users are visibly marked `[seed]`; they are database fixtures, not login credentials.

## Storage policy starting point

Run in Supabase SQL editor after creating the buckets. Review policies against your security requirements before production use.

```sql
create policy "Authenticated users upload own post media"
on storage.objects for insert to authenticated
with check (bucket_id = 'post-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Public read post media"
on storage.objects for select to public using (bucket_id = 'post-media');
create policy "Authenticated users upload own avatar"
on storage.objects for insert to authenticated
with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users update own avatar"
on storage.objects for update to authenticated
using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Public read avatars"
on storage.objects for select to public using (bucket_id = 'avatars');
```

## Commands

```bash
npm run dev             # development server
npm run typecheck       # TypeScript checks
npm test                # feed-ranking unit tests
npm run build           # production build
npm run start           # run production server
npm run prisma:migrate  # local migration workflow
npm run prisma:deploy   # apply committed migrations in production
npm run prisma:seed     # development fixtures only
```

## Deployment

1. Push this directory to a Git repository and import it in Vercel.
2. Add all `.env.example` variables in Vercel Project Settings → Environment Variables. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; it is not currently needed by the application code.
3. Set the build command to `npm run build` and run `npx prisma migrate deploy` against production before directing traffic to the deployment.
4. Add `https://YOUR_DOMAIN/auth/callback` to Supabase redirect URLs and set `NEXT_PUBLIC_APP_URL=https://YOUR_DOMAIN`.
5. Run the seed only against a disposable development database. Never seed production with fixture accounts.

## Architecture and security notes

- Server routes obtain the user through Supabase `auth.getUser()` and map it to the Prisma user. Post edits/deletes constrain mutations by `authorId`.
- Zod validates request bodies; Prisma parameterisation prevents SQL injection; React escapes rendered text by default.
- Mutating JSON/form endpoints check same-origin requests. In-memory write rate limiting is a development baseline, not a distributed production limiter; use Upstash Redis or an equivalent shared limiter before scaling beyond one instance.
- File type and size are validated server-side. Production should also inspect magic bytes, transcode media and malware-scan uploads.
- Security headers are configured in `next.config.ts`. Add a carefully tested Content Security Policy when finalising external media providers.
- Private/friends visibility needs a central authorisation policy and deeper endpoint tests before it can be considered complete. Do not treat the current visibility fields as a finished privacy system.
- Cursor pagination currently uses an offset into a bounded, ranked candidate set. Replace it with a stable score cursor and caching for large-scale use.

## Verification status

Source-level checks are included, but dependency installation, Prisma engine validation, browser interaction and deployment require your Node/Supabase environment. Run `npm run typecheck`, `npm test`, `npm run build`, then test the complete auth/upload/feed flow against a development Supabase project before treating the increment as runnable in your environment.
