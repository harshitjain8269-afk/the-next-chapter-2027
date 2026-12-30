# The Next Chapter — 2027

A React + TypeScript + Vite frontend concept for a cinematic New Year reflection experience.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## What's implemented in this frontend preview

- Midnight & gold visual system with responsive layouts
- Three.js / React Three Fiber animated portal scene
- Opening letter and guided one-question-at-a-time journey
- Reflection chapters and humorous interruptions
- Rule-based personality reveal and downloadable text keepsake
- Anonymous community wall preview with reactions and topic filters
- Secret orb interaction
- Contact preference UI preview
- Admin dashboard visual preview

## Important: backend is not connected

This is a frontend preview, not a production-ready multi-user application. It currently keeps journey answers in React memory only. The community wall uses sample posts and in-session state. Contact details are deliberately not persisted or submitted. The admin page is only a visual preview and does not provide real authentication or private data access.

Before sharing publicly, connect a secure backend/database and implement server-side validation, authentication, authorization, privacy controls, rate limiting, moderation/reporting, and secure CSV exports. Never collect real contact details until that backend is configured and tested.

The admin preview is not protected by real authentication. Do not treat it as a secure admin area.
