import type maplibregl from 'maplibre-gl';
import type { CityNetwork } from '../../types/simulation';
import type { TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { getCongestionColor } from '../../utils/formatters';
import type { MapBasemapStyle } from '../../store/useAppStore';

export const OSM_BASEMAP_LAYER_IDS = [
  'osm-water',
  'osm-waterway',
  'osm-park',
  'osm-building',
  'osm-roads-minor',
  'osm-roads-major',
  'osm-roads-highway',
  'osm-rail',
  'osm-road-labels',
  'osm-place-labels',
] as const;

export function buildRoadsGeoJson(
  network: CityNetwork,
  flows: Record<string, TrafficFlow>,
  selectedTarget: SelectedTarget | null
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: network.roads.map((road) => {
      const st = flows[road.id];
      const congestionColor = st ? getCongestionColor(st.congestionLevel) : '#22C55E';
      const isSelected = selectedTarget?.type === 'road' && selectedTarget.id === road.id;
      return {
        type: 'Feature',
        id: road.id,
        properties: {
          id: road.id,
          name: road.name,
          locality: road.locality,
          roadType: road.roadType,
          congestionColor,
          congestionScore: st?.congestionScore ?? road.baseCongestionScore,
          isClosed: st?.isClosed ?? false,
          hasBusRoute: road.hasBusRoute,
          hasDedicatedBusLane: st?.hasDedicatedBusLane ?? false,
          isSelected,
          lanes: road.lanes,
        },
        geometry: {
          type: 'LineString',
          coordinates: road.coordinates,
        },
      };
    }),
  };
}

export function buildIntersectionsGeoJson(
  network: CityNetwork,
  selectedTarget: SelectedTarget | null
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: network.intersections.map((node) => {
      const isSelected =
        selectedTarget?.type === 'intersection' && selectedTarget.id === node.id;
      return {
        type: 'Feature',
        id: node.id,
        properties: {
          id: node.id,
          name: node.name,
          hasTrafficSignal: node.hasTrafficSignal,
          tsp: node.signalTiming.transitSignalPriority,
          isSelected,
        },
        geometry: {
          type: 'Point',
          coordinates: node.coordinates,
        },
      };
    }),
  };
}

export function buildContextGeoJson(network: CityNetwork): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: network.contextSegments.map((coords, idx) => ({
      type: 'Feature',
      properties: { id: `ctx-${idx}` },
      geometry: {
        type: 'LineString',
        coordinates: coords,
      },
    })),
  };
}

export function buildWaterGeoJson(network: CityNetwork): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: (network.waterPolygons ?? []).map((ring, idx) => ({
      type: 'Feature',
      properties: { id: `water-${idx}` },
      geometry: {
        type: 'Polygon',
        coordinates: [ring],
      },
    })),
  };
}

export function buildMetroGeoJson(network: CityNetwork): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: (network.metroAlignments ?? []).map((line, idx) => ({
      type: 'Feature',
      properties: { id: `metro-${idx}`, name: line.name, color: line.color },
      geometry: {
        type: 'LineString',
        coordinates: line.coordinates,
      },
    })),
  };
}

export function buildDarkMapStyle(params: {
  basemapStyle: MapBasemapStyle;
  waterGeoJson: GeoJSON.FeatureCollection;
  contextGeoJson: GeoJSON.FeatureCollection;
  metroGeoJson: GeoJSON.FeatureCollection;
  roadsGeoJson: GeoJSON.FeatureCollection;
  intersectionsGeoJson: GeoJSON.FeatureCollection;
}): maplibregl.StyleSpecification {
  const {
    basemapStyle,
    waterGeoJson,
    contextGeoJson,
    metroGeoJson,
    roadsGeoJson,
    intersectionsGeoJson,
  } = params;

  const osmVis = basemapStyle === 'dark-osm' ? 'visible' : 'none';
  const gridVis = basemapStyle === 'tactical-grid' ? 'visible' : 'none';

  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      openmaptiles: {
        type: 'vector',
        url: 'https://tiles.openfreemap.org/planet',
        attribution: '© OpenStreetMap contributors · OpenFreeMap',
      },
      water: { type: 'geojson', data: waterGeoJson },
      context: { type: 'geojson', data: contextGeoJson },
      metro: { type: 'geojson', data: metroGeoJson },
      roads: { type: 'geojson', data: roadsGeoJson },
      intersections: { type: 'geojson', data: intersectionsGeoJson },
    },
    layers: [
      {
        id: 'bg-canvas',
        type: 'background',
        paint: { 'background-color': '#0B1016' },
      },
      // --- Keyless OpenStreetMap Vector Basemap (OpenFreeMap) ---
      {
        id: 'osm-park',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'park',
        layout: { visibility: osmVis },
        paint: {
          'fill-color': '#0F1C21',
          'fill-opacity': 0.85,
        },
      },
      {
        id: 'osm-water',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'water',
        layout: { visibility: osmVis },
        paint: {
          'fill-color': '#0D1F32',
        },
      },
      {
        id: 'osm-waterway',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'waterway',
        layout: { visibility: osmVis },
        paint: {
          'line-color': '#0D1F32',
          'line-width': 1.5,
        },
      },
      {
        id: 'osm-building',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'building',
        minzoom: 13,
        layout: { visibility: osmVis },
        paint: {
          'fill-color': '#121B25',
          'fill-outline-color': '#182432',
          'fill-opacity': 0.8,
        },
      },
      {
        id: 'osm-roads-minor',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        minzoom: 12,
        filter: ['in', 'class', 'minor', 'service', 'track', 'path'],
        layout: { visibility: osmVis, 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#1A2634',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.5, 16, 2.2],
        },
      },
      {
        id: 'osm-roads-major',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'tertiary', 'secondary', 'primary'],
        layout: { visibility: osmVis, 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#233345',
          'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.8, 15, 3.6],
        },
      },
      {
        id: 'osm-roads-highway',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['in', 'class', 'motorway', 'trunk'],
        layout: { visibility: osmVis, 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#2E4259',
          'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.2, 15, 4.8],
        },
      },
      {
        id: 'osm-rail',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: ['==', 'class', 'rail'],
        layout: { visibility: osmVis },
        paint: {
          'line-color': '#25384C',
          'line-width': 1.2,
          'line-dasharray': [3, 3],
        },
      },
      {
        id: 'osm-road-labels',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'transportation_name',
        minzoom: 13,
        layout: {
          visibility: osmVis,
          'symbol-placement': 'line',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 10,
          'text-max-angle': 30,
        },
        paint: {
          'text-color': '#738496',
          'text-halo-color': '#0B1016',
          'text-halo-width': 1.4,
        },
      },
      {
        id: 'osm-place-labels',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        filter: ['in', 'class', 'city', 'town', 'suburb', 'neighbourhood', 'quarter'],
        layout: {
          visibility: osmVis,
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 10, 11, 14, 13],
          'text-letter-spacing': 0.04,
        },
        paint: {
          'text-color': '#91A0AF',
          'text-halo-color': '#0B1016',
          'text-halo-width': 1.8,
        },
      },
      // --- Tactical Offline Context Layers (shown when basemapStyle === 'tactical-grid') ---
      {
        id: 'water-fill',
        type: 'fill',
        source: 'water',
        layout: { visibility: gridVis },
        paint: {
          'fill-color': '#102132',
          'fill-opacity': 0.65,
        },
      },
      {
        id: 'context-roads',
        type: 'line',
        source: 'context',
        layout: { visibility: gridVis },
        paint: {
          'line-color': '#1D2A38',
          'line-width': 1.4,
          'line-opacity': 0.72,
        },
      },
      // --- Gridlock Simulation & Traffic Overlays ---
      {
        id: 'metro-corridors',
        type: 'line',
        source: 'metro',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#38BDF8',
          'line-width': 2.2,
          'line-dasharray': [4, 3],
          'line-offset': -5,
          'line-opacity': 0.8,
        },
      },
      {
        id: 'road-casing',
        type: 'line',
        source: 'roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#080C11',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 5, 15, 10],
          'line-opacity': 0.9,
        },
      },
      {
        id: 'road-base',
        type: 'line',
        source: 'roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#334457',
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 3, 15, 6],
        },
      },
      {
        id: 'road-congestion',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isClosed'], false],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['get', 'congestionColor'],
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 3.2, 15, 6.2],
          'line-opacity': 0.88,
        },
      },
      {
        id: 'road-bus-routes',
        type: 'line',
        source: 'roads',
        filter: [
          'any',
          ['==', ['get', 'hasBusRoute'], true],
          ['==', ['get', 'hasDedicatedBusLane'], true],
        ],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#A78BFA',
          'line-width': ['case', ['==', ['get', 'hasDedicatedBusLane'], true], 3.4, 1.8],
          'line-offset': 4.5,
          'line-opacity': ['case', ['==', ['get', 'hasDedicatedBusLane'], true], 0.98, 0.72],
        },
      },
      {
        id: 'road-closures',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isClosed'], true],
        layout: { 'line-cap': 'butt', 'line-join': 'round' },
        paint: {
          'line-color': '#EF4444',
          'line-width': 5.5,
          'line-dasharray': [2, 1.5],
          'line-opacity': 0.95,
        },
      },
      {
        id: 'road-selected-glow',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isSelected'], true],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#38BDF8',
          'line-width': 13,
          'line-blur': 4,
          'line-opacity': 0.48,
        },
      },
      {
        id: 'road-selected-line',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isSelected'], true],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#38BDF8',
          'line-width': 3.5,
        },
      },
      {
        id: 'road-hit-target',
        type: 'line',
        source: 'roads',
        paint: {
          'line-color': '#ffffff',
          'line-opacity': 0,
          'line-width': 20,
        },
      },
      {
        id: 'intersections-ring',
        type: 'circle',
        source: 'intersections',
        paint: {
          'circle-radius': ['case', ['==', ['get', 'isSelected'], true], 10, 6],
          'circle-color': ['case', ['==', ['get', 'isSelected'], true], '#38BDF8', '#0B1016'],
          'circle-stroke-width': 2,
          'circle-stroke-color': [
            'case',
            ['==', ['get', 'isSelected'], true],
            '#E7EDF4',
            ['case', ['==', ['get', 'tsp'], true], '#A78BFA', '#22C55E'],
          ],
        },
      },
      {
        id: 'intersections-core',
        type: 'circle',
        source: 'intersections',
        paint: {
          'circle-radius': 2.5,
          'circle-color': [
            'case',
            ['==', ['get', 'isSelected'], true],
            '#0B1016',
            ['case', ['==', ['get', 'tsp'], true], '#A78BFA', '#22C55E'],
          ],
        },
      },
    ],
  };
}
