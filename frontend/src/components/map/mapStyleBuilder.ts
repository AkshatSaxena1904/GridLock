import type maplibregl from 'maplibre-gl';
import type { CityNetwork } from '../../types/simulation';
import type { TrafficFlow } from '../../types/traffic';
import type {
  DrawnRoadFeature,
  PlacedSignalFeature,
  SelectedTarget,
} from '../../store/useProjectStore';
import type { RoadGraph } from '../../utils/roadGraph';
import { getCongestionColor, getThemeColor } from '../../utils/formatters';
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
  const freeColor = getThemeColor('--color-flow-free');
  return {
    type: 'FeatureCollection',
    features: network.roads.map((road) => {
      const st = flows[road.id];
      const congestionColor = st ? getCongestionColor(st.congestionLevel) : freeColor;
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

export function buildDrawnRoadsGeoJson(
  drawnRoads: DrawnRoadFeature[],
  cityId: string
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: drawnRoads
      .filter((r) => r.properties.cityId === cityId)
      .map((r) => ({
        type: 'Feature',
        id: r.id,
        properties: r.properties,
        geometry: r.geometry,
      })),
  };
}

export function buildDraftRoadGeoJson(
  draftPoints: [number, number][]
): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = draftPoints.map((coord, idx) => ({
    type: 'Feature',
    properties: { kind: 'vertex', index: idx },
    geometry: { type: 'Point', coordinates: coord },
  }));

  if (draftPoints.length >= 2) {
    features.unshift({
      type: 'Feature',
      properties: { kind: 'draft-line' },
      geometry: { type: 'LineString', coordinates: draftPoints },
    });
  }

  return { type: 'FeatureCollection', features };
}

export function buildDrawnGraphNodesGeoJson(
  graph: RoadGraph
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: graph.nodes.map((node) => ({
      type: 'Feature',
      id: node.id,
      properties: {
        id: node.id,
        kind: node.kind,
        degree: node.connectedEdgeIds.length,
      },
      geometry: {
        type: 'Point',
        coordinates: node.coordinate,
      },
    })),
  };
}

export function buildPlacedSignalsGeoJson(
  signals: PlacedSignalFeature[],
  cityId: string,
  nowSec: number
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: signals
      .filter((s) => s.cityId === cityId)
      .map((s) => {
        const phase = (nowSec + s.phaseOffsetSec) % Math.max(2, s.cycleLengthSec);
        const nsGreen = phase < s.greenSplitSec;
        return {
          type: 'Feature',
          id: s.id,
          properties: {
            id: s.id,
            nsGreen,
          },
          geometry: {
            type: 'Point',
            coordinates: s.coordinate,
          },
        };
      }),
  };
}

export function buildCongestionHeatmapGeoJson(
  positions: Float32Array,
  weights: Float32Array,
  count: number
): GeoJSON.FeatureCollection {
  const features: GeoJSON.Feature[] = [];
  for (let i = 0; i < count; i++) {
    features.push({
      type: 'Feature',
      properties: { weight: weights[i] ?? 0.2 },
      geometry: {
        type: 'Point',
        coordinates: [positions[i * 2] ?? 0, positions[i * 2 + 1] ?? 0],
      },
    });
  }
  return { type: 'FeatureCollection', features };
}

export function buildDarkMapStyle(params: {
  basemapStyle: MapBasemapStyle;
  waterGeoJson: GeoJSON.FeatureCollection;
  contextGeoJson: GeoJSON.FeatureCollection;
  metroGeoJson: GeoJSON.FeatureCollection;
  roadsGeoJson: GeoJSON.FeatureCollection;
  intersectionsGeoJson: GeoJSON.FeatureCollection;
  drawnRoadsGeoJson: GeoJSON.FeatureCollection;
  draftRoadGeoJson: GeoJSON.FeatureCollection;
  drawnGraphNodesGeoJson: GeoJSON.FeatureCollection;
  placedSignalsGeoJson: GeoJSON.FeatureCollection;
}): maplibregl.StyleSpecification {
  const {
    basemapStyle,
    waterGeoJson,
    contextGeoJson,
    metroGeoJson,
    roadsGeoJson,
    intersectionsGeoJson,
    drawnRoadsGeoJson,
    draftRoadGeoJson,
    drawnGraphNodesGeoJson,
    placedSignalsGeoJson,
  } = params;

  const osmVis = basemapStyle === 'dark-osm' ? 'visible' : 'none';
  const gridVis = basemapStyle === 'tactical-grid' ? 'visible' : 'none';

  const bgMain = getThemeColor('--color-bg-main');
  const mapWater = getThemeColor('--color-map-water');
  const mapPark = getThemeColor('--color-map-park');
  const mapBuilding = getThemeColor('--color-map-building');
  const mapBuildingOutline = getThemeColor('--color-map-building-outline');
  const mapContext = getThemeColor('--color-map-context');
  const mapCasing = getThemeColor('--color-map-casing');
  const mapRoadMinor = getThemeColor('--color-map-road-minor');
  const mapRoadMajor = getThemeColor('--color-map-road-major');
  const mapRoadHighway = getThemeColor('--color-map-road-highway');
  const mapRail = getThemeColor('--color-map-rail');
  const mapRoadBase = getThemeColor('--color-map-road-base');
  const accent = getThemeColor('--color-accent');
  const flowFree = getThemeColor('--color-flow-free');
  const flowModerate = getThemeColor('--color-flow-moderate');
  const flowCongested = getThemeColor('--color-flow-congested');
  const textPrimary = getThemeColor('--color-text-primary');
  const textSecondary = getThemeColor('--color-text-secondary');
  const textMuted = getThemeColor('--color-text-muted');

  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      openmaptiles: {
        type: 'vector',
        url: 'https://tiles.openfreemap.org/planet',
      },
      water: { type: 'geojson', data: waterGeoJson },
      context: { type: 'geojson', data: contextGeoJson },
      metro: { type: 'geojson', data: metroGeoJson },
      roads: { type: 'geojson', data: roadsGeoJson },
      intersections: { type: 'geojson', data: intersectionsGeoJson },
      'drawn-roads': { type: 'geojson', data: drawnRoadsGeoJson },
      'draft-road': { type: 'geojson', data: draftRoadGeoJson },
      'drawn-graph-nodes': { type: 'geojson', data: drawnGraphNodesGeoJson },
      'placed-signals': { type: 'geojson', data: placedSignalsGeoJson },
      'congestion-heatmap': {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      },
    },
    layers: [
      {
        id: 'bg-canvas',
        type: 'background',
        paint: { 'background-color': bgMain },
      },
      {
        id: 'osm-park',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'park',
        layout: { visibility: osmVis },
        paint: {
          'fill-color': mapPark,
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
          'fill-color': mapWater,
        },
      },
      {
        id: 'osm-waterway',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'waterway',
        layout: { visibility: osmVis },
        paint: {
          'line-color': mapWater,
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
          'fill-color': mapBuilding,
          'fill-outline-color': mapBuildingOutline,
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
          'line-color': mapRoadMinor,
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
          'line-color': mapRoadMajor,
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
          'line-color': mapRoadHighway,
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
          'line-color': mapRail,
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
          'text-color': textMuted,
          'text-halo-color': bgMain,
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
          'text-color': textSecondary,
          'text-halo-color': bgMain,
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
          'fill-color': mapWater,
          'fill-opacity': 0.65,
        },
      },
      {
        id: 'context-roads',
        type: 'line',
        source: 'context',
        layout: { visibility: gridVis },
        paint: {
          'line-color': mapContext,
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
          'line-color': accent,
          'line-width': 2.2,
          'line-dasharray': [4, 3],
          'line-offset': -5,
          'line-opacity': 0.78,
        },
      },
      {
        id: 'road-casing',
        type: 'line',
        source: 'roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': mapCasing,
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 5, 15, 10],
          'line-opacity': 0.92,
        },
      },
      {
        id: 'road-base',
        type: 'line',
        source: 'roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': mapRoadBase,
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
          'line-opacity': 0.9,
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
          'line-color': accent,
          'line-width': ['case', ['==', ['get', 'hasDedicatedBusLane'], true], 3.4, 1.8],
          'line-offset': 4.5,
          'line-opacity': ['case', ['==', ['get', 'hasDedicatedBusLane'], true], 0.95, 0.65],
        },
      },
      {
        id: 'road-closures',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isClosed'], true],
        layout: { 'line-cap': 'butt', 'line-join': 'round' },
        paint: {
          'line-color': flowCongested,
          'line-width': 5.5,
          'line-dasharray': [2, 1.5],
          'line-opacity': 0.95,
        },
      },
      {
        id: 'congestion-heatmap-layer',
        type: 'heatmap',
        source: 'congestion-heatmap',
        paint: {
          'heatmap-weight': ['get', 'weight'],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 11, 0.9, 15, 1.5],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 11, 16, 15, 34],
          'heatmap-opacity': 0.72,
          'heatmap-color': [
            'interpolate',
            ['linear'],
            ['heatmap-density'],
            0,
            'rgba(0,0,0,0)',
            0.25,
            flowFree,
            0.6,
            flowModerate,
            1,
            flowCongested,
          ],
        },
      },
      {
        id: 'road-selected-glow',
        type: 'line',
        source: 'roads',
        filter: ['==', ['get', 'isSelected'], true],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': accent,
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
          'line-color': accent,
          'line-width': 3.5,
        },
      },
      {
        id: 'road-hit-target',
        type: 'line',
        source: 'roads',
        paint: {
          'line-color': textPrimary,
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
          'circle-color': ['case', ['==', ['get', 'isSelected'], true], accent, bgMain],
          'circle-stroke-width': 2,
          'circle-stroke-color': [
            'case',
            ['==', ['get', 'isSelected'], true],
            textPrimary,
            ['case', ['==', ['get', 'tsp'], true], accent, flowFree],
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
            bgMain,
            ['case', ['==', ['get', 'tsp'], true], accent, flowFree],
          ],
        },
      },
      {
        id: 'drawn-roads-glow',
        type: 'line',
        source: 'drawn-roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': accent,
          'line-width': 16,
          'line-blur': 6,
          'line-opacity': 0.48,
        },
      },
      {
        id: 'drawn-roads-core',
        type: 'line',
        source: 'drawn-roads',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': accent,
          'line-width': 3.5,
          'line-opacity': 0.95,
        },
      },
      {
        id: 'drawn-graph-nodes',
        type: 'circle',
        source: 'drawn-graph-nodes',
        paint: {
          'circle-radius': ['case', ['==', ['get', 'kind'], 'intersection'], 6.5, 4.5],
          'circle-color': [
            'case',
            ['==', ['get', 'kind'], 'intersection'],
            flowFree,
            bgMain,
          ],
          'circle-stroke-width': 2,
          'circle-stroke-color': [
            'case',
            ['==', ['get', 'kind'], 'intersection'],
            textPrimary,
            accent,
          ],
        },
      },
      {
        id: 'draft-road-glow',
        type: 'line',
        source: 'draft-road',
        filter: ['==', ['geometry-type'], 'LineString'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': accent,
          'line-width': 12,
          'line-blur': 5,
          'line-opacity': 0.38,
        },
      },
      {
        id: 'draft-road-line',
        type: 'line',
        source: 'draft-road',
        filter: ['==', ['geometry-type'], 'LineString'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': accent,
          'line-width': 2.5,
          'line-dasharray': [3, 2],
        },
      },
      {
        id: 'draft-road-vertices',
        type: 'circle',
        source: 'draft-road',
        filter: ['==', ['geometry-type'], 'Point'],
        paint: {
          'circle-radius': 4.5,
          'circle-color': bgMain,
          'circle-stroke-width': 2,
          'circle-stroke-color': accent,
        },
      },
      {
        id: 'placed-signals-glow',
        type: 'circle',
        source: 'placed-signals',
        paint: {
          'circle-radius': 14,
          'circle-blur': 0.6,
          'circle-opacity': 0.45,
          'circle-color': [
            'case',
            ['==', ['get', 'nsGreen'], true],
            flowFree,
            flowCongested,
          ],
        },
      },
      {
        id: 'placed-signals-core',
        type: 'circle',
        source: 'placed-signals',
        paint: {
          'circle-radius': 6.5,
          'circle-color': [
            'case',
            ['==', ['get', 'nsGreen'], true],
            flowFree,
            flowCongested,
          ],
          'circle-stroke-width': 2,
          'circle-stroke-color': textPrimary,
        },
      },
    ],
  };
}
