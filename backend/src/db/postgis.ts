import { customType } from 'drizzle-orm/pg-core';

/**
 * PostGIS geometry custom column helpers (WGS84 / EPSG:4326).
 * Values are written/read as GeoJSON strings or WKT via ST_GeomFromGeoJSON / ST_AsGeoJSON
 * in repository queries while keeping PostgreSQL columns strictly typed as PostGIS geometry.
 */
export const postgisPoint = customType<{ data: string; driverData: string }>({
  dataType() {
    return 'geometry(Point, 4326)';
  },
});

export const postgisLineString = customType<{ data: string; driverData: string }>({
  dataType() {
    return 'geometry(LineString, 4326)';
  },
});

export const postgisPolygon = customType<{ data: string; driverData: string }>({
  dataType() {
    return 'geometry(Polygon, 4326)';
  },
});
