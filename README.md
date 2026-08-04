# Hillsong Berlin — App

A simple Progressive Web App (PWA): people open it in their phone's browser and
tap "Add to Home Screen" — it then behaves like an installed app (own icon,
full-screen, works offline for pages already visited), with **no App Store /
Play Store review needed**.

## Tech stack (kept deliberately simple)

- **Next.js 14** (React) — pages + API routes in one project, one deploy.
- **Tailwind CSS** — styling, matches the design tokens from the mockup
  (cream background, chapel green, brick red, Instrument Serif + IBM Plex Mono + Inter).
- **JSON files as the data layer** (`/data/*.json`) served through three API
  routes (`/api/resources`, `/api/sermons`, `/api/events`). This is
  intentionally the simplest possible "database" — a volunteer can edit these
  JSON files directly and redeploy, no database server to run or pay for.
- **Web app manifest + service worker** for installability and basic offline
  caching. No native code, no app-store accounts.

No backend server, no database, no auth to manage. When the church is ready
for non-developers to update content themselves, swap the JSON files for a
free tier of something like Supabase or Google Sheets-as-a-CMS — the API
routes are the only place that would need to change.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploying (so people can actually use it)

The simplest path is **Vercel** (made by the Next.js team, free tier is enough
for a church app):

1. Push this folder to a GitHub repo.
2. Go to vercel.com → "New Project" → import the repo → Deploy.
3. You'll get a URL like `hillsong-berlin.vercel.app` (or connect your own
   domain, e.g. `app.hillsongberlin.de`).
4. On a phone: open that URL in Safari (iOS) or Chrome (Android) → Share →
   "Add to Home Screen".

## Project structure

```
app/
  page.js               Home (service times, resource card deck, latest sermon)
  resources/page.js      Resource library with category filters
  watch/page.js           Sermon list
  calendar/page.js        Upcoming events
  api/
    resources/route.js    GET /api/resources?category=
    sermons/route.js      GET /api/sermons
    events/route.js       GET /api/events
components/               Shared UI (nav, cards, deck, colors)
data/                     resources.json / sermons.json / events.json — edit these to update content
public/
  manifest.json           PWA manifest
  sw.js                    Service worker (offline caching)
  icons/                   App icons
```

## Updating content

Right now, editing content means editing the JSON files in `/data` and
redeploying (takes ~1 minute on Vercel, or ask me to wire up a proper CMS —
happy to build that next if the team doesn't want to touch code at all).
