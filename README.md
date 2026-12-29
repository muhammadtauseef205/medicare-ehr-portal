# MediCare Desk — Clinical EHR & Patient Appointments Portal

[![CI](https://github.com/muhammadtauseef205/medicare-ehr-portal/actions/workflows/ci.yml/badge.svg)](https://github.com/muhammadtauseef205/medicare-ehr-portal/actions/workflows/ci.yml)

A responsive clinical Electronic Health Record (EHR) & patient triage dashboard built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS v4**.

> **Note**: All patient names, vitals, medications, and visit notes in this application are 100% synthetic demo data created strictly for portfolio demonstration.

## Key Features

- **Patient Triage & Appointments Queue**: Filter patients live by status (`Checked In`, `In Consultation`, `Scheduled`, `Completed`), department, or search query (name, MRN, physician, chief complaint).
- **Clinical Chart Inspector**: View patient demographics, high-visibility Allergy Alert banners, active medications, and 1-click visit status progression.
- **Live Vitals Recording**: Inspect Blood Pressure, Heart Rate, SpO2, and Temperature—and record updated vitals directly inline.
- **Clinical Visit Notes**: Append timestamped clinical observations & follow-up plans directly into the patient's chart timeline.
- **Schedule & Check In Visit Modal**: Add new synthetic appointments into the triage queue with department, priority, and allergy fields.
- **Persistent State & Dark/Light Mode**: Hydration-safe `useSyncExternalStore` + `localStorage` persistence with a 1-click Demo Reset control.

## Tech Stack

- **Framework**: Next.js (App Router) + React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Run Locally & Test

```bash
npm install
npm test      # Run Vitest unit tests
npm run lint  # Run ESLint
npm run build # Build production bundle
npm run dev   # Start local dev server
```

---

Built by **Muhammad Tauseef** · [Portfolio](https://muhammad-tauseef.vercel.app/) · [GitHub](https://github.com/muhammadtauseef205)
