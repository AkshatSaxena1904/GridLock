import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import { MapboxOverlay } from '@deck.gl/mapbox';
import { ScatterplotLayer } from '@deck.gl/layers';
import type { CityNetwork, ScenarioViewMode } from '../../types/simulation';
import type { ComputedRoadState, MapLayer, MapLayerId } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useScenarioStore';
import { useAppStore } from '../../store/useAppStore';
import { getCongestionColor } from '../../utils/formatters';
import { MapControls } from './MapControls';

interface MapViewProps {
  network: CityNetwork;
  roadStates: Record<string, ComputedRoadState>;
  layers: MapLayer[];
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  viewMode: ScenarioViewMode;
  isSimulating?: boolean;
  compactHud?: boolean;
}

interface FlowParticle {
  position: [number, number];
  color: [number, number, number, number];
  radius: number;
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function interpolatePolyline(coords: [number, number][], t: number): [number, number] {
  if (coords.length === 0) return [0, 0];
  if (coords.length === 1) return coords[0];
  const segCount = coords.length - 1;
  const scaled = Math.max(0, Math.min(0.9999, t)) * segCount;
  const idx = Math.floor(scaled);
  const localT = scaled - idx;
  const a = coords[idx];
  const b = coords[Math.min(coords.length - 1, idx + 1)];
  return [a[0] + (b[0] - a[0]) * localT, a[1] + (b[1] - a[1]) * localT];
}

function hexToRgba(hex: string, alpha = 235): [number, number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b, alpha];
}

export const MapView: React.FC<MapViewProps> = ({
  network,
  roadStates,
  layers,
  selectedTarget,
  onSelectTarget,
  viewMode,
  isSimulating = false,
  compactHud = false,
}) => {
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const overlayRef = useRef<MapboxOverlay | null>(null);
  const mapLoadedRef = useRef(false);

  const [useFallback, setUseFallback] = useState<boolean>(() => !isWebGLSupported());
  const [zoom, setZoom] = useState<number>(network.zoom);
  const [center, setCenter] = useState<[number, number]>(network.center);
  const [is3D, setIs3D] = useState<boolean>(network.pitch > 0);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const layerVisible = useMemo(() => {
    const map: Record<MapLayerId, boolean> = {
      roadNetwork: true,
      trafficCongestion: true,
      busRoutes: true,
      trafficSignals: true,
      roadClosures: true,
      flowParticles: true,
    };
    for (const l of layers) {
      map[l.id] = l.visible;
    }
    return map;
  }, [layers]);

  // Build GeoJSON feature collections from network + computed road states
  const roadsGeoJson = useMemo<GeoJSON.FeatureCollection>(() => {
    return {
      type: 'FeatureCollection',
      features: network.roads.map((road) => {
        const st = roadStates[road.id];
        const congestionColor = st ? getCongestionColor(st.congestionLevel) : '#22C55E';
        const isSelected = selectedTarget?.type === 'road' && selectedTarget.id === road.id;
        return {
          type: 'Feature',
          id: road.id,
          properties: {
            id: road.id,
            name: road.name,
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
  }, [network.roads, roadStates, selectedTarget]);

  const intersectionsGeoJson = useMemo<GeoJSON.FeatureCollection>(() => {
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
  }, [network.intersections, selectedTarget]);

  const contextGeoJson = useMemo<GeoJSON.FeatureCollection>(() => {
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
  }, [network.contextSegments]);

  const waterGeoJson = useMemo<GeoJSON.FeatureCollection>(() => {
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
  }, [network.waterPolygons]);

  // Keep latest click handler in ref for MapLibre listeners
  const onSelectTargetRef = useRef(onSelectTarget);
  onSelectTargetRef.current = onSelectTarget;

  // Initialize MapLibre GL JS + deck.gl overlay
  useEffect(() => {
    if (useFallback || !containerRef.current) return;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        center: network.center,
        zoom: network.zoom,
        pitch: network.pitch,
        bearing: network.bearing,
        attributionControl: { compact: true },
        style: {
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
            roads: { type: 'geojson', data: roadsGeoJson },
            intersections: { type: 'geojson', data: intersectionsGeoJson },
          },
          layers: [
            {
              id: 'bg-canvas',
              type: 'background',
              paint: { 'background-color': '#0B0F14' },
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
                'fill-color': '#0C1826',
                'fill-opacity': 0.6,
              },
            },
            {
              id: 'context-roads',
              type: 'line',
              source: 'context',
              paint: {
                'line-color': '#1C2836',
                'line-width': 1.5,
                'line-opacity': 0.75,
              },
            },
            {
              id: 'road-casing',
              type: 'line',
              source: 'roads',
              layout: { 'line-cap': 'round', 'line-join': 'round' },
              paint: {
                'line-color': '#070A0E',
                'line-width': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  12,
                  5,
                  15,
                  10,
                ],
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
                'line-width': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  12,
                  3,
                  15,
                  6,
                ],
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
                'line-width': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  12,
                  3.2,
                  15,
                  6.2,
                ],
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
                'line-width': [
                  'case',
                  ['==', ['get', 'hasDedicatedBusLane'], true],
                  3.4,
                  1.8,
                ],
                'line-offset': 4.5,
                'line-opacity': [
                  'case',
                  ['==', ['get', 'hasDedicatedBusLane'], true],
                  0.98,
                  0.7,
                ],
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
                'line-opacity': 0.5,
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
            // Invisible wider hit target for easy clicking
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
                'circle-radius': [
                  'case',
                  ['==', ['get', 'isSelected'], true],
                  10,
                  6,
                ],
                'circle-color': [
                  'case',
                  ['==', ['get', 'isSelected'], true],
                  '#38BDF8',
                  '#0B0F14',
                ],
                'circle-stroke-width': 2,
                'circle-stroke-color': [
                  'case',
                  ['==', ['get', 'isSelected'], true],
                  '#E8EDF3',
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
                  '#0B0F14',
                  ['case', ['==', ['get', 'tsp'], true], '#A78BFA', '#22C55E'],
                ],
              },
            },
          ],
        },
      });
    } catch {
      setUseFallback(true);
      return;
    }

    mapRef.current = map;

    const overlay = new MapboxOverlay({
      interleaved: false,
      layers: [],
    });
    overlayRef.current = overlay;

    map.on('load', () => {
      mapLoadedRef.current = true;
      try {
        map.addControl(overlay as unknown as maplibregl.IControl);
      } catch {
        // deck.gl overlay is optional enhancement
      }
    });

    map.on('move', () => {
      const c = map.getCenter();
      setCenter([c.lng, c.lat]);
      setZoom(map.getZoom());
    });

    // Click handlers for intersections (higher priority) and roads
    map.on('click', 'intersections-ring', (e) => {
      const feat = e.features?.[0];
      const id = feat?.properties?.id;
      if (id) {
        onSelectTargetRef.current({ type: 'intersection', id: String(id) });
      }
    });

    map.on('click', 'road-hit-target', (e) => {
      // Skip if an intersection was clicked right on top
      const hits = map.queryRenderedFeatures(e.point, { layers: ['intersections-ring'] });
      if (hits.length > 0) return;
      const feat = e.features?.[0];
      const id = feat?.properties?.id;
      if (id) {
        onSelectTargetRef.current({ type: 'road', id: String(id) });
      }
    });

    const handleEnter = (e: maplibregl.MapLayerMouseEvent) => {
      map.getCanvas().style.cursor = 'pointer';
      const name = e.features?.[0]?.properties?.name;
      if (name) setHoveredName(String(name));
    };
    const handleLeave = () => {
      map.getCanvas().style.cursor = '';
      setHoveredName(null);
    };

    map.on('mouseenter', 'road-hit-target', handleEnter);
    map.on('mouseleave', 'road-hit-target', handleLeave);
    map.on('mouseenter', 'intersections-ring', handleEnter);
    map.on('mouseleave', 'intersections-ring', handleLeave);

    map.on('error', (err) => {
      // Ignore tile fetch errors (offline fallback keeps dark vector style intact)
      const msg = String(err?.error?.message ?? '');
      if (msg.toLowerCase().includes('webgl')) {
        setUseFallback(true);
      }
    });

    return () => {
      mapLoadedRef.current = false;
      overlayRef.current = null;
      map.remove();
      mapRef.current = null;
    };
    // Re-initialize only when city changes or fallback changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [network.cityId, useFallback]);

  // Sync GeoJSON data & layer visibility dynamically
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoadedRef.current) return;

    const roadSource = map.getSource('roads') as maplibregl.GeoJSONSource | undefined;
    roadSource?.setData(roadsGeoJson);

    const intSource = map.getSource('intersections') as maplibregl.GeoJSONSource | undefined;
    intSource?.setData(intersectionsGeoJson);

    const setVis = (id: string, visible: boolean) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
      }
    };

    setVis('road-casing', layerVisible.roadNetwork);
    setVis('road-base', layerVisible.roadNetwork);
    setVis('road-congestion', layerVisible.trafficCongestion && layerVisible.roadNetwork);
    setVis('road-bus-routes', layerVisible.busRoutes);
    setVis('road-closures', layerVisible.roadClosures);
    setVis('intersections-ring', layerVisible.trafficSignals);
    setVis('intersections-core', layerVisible.trafficSignals);

    if (map.getLayer('osm-dark-raster')) {
      map.setPaintProperty(
        'osm-dark-raster',
        'raster-opacity',
        basemapStyle === 'dark-osm' ? 0.72 : 0.0
      );
    }
  }, [roadsGeoJson, intersectionsGeoJson, layerVisible, basemapStyle]);

  // Animate deck.gl traffic flow particles on open corridors
  useEffect(() => {
    if (useFallback) return;
    let rafId = 0;
    let tick = 0;

    const renderFrame = () => {
      const overlay = overlayRef.current;
      if (overlay && mapLoadedRef.current) {
        if (!layerVisible.flowParticles || !layerVisible.roadNetwork) {
          overlay.setProps({ layers: [] });
        } else {
          tick += isSimulating ? 0.011 : 0.0045;
          const particles: FlowParticle[] = [];

          for (const road of network.roads) {
            const st = roadStates[road.id];
            if (!st || (st.isClosed && st.volumeVph === 0)) continue;

            const speedNorm = Math.max(0.25, st.avgSpeedKmh / 36);
            const count = Math.max(2, Math.min(7, Math.round(st.volumeVph / 520)));
            const baseColor = st.hasDedicatedBusLane
              ? hexToRgba('#C4B5FD', 235)
              : hexToRgba(getCongestionColor(st.congestionLevel), 230);

            for (let i = 0; i < count; i++) {
              const offset = (tick * speedNorm + i / count) % 1;
              const pos = interpolatePolyline(road.coordinates, offset);
              particles.push({
                position: pos,
                color: baseColor,
                radius: st.hasDedicatedBusLane ? 13 : 10,
              });
            }
          }

          overlay.setProps({
            layers: [
              new ScatterplotLayer<FlowParticle>({
                id: 'gridlock-flow-particles',
                data: particles,
                getPosition: (d) => d.position,
                getFillColor: (d) => d.color,
                getRadius: (d) => d.radius,
                radiusUnits: 'meters',
                radiusMinPixels: 2.2,
                radiusMaxPixels: 5,
                pickable: false,
              }),
            ],
          });
        }
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [network.roads, roadStates, layerVisible.flowParticles, layerVisible.roadNetwork, isSimulating, useFallback]);

  // Map navigation controls
  const handleZoomIn = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.zoomIn({ duration: 220 });
    } else {
      setZoom((z) => Math.min(18, z + 0.6));
    }
  }, []);

  const handleZoomOut = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.zoomOut({ duration: 220 });
    } else {
      setZoom((z) => Math.max(11, z - 0.6));
    }
  }, []);

  const handleResetNorth = useCallback(() => {
    mapRef.current?.easeTo({ bearing: 0, duration: 300 });
  }, []);

  const handleFitNetwork = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: network.center,
        zoom: network.zoom,
        pitch: is3D ? network.pitch : 0,
        bearing: network.bearing,
        duration: 500,
      });
    } else {
      setZoom(network.zoom);
      setCenter(network.center);
    }
  }, [network, is3D]);

  const handleToggle3D = useCallback(() => {
    setIs3D((prev) => {
      const next = !prev;
      mapRef.current?.easeTo({ pitch: next ? 32 : 0, duration: 350 });
      return next;
    });
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0B0F14] overflow-hidden select-none">
      {/* Top-left scenario status pill */}
      {!compactHud && (
        <div className="absolute top-3 left-3 z-20 flex items-center gap-2 pointer-events-none">
          <div className="bg-[#111820]/95 border border-[#263342] rounded px-2.5 py-1.5 flex items-center gap-2 shadow-lg">
            <span
              className={`w-2 h-2 rounded-full ${
                viewMode === 'modified' ? 'bg-[#38BDF8]' : 'bg-[#8A9AAA]'
              }`}
            />
            <span className="text-[11px] font-medium text-[#E8EDF3]">
              {viewMode === 'modified' ? 'Modified Scenario Overlay' : 'Baseline Conditions'}
            </span>
            <span className="text-[10px] font-mono text-[#6B7E91] border-l border-[#263342] pl-2">
              {network.cityName.toUpperCase()}
            </span>
          </div>
          {hoveredName && (
            <div className="bg-[#151E28]/95 border border-[#38BDF8]/40 rounded px-2.5 py-1.5 text-[11px] font-medium text-[#E8EDF3] shadow-lg">
              {hoveredName}
            </div>
          )}
        </div>
      )}

      {/* MapLibre container OR Interactive SVG GIS fallback */}
      {useFallback ? (
        <FallbackSvgMap
          network={network}
          roadStates={roadStates}
          layerVisible={layerVisible}
          selectedTarget={selectedTarget}
          onSelectTarget={onSelectTarget}
          onHoverName={setHoveredName}
          zoom={zoom}
        />
      ) : (
        <div ref={containerRef} className="w-full h-full" />
      )}

      <MapControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetNorth={handleResetNorth}
        onFitNetwork={handleFitNetwork}
        onToggle3D={handleToggle3D}
        is3D={is3D}
        zoom={zoom}
        center={center}
        isFallback={useFallback}
      />
    </div>
  );
};

/**
 * Interactive Vector SVG GIS Fallback Renderer
 * Ensures a rich, clickable urban traffic map even when WebGL is disabled or offline.
 */
interface FallbackSvgMapProps {
  network: CityNetwork;
  roadStates: Record<string, ComputedRoadState>;
  layerVisible: Record<MapLayerId, boolean>;
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  onHoverName: (name: string | null) => void;
  zoom: number;
}

const FallbackSvgMap: React.FC<FallbackSvgMapProps> = ({
  network,
  roadStates,
  layerVisible,
  selectedTarget,
  onSelectTarget,
  onHoverName,
  zoom,
}) => {
  const [minLng, minLat] = network.bounds[0];
  const [maxLng, maxLat] = network.bounds[1];
  const width = 1000;
  const height = 700;
  const pad = 55;

  const project = ([lng, lat]: [number, number]): [number, number] => {
    const x = pad + ((lng - minLng) / Math.max(0.0001, maxLng - minLng)) * (width - pad * 2);
    const y =
      height -
      pad -
      ((lat - minLat) / Math.max(0.0001, maxLat - minLat)) * (height - pad * 2);
    return [x, y];
  };

  const toPath = (coords: [number, number][]) =>
    coords
      .map((c, idx) => {
        const [x, y] = project(c);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const scale = Math.max(0.75, Math.min(1.8, 1 + (zoom - network.zoom) * 0.18));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full bg-[#0B0F14]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="gis-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#151E28"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#gis-grid)" />

      <g
        transform={`translate(${width / 2}, ${height / 2}) scale(${scale}) translate(${-width / 2}, ${-height / 2})`}
      >
        {/* Water polygons */}
        {(network.waterPolygons ?? []).map((poly, idx) => (
          <path
            key={`water-${idx}`}
            d={`${toPath(poly)} Z`}
            fill="#0D1B2A"
            stroke="#1B324A"
            strokeWidth="1"
          />
        ))}

        {/* Ambient city street grid */}
        {network.contextSegments.map((seg, idx) => (
          <path
            key={`ctx-${idx}`}
            d={toPath(seg)}
            fill="none"
            stroke="#1B2633"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Main road corridors */}
        {layerVisible.roadNetwork &&
          network.roads.map((road) => {
            const st = roadStates[road.id];
            const isSelected =
              selectedTarget?.type === 'road' && selectedTarget.id === road.id;
            const d = toPath(road.coordinates);
            const color =
              layerVisible.trafficCongestion && st
                ? getCongestionColor(st.congestionLevel)
                : '#475569';

            return (
              <g
                key={road.id}
                className="cursor-pointer"
                onClick={() => onSelectTarget({ type: 'road', id: road.id })}
                onMouseEnter={() => onHoverName(road.name)}
                onMouseLeave={() => onHoverName(null)}
              >
                {/* Wide transparent hit area */}
                <path d={d} fill="none" stroke="transparent" strokeWidth="18" />
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="13"
                    strokeOpacity="0.28"
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={d}
                  fill="none"
                  stroke="#070A0E"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                {st?.isClosed && layerVisible.roadClosures ? (
                  <path
                    d={d}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="5"
                    strokeDasharray="8 6"
                  />
                ) : (
                  <path
                    d={d}
                    fill="none"
                    stroke={color}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeOpacity="0.92"
                  />
                )}
                {layerVisible.busRoutes && (road.hasBusRoute || st?.hasDedicatedBusLane) && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth={st?.hasDedicatedBusLane ? '2.6' : '1.4'}
                    strokeDasharray={st?.hasDedicatedBusLane ? undefined : '4 4'}
                    transform="translate(0, 4)"
                  />
                )}
                {isSelected && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}

        {/* Signalized intersections */}
        {layerVisible.trafficSignals &&
          network.intersections.map((node) => {
            const [cx, cy] = project(node.coordinates);
            const isSelected =
              selectedTarget?.type === 'intersection' && selectedTarget.id === node.id;
            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() => onSelectTarget({ type: 'intersection', id: node.id })}
                onMouseEnter={() => onHoverName(node.name)}
                onMouseLeave={() => onHoverName(null)}
              >
                <circle cx={cx} cy={cy} r={14} fill="transparent" />
                {isSelected && (
                  <circle cx={cx} cy={cy} r={12} fill="#38BDF8" fillOpacity="0.25" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 7.5 : 5.5}
                  fill={isSelected ? '#38BDF8' : '#0B0F14'}
                  stroke={
                    isSelected
                      ? '#E8EDF3'
                      : node.signalTiming.transitSignalPriority
                        ? '#A78BFA'
                        : '#22C55E'
                  }
                  strokeWidth="2"
                />
              </g>
            );
          })}
      </g>
    </svg>
  );
};
