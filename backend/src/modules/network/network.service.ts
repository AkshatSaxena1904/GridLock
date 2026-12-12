import {
  cityExistsInDb,
  findCityByIdFromDb,
  listCitiesWithTotalFromDb,
  type CityNetworkDetail,
  type PaginatedResult,
} from '../../repositories/city.repository.js';
import type { Intersection, Road } from '../../types/network.js';
import type { CitySummary } from '../../types/project.js';
import { AppError, DatabaseError, NotFoundError } from '../../utils/errors.js';
import {
  findIntersectionByIdFromDb,
  findRoadByIdFromDb,
  insertIntersectionIntoDb,
  insertRoadIntoDb,
  listIntersectionsFromDb,
  listRoadsFromDb,
} from './network.repository.js';
import type {
  CityDetailQuery,
  CreateIntersectionBody,
  CreateRoadBody,
  ListCitiesQuery,
  ListIntersectionsQuery,
  ListRoadsQuery,
} from './network.schema.js';
import { SEED_CITIES } from './network.seed-data.js';

export const FOUNDATIONAL_INDIAN_CITIES: CitySummary[] = SEED_CITIES;

async function runDbQuery<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new DatabaseError('PostgreSQL/PostGIS spatial query failed');
  }
}

export async function getCities(
  query: ListCitiesQuery
): Promise<{ result: PaginatedResult<CitySummary>; usedFallback: boolean }> {
  try {
    const dbResult = await listCitiesWithTotalFromDb(query);
    if (dbResult.total > 0 || query.bbox || query.availability) {
      return { result: dbResult, usedFallback: false };
    }
  } catch {
    // Fall back to foundational catalog only when unfiltered catalog is requested without DB
    if (query.bbox || query.availability) {
      throw new DatabaseError('PostgreSQL/PostGIS spatial query failed');
    }
  }

  const slice = FOUNDATIONAL_INDIAN_CITIES.slice(
    query.offset,
    query.offset + query.limit
  );
  return {
    result: { items: slice, total: FOUNDATIONAL_INDIAN_CITIES.length },
    usedFallback: true,
  };
}

export async function getCityById(
  cityId: string,
  query: CityDetailQuery
): Promise<CityNetworkDetail> {
  return runDbQuery(async () => {
    const city = await findCityByIdFromDb(cityId, query.bbox);
    if (!city) {
      throw new NotFoundError('City', cityId);
    }
    return city;
  });
}

async function ensureCityExistsIfProvided(cityId?: string): Promise<void> {
  if (!cityId) return;
  const exists = await cityExistsInDb(cityId);
  if (!exists) {
    throw new NotFoundError('City', cityId);
  }
}

export async function getRoads(query: ListRoadsQuery): Promise<PaginatedResult<Road>> {
  return runDbQuery(async () => {
    const result = await listRoadsFromDb(query);
    if (result.total === 0) {
      await ensureCityExistsIfProvided(query.cityId);
    }
    return result;
  });
}

export async function getRoadById(roadId: string): Promise<Road> {
  return runDbQuery(async () => {
    const road = await findRoadByIdFromDb(roadId);
    if (!road) {
      throw new NotFoundError('Road', roadId);
    }
    return road;
  });
}

export async function getIntersections(
  query: ListIntersectionsQuery
): Promise<PaginatedResult<Intersection>> {
  return runDbQuery(async () => {
    const result = await listIntersectionsFromDb(query);
    if (result.total === 0) {
      await ensureCityExistsIfProvided(query.cityId);
    }
    return result;
  });
}

export async function getIntersectionById(intersectionId: string): Promise<Intersection> {
  return runDbQuery(async () => {
    const intersection = await findIntersectionByIdFromDb(intersectionId);
    if (!intersection) {
      throw new NotFoundError('Intersection', intersectionId);
    }
    return intersection;
  });
}

function approxPolylineLengthMeters(coords: [number, number][]): number {
  let total = 0;
  for (let i = 1; i < coords.length; i++) {
    const a = coords[i - 1]!;
    const b = coords[i]!;
    const dLat = ((b[1] - a[1]) * Math.PI) / 180;
    const dLng = ((b[0] - a[0]) * Math.PI) / 180;
    const lat1 = (a[1] * Math.PI) / 180;
    const lat2 = (b[1] * Math.PI) / 180;
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    total += 2 * 6_371_000 * Math.asin(Math.sqrt(h));
  }
  return Math.max(25, Math.round(total));
}

export async function createRoad(body: CreateRoadBody): Promise<Road> {
  return runDbQuery(async () => {
    await ensureCityExistsIfProvided(body.cityId);
    const lengthMeters =
      body.lengthMeters ?? approxPolylineLengthMeters(body.coordinates);
    return insertRoadIntoDb({
      cityId: body.cityId,
      name: body.name,
      locality: body.locality,
      roadType: body.roadType,
      lanes: body.lanes,
      speedLimitKmh: body.speedLimitKmh,
      lengthMeters,
      coordinates: body.coordinates,
      oneWay: body.oneWay,
    });
  });
}

export async function createIntersection(
  body: CreateIntersectionBody
): Promise<Intersection> {
  return runDbQuery(async () => {
    await ensureCityExistsIfProvided(body.cityId);
    return insertIntersectionIntoDb({
      cityId: body.cityId,
      name: body.name,
      locality: body.locality,
      coordinate: body.coordinate,
      hasTrafficSignal: body.hasTrafficSignal,
      signalTiming: body.signalTiming,
    });
  });
}
