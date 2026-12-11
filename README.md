# Gridlock — Urban Traffic Planning & Decision-Support Platform (India B2G)

> **"Understand your city's traffic. Experiment with better streets."**

Gridlock is a B2G urban mobility simulation and decision-support platform designed for Indian traffic authorities, municipal corporations, urban development authorities (GHMC, HMDA, BBMP/DULT, BMC/MMRDA, NDMC/UTTIPEC), and urban planning consultants.

---

## Five-Module B2G Architecture

1. **Command Centre** (`#/command-centre`): Executive planning overview, approval pipeline status, horizontal statistics strip, active Indian planning projects, and geospatial city network launcher.
2. **Network Intelligence** (`#/network`): Indian road network exploration (prioritising **Hyderabad: HITEC City, Madhapur, Gachibowli, Jubilee Hills, Banjara Hills** alongside Bengaluru, Mumbai, New Delhi, Chennai, and Pune) with IRC-106 PCU/hr load, LOS (A–F), bottleneck ranking, and 7-mode Indian vehicle composition (two-wheelers, cars, auto-rickshaws, city buses, trucks, cyclists, pedestrians).
3. **Intervention Designer** (`#/interventions`): Interactive MapLibre GL JS + deck.gl GIS workspace to design Indian street interventions (dedicated bus lanes, signal retiming & bus priority, footpath & auto-rickshaw bays, pedestrian-only / access restrictions, junction redesign, speed calming & parking control), run simulations, and sweep IST time-of-day peaks.
4. **Impact Assessment** (`#/impact`): Before-vs-after KPI deltas, modal impact breakdown by Indian road-user class, spillover risk & enforcement mitigation guidance, indicative INR CAPEX (`₹ Cr`), corridor-level LOS table, and DPR JSON export.
5. **Collaborative Planning** (`#/collaborate`): Multi-agency review workflow (`Draft → Technical review → Authority review → Approved`), spatially anchored corridor/junction comments, and inter-agency sign-off checklist.

---

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion
- **Geospatial & Visualization**: MapLibre GL JS + deck.gl (`@deck.gl/core`, `@deck.gl/layers`, `@deck.gl/mapbox`) + Recharts
- **State Management**: Zustand (`useAppStore`, `useProjectStore`)
- **Icons**: Lucide React

---

## Repository Layout

```text
gridlock/
  frontend/   # React + TypeScript + Vite + MapLibre GL JS + deck.gl application
  backend/    # Reserved for Node.js + Fastify + PostgreSQL/PostGIS & Yjs collaboration server
```

## Running Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Typecheck & Build

```bash
cd frontend
npm run typecheck
npm run build
```

---

## Future Stage 2 Integration Points

- **Simulation Engine** (`src/services/simulationEngine.ts`): Prepared to swap the client-side IRC-106 PCU BPR solver for a Rust/WebAssembly micro/meso-simulation kernel in a Web Worker.
- **Real-Time Collaboration** (`src/services/collaborationClient.ts`): Prepared for Yjs CRDT + WebSockets multi-agency editing and review presence.
- **Geospatial Data & Persistence**: Modular city networks (`src/data/cities/`) ready for live OpenStreetMap Overpass API and Fastify + PostgreSQL/PostGIS ingestion.
