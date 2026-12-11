import type maplibregl from 'maplibre-gl';
import type { CityNetwork } from '../../types/simulation';
import type { TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { getCongestionColor } from '../../utils/formatters';
import type { MapBasemapStyle } from '../../store/useAppStore';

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

  return {
    version: 8,
    sources: {
      'osm-dark-tiles': {
        type: 'raster',
        tiles: [
          'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
          'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
        ],
        tileSize: 256,
        attribution: '© OpenStreetMap contributors · © CARTO',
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
      {
        id: 'osm-dark-raster',
        type: 'raster',
        source: 'osm-dark-tiles',
        paint: {
          'raster-opacity': basemapStyle === 'dark-osm' ? 0.72 : 0.0,
          'raster-brightness-max': 0.85,
          'raster-contrast': 0.12,
          'raster-saturation': -0.35,
        },
      },
      {
        id: 'water-fill',
        type: 'fill',
        source: 'water',
        paint: {
          'fill-color': '#102132',
          'fill-opacity': 0.65,
        },
      },
      {
        id: 'context-roads',
        type: 'line',
        source: 'context',
        paint: {
          'line-color': '#1D2A38',
          'line-width': 1.4,
          'line-opacity': 0.72,
        },
      },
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
          'line-opacity': 0.78,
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
          'line-opacity': ['case', ['==', ['get', 'hasDedicatedBusLane'], true], 0.98, 0.7],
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
