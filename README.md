# ADAMTech — PGx Platform Mockup

High-fidelity product mockup for a pharmacogenomics (PGx) cohort stratification platform. This repo serves as the visual and interaction reference for the production MVP.

## What this is

An interactive mockup that demonstrates the core PGx platform experience: patient stratification by genotype, cohort filtering, and evidence-backed clinical insights. Currently backed by synthetic data for demonstration purposes.

## Tech stack

- **React 19** — UI framework
- **Tailwind CSS 3** — Styling
- **Recharts** — Data visualization
- **Lucide React** — Icons
- **Create React App** — Build tooling

## Getting started

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Build

```bash
npm run build
```

Outputs to `build/` for deployment.

## Project structure

```
src/
├── components/    # UI components
├── data/          # Synthetic data (demo only — not production schema)
└── App.js         # Root application
```

## Important notes

- `src/data/syntheticData.js` is demo-only. Do not treat it as a production data model.
- This mockup is the UX reference. The production app lives in a separate monorepo with a FastAPI + PostgreSQL backend.
- Clinical logic in this repo is illustrative. Production phenotype calling uses deterministic PGx rules with full provenance tracking.
