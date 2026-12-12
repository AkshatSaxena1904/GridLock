import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import { MapboxOverlay } from '@deck.gl/mapbox';
import type { CityNetwork, ScenarioViewMode } from '../../types/simulation';
import type { MapLayer, MapLayerId, TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useAppStore } from '../../store/useAppStore';
import type { MapControlActions } from './MapControls';
import { FallbackSvgMap } from './FallbackSvgMap';
import {
  OSM_BASEMAP_LAYER_IDS,
  buildContextGeoJson,
  buildCongestionHeatmapGeoJson,
  buildDarkMapStyle,
  buildDraftRoadGeoJson,
  buildDrawnGraphNodesGeoJson,
  buildDrawnRoadsGeoJson,
  buildIntersectionsGeoJson,
  buildMetroGeoJson,
  buildPlacedSignalsGeoJson,
  buildRoadsGeoJson,
  buildWaterGeoJson,
} from './mapStyleBuilder';
import { buildCarAgentsLayer, buildTrafficFlowLayer } from './deckLayers';
import { buildCityRoadGraph } from '../../utils/roadGraph';

interface MapViewProps {
  network: CityNetwork;
  roadStates: Record<string, TrafficFlow>;
  layers: MapLayer[];
  selectedTarget: SelectedTarget | null;
  onSelectTarget: (target: SelectedTarget) => void;
  viewMode: ScenarioViewMode;
  isSimulating?: boolean;
  onControlsReady?: (actions: MapControlActions) => void;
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

export const MapView: React.FC<MapViewProps> = ({
  network,
  roadStates,
  layers,
  selectedTarget,
  onSelectTarget,
  isSimulating = false,
  onControlsReady,
}) => {
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const drawnRoads = useProjectStore((s) => s.drawnRoads);
  const drawnRoadGraph = useProjectStore((s) => s.drawnRoadGraph);
  const isDrawingRoad = useProjectStore((s) => s.isDrawingRoad);
  const draftRoadPoints = useProjectStore((s) => s.draftRoadPoints);
  const addDraftRoadPoint = useProjectStore((s) => s.addDraftRoadPoint);
  const finishDrawingRoad = useProjectStore((s) => s.finishDrawingRoad);
  const cancelDrawingRoad = useProjectStore((s) => s.cancelDrawingRoad);
  const placedSignals = useProjectStore((s) => s.placedSignals);
  const isPlacingSignal = useProjectStore((s) => s.isPlacingSignal);
  const placeSignalAt = useProjectStore((s) => s.placeSignalAt);
  const cancelPlacingSignal = useProjectStore((s) => s.cancelPlacingSignal);
  const heatmapVisible = useProjectStore((s) => s.heatmapVisible);
  const pushLiveTelemetry = useProjectStore((s) => s.pushLiveTelemetry);
  const closedRoadIds = useProjectStore((s) => s.closedRoadIds);
  const timeOfDayMinutes = useProjectStore((s) => s.runState.timeOfDayMinutes);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const overlayRef = useRef<MapboxOverlay | null>(null);
  const mapLoadedRef = useRef(false);

  const workerRef = useRef<Worker | null>(null);
  const carPositionsRef = useRef<{
    positions: Float32Array;
    weights: Float32Array;
    count: number;
    frameId: number;
  }>({
    positions: new Float32Array(0),
    weights: new Float32Array(0),
    count: 0,
    frameId: 0,
  });

  const [useFallback, setUseFallback] = useState<boolean>(() => !isWebGLSupported());
  const [zoom, setZoom] = useState<number>(network.zoom);
  const [is3D, setIs3D] = useState<boolean>(network.pitch > 0);

  const layerVisible = useMemo(() => {
    const map: Record<MapLayerId, boolean> = {
      roadNetwork: true,
      trafficCongestion: true,
      busRoutes: true,
      metroCorridors: true,
      trafficSignals: true,
      roadClosures: true,
      flowParticles: true,
    };
    for (const l of layers) {
      map[l.id] = l.visible;
    }
    return map;
  }, [layers]);

  const effectiveRoadStates = useMemo(() => {
    if (closedRoadIds.length === 0) return roadStates;
    const next: Record<string, TrafficFlow> = { ...roadStates };
    for (const id of closedRoadIds) {
      const existing = next[id];
      if (existing) {
        next[id] = { ...existing, isClosed: true, congestionLevel: 'closed' };
      }
    }
    return next;
  }, [roadStates, closedRoadIds]);

  const roadsGeoJson = useMemo(
    () => buildRoadsGeoJson(network, effectiveRoadStates, selectedTarget),
    [network, effectiveRoadStates, selectedTarget]
  );
  const intersectionsGeoJson = useMemo(
    () => buildIntersectionsGeoJson(network, selectedTarget),
    [network, selectedTarget]
  );
  const contextGeoJson = useMemo(() => buildContextGeoJson(network), [network]);
  const waterGeoJson = useMemo(() => buildWaterGeoJson(network), [network]);
  const metroGeoJson = useMemo(() => buildMetroGeoJson(network), [network]);
  const drawnRoadsGeoJson = useMemo(
    () => buildDrawnRoadsGeoJson(drawnRoads, network.cityId),
    [drawnRoads, network.cityId]
  );
  const draftRoadGeoJson = useMemo(
    () => buildDraftRoadGeoJson(draftRoadPoints),
    [draftRoadPoints]
  );
  const drawnGraphNodesGeoJson = useMemo(
    () => buildDrawnGraphNodesGeoJson(drawnRoadGraph),
    [drawnRoadGraph]
  );
  const placedSignalsGeoJson = useMemo(
    () => buildPlacedSignalsGeoJson(placedSignals, network.cityId, Date.now() / 1000),
    [placedSignals, network.cityId]
  );

  const onSelectTargetRef = useRef(onSelectTarget);
  onSelectTargetRef.current = onSelectTarget;
  const isDrawingRef = useRef(isDrawingRoad);
  isDrawingRef.current = isDrawingRoad;
  const isPlacingSignalRef = useRef(isPlacingSignal);
  isPlacingSignalRef.current = isPlacingSignal;
  const addPointRef = useRef(addDraftRoadPoint);
  addPointRef.current = addDraftRoadPoint;
  const finishDrawRef = useRef(finishDrawingRoad);
  finishDrawRef.current = finishDrawingRoad;
  const placeSignalRef = useRef(placeSignalAt);
  placeSignalRef.current = placeSignalAt;
  const cityIdRef = useRef(network.cityId);
  cityIdRef.current = network.cityId;
  const cityRoadGraph = useMemo(() => buildCityRoadGraph(network), [network]);
  const allGraphNodesRef = useRef<{ id: string; coordinate: [number, number] }[]>([]);
  allGraphNodesRef.current = [...cityRoadGraph.nodes, ...drawnRoadGraph.nodes];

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
        attributionControl: false,
        style: buildDarkMapStyle({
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
        }),
      });
    } catch {
      setUseFallback(true);
      return;
    }

    mapRef.current = map;
    const overlay = new MapboxOverlay({ interleaved: false, layers: [] });
    overlayRef.current = overlay;

    map.on('load', () => {
      mapLoadedRef.current = true;
      try {
        map.addControl(overlay as unknown as maplibregl.IControl);
      } catch {
        // Optional deck.gl layer overlay
      }
    });

    map.on('move', () => {
      setZoom(map.getZoom());
    });

    map.on('click', (e) => {
      if (isDrawingRef.current) {
        addPointRef.current([e.lngLat.lng, e.lngLat.lat]);
        return;
      }
      if (isPlacingSignalRef.current) {
        const clickCoord: [number, number] = [e.lngLat.lng, e.lngLat.lat];
        let snapCoord = clickCoord;
        let snapNodeId: string | undefined;
        let bestDistSq = 0.0005 * 0.0005;
        for (const node of allGraphNodesRef.current) {
          const dx = node.coordinate[0] - clickCoord[0];
          const dy = node.coordinate[1] - clickCoord[1];
          const dSq = dx * dx + dy * dy;
          if (dSq <= bestDistSq) {
            bestDistSq = dSq;
            snapCoord = node.coordinate;
            snapNodeId = node.id;
          }
        }
        placeSignalRef.current(cityIdRef.current, snapCoord, snapNodeId);
      }
    });

    map.on('dblclick', (e) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();
      addPointRef.current([e.lngLat.lng, e.lngLat.lat]);
      finishDrawRef.current(cityIdRef.current);
    });

    map.on('click', 'intersections-ring', (e) => {
      if (isDrawingRef.current || isPlacingSignalRef.current) return;
      const id = e.features?.[0]?.properties?.id;
      if (id) onSelectTargetRef.current({ type: 'intersection', id: String(id) });
    });

    map.on('click', 'road-hit-target', (e) => {
      if (isDrawingRef.current || isPlacingSignalRef.current) return;
      const hits = map.queryRenderedFeatures(e.point, { layers: ['intersections-ring'] });
      if (hits.length > 0) return;
      const id = e.features?.[0]?.properties?.id;
      if (id) onSelectTargetRef.current({ type: 'road', id: String(id) });
    });

    const handleEnter = () => {
      if (!isDrawingRef.current && !isPlacingSignalRef.current) {
        map.getCanvas().style.cursor = 'pointer';
      }
    };
    const handleLeave = () => {
      map.getCanvas().style.cursor =
        isDrawingRef.current || isPlacingSignalRef.current ? 'crosshair' : '';
    };

    map.on('mouseenter', 'road-hit-target', handleEnter);
    map.on('mouseleave', 'road-hit-target', handleLeave);
    map.on('mouseenter', 'intersections-ring', handleEnter);
    map.on('mouseleave', 'intersections-ring', handleLeave);

    map.on('error', (err) => {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [network.cityId, useFallback]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoadedRef.current) return;

    (map.getSource('roads') as maplibregl.GeoJSONSource | undefined)?.setData(roadsGeoJson);
    (map.getSource('intersections') as maplibregl.GeoJSONSource | undefined)?.setData(
      intersectionsGeoJson
    );
    (map.getSource('drawn-roads') as maplibregl.GeoJSONSource | undefined)?.setData(
      drawnRoadsGeoJson
    );
    (map.getSource('draft-road') as maplibregl.GeoJSONSource | undefined)?.setData(
      draftRoadGeoJson
    );
    (map.getSource('drawn-graph-nodes') as maplibregl.GeoJSONSource | undefined)?.setData(
      drawnGraphNodesGeoJson
    );

    const setVis = (id: string, visible: boolean) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
      }
    };

    setVis('road-casing', layerVisible.roadNetwork);
    setVis('road-base', layerVisible.roadNetwork);
    setVis('road-congestion', layerVisible.trafficCongestion && layerVisible.roadNetwork);
    setVis('road-bus-routes', layerVisible.busRoutes);
    setVis('metro-corridors', layerVisible.metroCorridors);
    setVis('road-closures', layerVisible.roadClosures);
    setVis('intersections-ring', layerVisible.trafficSignals);
    setVis('intersections-core', layerVisible.trafficSignals);

    const showOsm = basemapStyle === 'dark-osm';
    for (const id of OSM_BASEMAP_LAYER_IDS) {
      setVis(id, showOsm);
    }
    setVis('water-fill', !showOsm);
    setVis('context-roads', !showOsm);
    setVis('congestion-heatmap-layer', heatmapVisible);
  }, [
    roadsGeoJson,
    intersectionsGeoJson,
    drawnRoadsGeoJson,
    draftRoadGeoJson,
    drawnGraphNodesGeoJson,
    layerVisible,
    basemapStyle,
    heatmapVisible,
  ]);

  // Toggle cursor, double-click zoom, and Escape cancel when Draw Road or Place Signal is active
  useEffect(() => {
    const map = mapRef.current;
    const toolActive = isDrawingRoad || isPlacingSignal;
    if (map) {
      map.getCanvas().style.cursor = toolActive ? 'crosshair' : '';
      if (isDrawingRoad) {
        map.doubleClickZoom.disable();
      } else {
        map.doubleClickZoom.enable();
      }
    }

    if (!toolActive) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelDrawingRoad();
        cancelPlacingSignal();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawingRoad, isPlacingSignal, cancelDrawingRoad, cancelPlacingSignal]);

  // Sync placed signals to Web Worker and animate red/green cycle on map
  useEffect(() => {
    const worker = workerRef.current;
    const citySignals = placedSignals.filter((s) => s.cityId === network.cityId);
    if (worker && !useFallback) {
      worker.postMessage({
        type: 'SET_SIGNALS',
        signals: citySignals.map((s) => ({
          id: s.id,
          coordinate: s.coordinate,
          cycleLengthSec: s.cycleLengthSec,
          greenSplitSec: s.greenSplitSec,
          phaseOffsetSec: s.phaseOffsetSec,
        })),
      });
    }

    const syncMapSignals = () => {
      const map = mapRef.current;
      if (!map || !mapLoadedRef.current) return;
      (map.getSource('placed-signals') as maplibregl.GeoJSONSource | undefined)?.setData(
        buildPlacedSignalsGeoJson(placedSignals, network.cityId, Date.now() / 1000)
      );
    };

    syncMapSignals();
    if (citySignals.length === 0) return;

    const interval = window.setInterval(syncMapSignals, 250);
    return () => window.clearInterval(interval);
  }, [placedSignals, network.cityId, useFallback]);

  // Spawn A* car simulation Web Worker and stream graph updates
  useEffect(() => {
    if (useFallback) return;

    const worker = new Worker(
      new URL('../../workers/carTraffic.worker.ts', import.meta.url),
      { type: 'module' }
    );
    workerRef.current = worker;

    worker.onmessage = (
      event: MessageEvent<
        | { type: 'FRAME'; positions: Float32Array; weights: Float32Array; count: number }
        | {
            type: 'TELEMETRY';
            carsOnRoad: number;
            avgTripTimeSec: number;
            avgSpeedKmh: number;
            congestionPct: number;
          }
      >
    ) => {
      if (event.data?.type === 'FRAME') {
        carPositionsRef.current = {
          positions: event.data.positions,
          weights: event.data.weights,
          count: event.data.count,
          frameId: carPositionsRef.current.frameId + 1,
        };
      } else if (event.data?.type === 'TELEMETRY') {
        pushLiveTelemetry({
          carsOnRoad: event.data.carsOnRoad,
          avgTripTimeSec: event.data.avgTripTimeSec,
          avgSpeedKmh: event.data.avgSpeedKmh,
          congestionPct: event.data.congestionPct,
        });
      }
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, [useFallback, pushLiveTelemetry]);

  useEffect(() => {
    const worker = workerRef.current;
    if (!worker || useFallback) return;

    const drawnNodes = drawnRoadGraph.nodes.map((n) => ({
      id: n.id,
      coordinate: n.coordinate,
    }));
    const closedSet = new Set(closedRoadIds);
    const drawnEdges = drawnRoadGraph.edges.map((e) => ({
      id: e.id,
      fromNodeId: e.fromNodeId,
      toNodeId: e.toNodeId,
      coordinates: e.coordinates,
      lengthMeters: e.lengthMeters,
      speedLimitKmh: e.speedLimitKmh,
      closed: closedSet.has(e.sourceRoadId),
    }));

    const cityNodes = cityRoadGraph.nodes.map((n) => ({
      id: n.id,
      coordinate: n.coordinate,
    }));
    const cityEdges = cityRoadGraph.edges.map((e) => ({
      id: e.id,
      fromNodeId: e.fromNodeId,
      toNodeId: e.toNodeId,
      coordinates: e.coordinates,
      lengthMeters: e.lengthMeters,
      speedLimitKmh: e.speedLimitKmh,
      closed: closedSet.has(e.sourceRoadId),
    }));

    const hour = timeOfDayMinutes / 60;
    const amPeak = Math.exp(-Math.pow((hour - 9.5) / 1.6, 2));
    const pmPeak = Math.exp(-Math.pow((hour - 18.5) / 1.8, 2));
    const rushCarCount = Math.round(28 + 82 * Math.max(amPeak, pmPeak * 1.08));

    worker.postMessage({
      type: 'SET_GRAPH',
      nodes: [...cityNodes, ...drawnNodes],
      edges: [...cityEdges, ...drawnEdges],
      carCount: rushCarCount,
    });
  }, [cityRoadGraph, drawnRoadGraph, closedRoadIds, useFallback]);

  useEffect(() => {
    const worker = workerRef.current;
    if (!worker || useFallback) return;
    const hour = timeOfDayMinutes / 60;
    const amPeak = Math.exp(-Math.pow((hour - 9.5) / 1.6, 2));
    const pmPeak = Math.exp(-Math.pow((hour - 18.5) / 1.8, 2));
    const rushCarCount = Math.round(28 + 82 * Math.max(amPeak, pmPeak * 1.08));
    worker.postMessage({ type: 'SET_CAR_COUNT', carCount: rushCarCount });
  }, [timeOfDayMinutes, useFallback]);

  // 60fps deck.gl render loop combining flow particles + Web Worker car agents
  useEffect(() => {
    if (useFallback) return;

    let rafId = 0;
    let tick = 0;
    let lastFlowStep = 0;
    let lastHeatmapSync = 0;

    const renderFrame = (now: number) => {
      if (document.visibilityState === 'visible') {
        const overlay = overlayRef.current;
        if (overlay && mapLoadedRef.current) {
          if (now - lastFlowStep >= 16) {
            lastFlowStep = now;
            tick += isSimulating ? 0.01 : 0.0045;
          }

          const activeLayers = [];
          if (layerVisible.flowParticles && layerVisible.roadNetwork) {
            activeLayers.push(buildTrafficFlowLayer(network, roadStates, tick));
          }
          const carsState = carPositionsRef.current;
          if (carsState.count > 0 && layerVisible.roadNetwork) {
            activeLayers.push(
              buildCarAgentsLayer(carsState.positions, carsState.count, carsState.frameId)
            );
          }
          overlay.setProps({ layers: activeLayers });

          if (heatmapVisible && now - lastHeatmapSync >= 200) {
            lastHeatmapSync = now;
            const map = mapRef.current;
            (map?.getSource('congestion-heatmap') as maplibregl.GeoJSONSource | undefined)?.setData(
              buildCongestionHeatmapGeoJson(
                carsState.positions,
                carsState.weights,
                carsState.count
              )
            );
          }
        }
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    network,
    roadStates,
    layerVisible.flowParticles,
    layerVisible.roadNetwork,
    isSimulating,
    useFallback,
    heatmapVisible,
  ]);

  const handleZoomIn = useCallback(() => {
    if (mapRef.current) mapRef.current.zoomIn({ duration: 220 });
    else setZoom((z) => Math.min(18, z + 0.6));
  }, []);

  const handleZoomOut = useCallback(() => {
    if (mapRef.current) mapRef.current.zoomOut({ duration: 220 });
    else setZoom((z) => Math.max(11, z - 0.6));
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
    }
  }, [network, is3D]);

  const handleToggle3D = useCallback(() => {
    setIs3D((prev) => {
      const next = !prev;
      mapRef.current?.easeTo({ pitch: next ? 30 : 0, duration: 350 });
      return next;
    });
  }, []);

  useEffect(() => {
    onControlsReady?.({
      zoomIn: handleZoomIn,
      zoomOut: handleZoomOut,
      fitNetwork: handleFitNetwork,
      toggle3D: handleToggle3D,
      is3D,
      isFallback: useFallback,
    });
  }, [onControlsReady, handleZoomIn, handleZoomOut, handleFitNetwork, handleToggle3D, is3D, useFallback]);

  return (
    <div className="relative w-full h-full bg-bg-main overflow-hidden select-none">
      {useFallback ? (
        <FallbackSvgMap
          network={network}
          roadStates={effectiveRoadStates}
          layerVisible={layerVisible}
          selectedTarget={selectedTarget}
          onSelectTarget={onSelectTarget}
          zoom={zoom}
        />
      ) : (
        <div ref={containerRef} className="w-full h-full" />
      )}
    </div>
  );
};
