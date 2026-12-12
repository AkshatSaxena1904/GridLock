import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  doublePrecision,
  boolean,
  jsonb,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';
import { postgisLineString, postgisPoint, postgisPolygon } from '../postgis.js';
import type { SignalTiming, VehicleComposition } from '../../types/network.js';

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  fullName: varchar('full_name', { length: 160 }).notNull(),
  role: varchar('role', { length: 48 }).notNull().default('planner'),
  agency: varchar('agency', { length: 160 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const cities = pgTable('cities', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 80 }).notNull().unique(),
  name: varchar('name', { length: 120 }).notNull(),
  state: varchar('state', { length: 120 }).notNull(),
  country: varchar('country', { length: 80 }).notNull().default('India'),
  authorityLabel: varchar('authority_label', { length: 200 }).notNull(),
  availability: varchar('availability', { length: 32 }).notNull().default('available'),
  centerPoint: postgisPoint('center_point').notNull(),
  boundary: postgisPolygon('boundary'),
  defaultZoom: doublePrecision('default_zoom').notNull().default(13.5),
  mappedRoadSegments: integer('mapped_road_segments').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const roads = pgTable(
  'roads',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    cityId: uuid('city_id')
      .notNull()
      .references(() => cities.id, { onDelete: 'cascade' }),
    osmWayId: varchar('osm_way_id', { length: 64 }).notNull(),
    name: varchar('name', { length: 240 }).notNull(),
    locality: varchar('locality', { length: 160 }).notNull(),
    roadType: varchar('road_type', { length: 48 }).notNull().default('arterial'),
    lanes: integer('lanes').notNull().default(4),
    carriagewayWidthM: doublePrecision('carriageway_width_m').notNull().default(14),
    footpathWidthM: doublePrecision('footpath_width_m').notNull().default(1.8),
    speedLimitKmh: integer('speed_limit_kmh').notNull().default(45),
    lengthMeters: doublePrecision('length_meters').notNull().default(1000),
    geometry: postgisLineString('geometry').notNull(),
    baseVolumeVph: integer('base_volume_vph').notNull().default(1500),
    baseSpeedKmh: doublePrecision('base_speed_kmh').notNull().default(24),
    baseCongestionScore: doublePrecision('base_congestion_score').notNull().default(0.6),
    baseComposition: jsonb('base_composition').$type<VehicleComposition>().notNull(),
    hasBusRoute: boolean('has_bus_route').notNull().default(false),
    hasMetroAlignment: boolean('has_metro_alignment').notNull().default(false),
    busRidershipDaily: integer('bus_ridership_daily').notNull().default(0),
    oneWay: boolean('one_way').notNull().default(false),
    metadata: jsonb('metadata').$type<Record<string, unknown>>(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_roads_city_id').on(table.cityId),
    index('idx_roads_osm_way_id').on(table.osmWayId),
  ]
);

export const intersections = pgTable(
  'intersections',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    cityId: uuid('city_id')
      .notNull()
      .references(() => cities.id, { onDelete: 'cascade' }),
    osmNodeId: varchar('osm_node_id', { length: 64 }).notNull(),
    name: varchar('name', { length: 240 }).notNull(),
    locality: varchar('locality', { length: 160 }).notNull(),
    junctionType: varchar('junction_type', { length: 48 }).notNull().default('signalized'),
    geometry: postgisPoint('geometry').notNull(),
    connectedRoadIds: jsonb('connected_road_ids').$type<string[]>().notNull().default([]),
    hasTrafficSignal: boolean('has_traffic_signal').notNull().default(true),
    signalTiming: jsonb('signal_timing').$type<SignalTiming>().notNull(),
    avgDelaySec: doublePrecision('avg_delay_sec').notNull().default(45),
    queueLengthMeters: doublePrecision('queue_length_meters').notNull().default(150),
    pedestrianVolumePph: integer('pedestrian_volume_pph').notNull().default(2000),
    hasPedestrianCrossing: boolean('has_pedestrian_crossing').notNull().default(true),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_intersections_city_id').on(table.cityId),
    index('idx_intersections_osm_node_id').on(table.osmNodeId),
  ]
);
