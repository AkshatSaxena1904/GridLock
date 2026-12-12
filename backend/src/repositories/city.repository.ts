import { sql } from 'drizzle-orm';
import { db } from '../db/client.js';
import { cities } from '../db/schema/index.js';
import type { CitySummary } from '../types/project.js';
import type { GeoJsonPoint, GeoJsonPolygon } from '../types/network.js';

/**
 * Foundational PostGIS repository example for Workstream 2 (Road Network & Mapping).
 * Uses ST_AsGeoJSON so PostGIS geometry columns serialize cleanly to GeoJSON DTOs.
 */
export async function listCitiesFromDb(
  limit: number,
  offset: number
): Promise<CitySummary[]> {
  const rows = await db
    .select({
      id: cities.id,
      slug: cities.slug,
      name: cities.name,
      state: cities.state,
      country: cities.country,
      authorityLabel: cities.authorityLabel,
      availability: cities.availability,
      centerGeoJson: sql<string>`ST_AsGeoJSON(${cities.centerPoint})`,
      boundaryGeoJson: sql<string | null>`ST_AsGeoJSON(${cities.boundary})`,
      defaultZoom: cities.defaultZoom,
      mappedRoadSegments: cities.mappedRoadSegments,
    })
    .from(cities)
    .limit(limit)
    .offset(offset);

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    state: row.state,
    country: row.country,
    authorityLabel: row.authorityLabel,
    availability: row.availability === 'available' ? 'available' : 'sample',
    centerPoint: JSON.parse(row.centerGeoJson) as GeoJsonPoint,
    boundary: row.boundaryGeoJson
      ? (JSON.parse(row.boundaryGeoJson) as GeoJsonPolygon)
      : null,
    defaultZoom: row.defaultZoom,
    mappedRoadSegments: row.mappedRoadSegments,
  }));
}
