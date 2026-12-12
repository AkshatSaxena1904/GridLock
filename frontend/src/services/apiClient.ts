const API_BASE_URL =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1';

interface ApiCity {
  id: string;
  slug: string;
  name: string;
}

let cachedCitiesBySlug: Map<string, string> | null = null;

async function resolveBackendCityId(citySlug: string): Promise<string | null> {
  try {
    if (!cachedCitiesBySlug) {
      const res = await fetch(`${API_BASE_URL}/cities?limit=25&offset=0`);
      if (!res.ok) return null;
      const json = (await res.json()) as { success: boolean; data?: ApiCity[] };
      if (!json.success || !Array.isArray(json.data)) return null;
      cachedCitiesBySlug = new Map(json.data.map((c) => [c.slug, c.id]));
    }
    return cachedCitiesBySlug.get(citySlug) ?? null;
  } catch {
    return null;
  }
}

export async function persistDrawnRoadToBackend(params: {
  citySlug: string;
  name: string;
  coordinates: [number, number][];
  speedLimitKmh: number;
}): Promise<void> {
  try {
    const cityId = await resolveBackendCityId(params.citySlug);
    if (!cityId) return;

    await fetch(`${API_BASE_URL}/roads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cityId,
        name: params.name,
        locality: 'User Drawn',
        roadType: 'arterial',
        lanes: 2,
        speedLimitKmh: params.speedLimitKmh,
        coordinates: params.coordinates,
        oneWay: false,
      }),
    });
  } catch {
    // Keep offline/in-memory UX uninterrupted if backend is unavailable
  }
}

export async function persistPlacedSignalToBackend(params: {
  citySlug: string;
  coordinate: [number, number];
  cycleLengthSec: number;
  greenSplitSec: number;
}): Promise<void> {
  try {
    const cityId = await resolveBackendCityId(params.citySlug);
    if (!cityId) return;

    const greenSplitPercent = Math.round(
      (params.greenSplitSec / Math.max(2, params.cycleLengthSec)) * 100
    );

    await fetch(`${API_BASE_URL}/intersections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cityId,
        name: 'Custom Signalised Junction',
        locality: 'User Placed',
        coordinate: params.coordinate,
        hasTrafficSignal: true,
        signalTiming: {
          cycleLengthSec: params.cycleLengthSec,
          greenSplitPercent,
          transitSignalPriority: false,
          pedestrianPhaseSec: 8,
        },
      }),
    });
  } catch {
    // Keep offline/in-memory UX uninterrupted if backend is unavailable
  }
}

export async function triggerBackendSimulation(params: {
  projectId: string;
  scenarioId: string;
  timeOfDayMinutes: number;
}): Promise<unknown | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/simulations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: params.projectId,
        scenarioId: params.scenarioId,
        timeOfDayMinutes: params.timeOfDayMinutes,
        options: {
          maxIterations: 80,
          convergenceTolerance: 0.0001,
          includeHourlySweep: true,
        },
      }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
