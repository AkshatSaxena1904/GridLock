import type { FastifyInstance } from 'fastify';
import {
  cityFilterQuerySchema,
  paginationQuerySchema,
  parseOrThrow,
  uuidParamSchema,
} from '../../schemas/common.js';
import { listCitiesFromDb } from '../../repositories/city.repository.js';
import { sendSuccess } from '../../utils/response.js';
import { NotImplementedError } from '../../utils/errors.js';
import type { CitySummary } from '../../types/project.js';

const FOUNDATIONAL_INDIAN_CITIES: CitySummary[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'hyderabad-hitec',
    name: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    authorityLabel: 'GHMC · HMDA · Hyderabad Traffic Police',
    availability: 'available',
    centerPoint: { type: 'Point', coordinates: [78.382, 17.442] },
    defaultZoom: 13.5,
    mappedRoadSegments: 4850,
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'bengaluru-orr',
    name: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    authorityLabel: 'BBMP · DULT · Bengaluru Traffic Police',
    availability: 'available',
    centerPoint: { type: 'Point', coordinates: [77.6975, 12.9565] },
    defaultZoom: 13.7,
    mappedRoadSegments: 5100,
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'mumbai-bkc',
    name: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    authorityLabel: 'BMC · MMRDA · Mumbai Traffic Police',
    availability: 'available',
    centerPoint: { type: 'Point', coordinates: [72.8645, 19.0645] },
    defaultZoom: 14.1,
    mappedRoadSegments: 5800,
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    slug: 'delhi-central',
    name: 'New Delhi',
    state: 'Delhi NCT',
    country: 'India',
    authorityLabel: 'NDMC · UTTIPEC · Delhi Traffic Police',
    availability: 'available',
    centerPoint: { type: 'Point', coordinates: [77.2245, 28.6285] },
    defaultZoom: 14.0,
    mappedRoadSegments: 5400,
  },
];

/**
 * Workstream 2: Road Network & Mapping Data
 * Mounted at /api/v1/cities
 */
export async function citiesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request, reply) => {
    const { limit, offset } = parseOrThrow(paginationQuerySchema, request.query);
    try {
      const dbCities = await listCitiesFromDb(limit, offset);
      if (dbCities.length > 0) {
        return sendSuccess(reply, dbCities, 200, {
          total: dbCities.length,
          limit,
          offset,
        });
      }
    } catch (err) {
      request.log.debug({ err }, 'PostgreSQL unavailable; returning foundational city catalog');
    }

    const slice = FOUNDATIONAL_INDIAN_CITIES.slice(offset, offset + limit);
    return sendSuccess(reply, slice, 200, {
      total: FOUNDATIONAL_INDIAN_CITIES.length,
      limit,
      offset,
    });
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/cities/:id',
      'Developer 2 (Road Network & Mapping Data)'
    );
  });
}

/**
 * Workstream 2: Road Network & Mapping Data
 * Mounted at /api/v1/roads
 */
export async function roadsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(cityFilterQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/roads',
      'Developer 2 (Road Network & Mapping Data)'
    );
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/roads/:id',
      'Developer 2 (Road Network & Mapping Data)'
    );
  });
}

/**
 * Workstream 2: Road Network & Mapping Data
 * Mounted at /api/v1/intersections
 */
export async function intersectionsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/', async (request) => {
    parseOrThrow(cityFilterQuerySchema, request.query);
    throw new NotImplementedError(
      'GET /api/v1/intersections',
      'Developer 2 (Road Network & Mapping Data)'
    );
  });

  app.get('/:id', async (request) => {
    parseOrThrow(uuidParamSchema, request.params);
    throw new NotImplementedError(
      'GET /api/v1/intersections/:id',
      'Developer 2 (Road Network & Mapping Data)'
    );
  });
}
