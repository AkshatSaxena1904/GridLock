# Gridlock — Collaborative Urban Traffic Simulation Platform

> **"What happens to my city if we change this road?"**

Gridlock is a dark-first, collaborative urban mobility sandbox built for citizens, students, urban planners, and policymakers to explore real city road networks, test corridor interventions (dedicated bus lanes, road closures, signal timing, speed limits), run traffic simulations, and evaluate before-vs-after trade-offs.

---

## Key Features (Frontend Prototype)

- **Dashboard / Overview**: Quick network statistics, recent simulation projects, available OpenStreetMap Indian city networks (Bengaluru, Mumbai, New Delhi, Hyderabad), and a modal workflow to create new simulation workspaces.
- **GIS Simulation Workspace**:
  - **MapLibre GL JS + deck.gl** interactive city map with OpenStreetMap dark basemap tiles, animated directional traffic flow particles (`ScatterplotLayer`), congestion-coded road corridors, bus routes, road closure overlays, and signalized intersections.
  - **Automatic SVG GIS Fallback** if WebGL is unavailable or tiles are offline, ensuring the workspace never renders an empty container.
  - **Collapsible Layer & Legend Panel** with live layer toggles and searchable corridor directory.
  - **Scenario Inspector & Editor** displaying road/intersection telemetry and interactive configuration panels for:
    1. **Add Bus Lane** (direction, 24h vs peak enforcement, lane count)
    2. **Close Road** (full pedestrianization, emergency-only, peak hours, transit access)
    3. **Modify Signal Timing** (cycle length, green split %, Transit Signal Priority)
    4. **Change Speed Limit** (posted speed slider, physical traffic calming)
  - **Collapsible Bottom Simulation Controls** with Run / Pause / Reset, multi-phase solver progress bar, interactive time-of-day scrubber (`06:00`–`22:00`), and instant **Before (Baseline) / After (Modified)** switching.
- **Results & Analytics**:
  - Baseline vs. Modified comparison across 5 core KPIs (Average travel time, Average vehicle speed, Total vehicle throughput, Congestion index, Public transport travel time).
  - Interactive **Recharts** visualizations: hourly traffic volume, transit travel time comparison, and corridor congestion distribution.
  - Road-level impact table with click-to-inspect navigation back to the map.
  - Balanced **Policy Trade-Off Summary** highlighting both measured benefits and spillover bottlenecks.
- **Explore Map & Platform Settings**: Browse calibrated city road networks and configure units, basemap rendering, and integration stubs.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + Framer Motion
- **Geospatial & Visualization**: MapLibre GL JS + deck.gl (`@deck.gl/core`, `@deck.gl/layers`, `@deck.gl/mapbox`) + Recharts
- **State Management**: Zustand
- **Icons**: Lucide React

---

## Project Structure

```text
src/
  components/
    analytics/
      ComparisonChart.tsx        # Hourly volume, transit time & congestion distribution charts
      ImpactSummary.tsx          # Balanced positive/negative trade-off synthesis
      MetricCard.tsx             # Baseline vs modified KPI card
    common/
      Badge.tsx
      Button.tsx
      Modal.tsx
    layout/
      AppSidebar.tsx             # Collapsible persistent navigation sidebar
      Topbar.tsx                 # Context bar, project switcher & presence indicators
    map/
      MapControls.tsx            # Zoom, 2.5D pitch, north reset, coordinate HUD
      MapLayers.tsx              # Toggleable GIS layers
      MapLegend.tsx              # Congestion scale & symbology
      MapView.tsx                # MapLibre GL JS + deck.gl + SVG fallback map
    simulation/
      CreateSimulationModal.tsx  # New project creation modal
      ModificationCard.tsx       # Active scenario modification item
      ScenarioEditor.tsx         # Telemetry inspector + 4 modification editors
      SimulationControls.tsx     # Playback, time-of-day scrubber & scenario toggle
  data/
    mockSimulations.ts           # Pre-seeded multi-city urban planning projects
    mockTrafficData.ts           # Geospatially accurate road/signal networks
  hooks/
    useSimulationRunner.ts       # Simulation progress & time-sweep controller
  pages/
    Dashboard.tsx
    SimulationWorkspace.tsx
    ExploreMap.tsx
    Analytics.tsx
    Settings.tsx
  services/
    collaborationClient.ts       # Abstraction prepared for Yjs + WebSockets
    simulationEngine.ts          # Abstraction prepared for Rust/WASM + Web Workers
  store/
    useAppStore.ts               # UI navigation, panel state & preferences
    useScenarioStore.ts          # Projects, layers, modifications & run state
  types/
    simulation.ts                # Simulation, Scenario, ScenarioModification types
    traffic.ts                   # Road, Intersection, TrafficMetrics, MapLayer types
  utils/
    formatters.ts                # Units, colors & numeric formatters
    trafficModel.ts              # Deterministic BPR-inspired mock spillover model
```

---

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm `>= 9`

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Future Backend & Engine Integration Roadmap

The frontend architecture separates presentation components from state stores (`src/store/`) and service contracts (`src/services/`), ready for Stage 2 integration:

1. **Rust + WebAssembly Simulation Kernel (`src/services/simulationEngine.ts`)**: Swap `MockSimulationEngine` for a Web Worker executing a compiled Rust BPR / micro-simulation WASM module.
2. **Real-Time Collaboration (`src/services/collaborationClient.ts`)**: Connect `ICollaborationClient` to `y-websocket` + Yjs CRDT shared arrays for multi-planner live editing and cursor presence.
3. **Backend & Spatial Database**: Persist `Simulation`, `Scenario`, and GeoJSON road overlays via Fastify + PostgreSQL/PostGIS and ingest arbitrary city bounding boxes through the OpenStreetMap Overpass API.
4. **Authentication**: Wire Clerk or Supabase Auth for team workspaces and role-based scenario publishing.
