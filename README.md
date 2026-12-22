# Medication Lookup

A plain-language medication lookup tool for a community health clinic. A patient or volunteer types a generic or brand name and gets what the medication is for, how to take it, the warnings and the common side effects.

Built from a written product brief: a clinic that had lost its medication database needed something patients could use on a phone, including patients with limited English and little experience with apps.

> This is a demonstration project with a small sample data set. It is not medical advice and is not a substitute for a pharmacist or doctor.

## What it does

- **Search as you type** across generic and brand names, case-insensitive, with partial matches.
- **One clear result card** per medication: primary use, how to take it, warnings (visually set apart) and common side effects.
- **Helpful empty state.** When nothing matches, the app lists every medication it has so the person can tap one.
- **Admin page** at `/admin` to add, edit and remove medications without touching code.
- **Built for accessibility:** high-contrast colors, 16px minimum text, 44px minimum touch targets, and a layout that works from 320px phones up.

## How it's put together

```
client/   React + TypeScript + Vite, Tailwind CSS, shadcn/ui, TanStack Query
server/   Express + TypeScript: routes.ts (REST API), seed.ts (loads medications.csv)
shared/   schema.ts: Drizzle ORM schema with Zod validation
```

**API:** `GET /api/medications?q=`, `GET /api/medications/:id`, `POST /api/medications`, `PATCH /api/medications/:id`, `DELETE /api/medications/:id`.

The starting data is a 10-medication CSV (`server/medications.csv`).

## Status

A prototype. The admin page has no login yet, so it should not be deployed publicly as-is.

## Run it

Requires Node.js 18+ and a PostgreSQL database.

```bash
npm install
npm run db:push
npm run dev
```

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |

## About

Built by Sekeitha Osborne.

[LinkedIn](https://www.linkedin.com/in/sekeitha-osborne-ab43ab45/) | [More projects](https://github.com/sekeithao-ailab)
