import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import { MapboxOverlay } from '@deck.gl/mapbox';
import type { CityNetwork, ScenarioViewMode } from '../../types/simulation';
import type { MapLayer, MapLayerId, TrafficFlow } from '../../types/traffic';
import type { SelectedTarget } from '../../store/useProjectStore';
import { useAppStore } from '../../store/useAppStore';
import type { MapControlActions } from './MapControls';
import { FallbackSvgMap } from './FallbackSvgMap';
import {
  OSM_BASEMAP_LAYER_IDS,
  buildContextGeoJson,
  buildDarkMapStyle,
  buildIntersectionsGeoJson,
  buildMetroGeoJson,
  buildRoadsGeoJson,
  buildWaterGeoJson,
} from './mapStyleBuilder';
import { buildTrafficFlowLayer } from './deckLayers';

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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const overlayRef = useRef<MapboxOverlay | null>(null);
  const mapLoadedRef = useRef(false);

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

  const roadsGeoJson = useMemo(
    () => buildRoadsGeoJson(network, roadStates, selectedTarget),
    [network, roadStates, selectedTarget]
  );
  const intersectionsGeoJson = useMemo(
    () => buildIntersectionsGeoJson(network, selectedTarget),
    [network, selectedTarget]
  );
  const contextGeoJson = useMemo(() => buildContextGeoJson(network), [network]);
  const waterGeoJson = useMemo(() => buildWaterGeoJson(network), [network]);
  const metroGeoJson = useMemo(() => buildMetroGeoJson(network), [network]);

  const onSelectTargetRef = useRef(onSelectTarget);
  onSelectTargetRef.current = onSelectTarget;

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

    map.on('click', 'intersections-ring', (e) => {
      const id = e.features?.[0]?.properties?.id;
      if (id) onSelectTargetRef.current({ type: 'intersection', id: String(id) });
    });

    map.on('click', 'road-hit-target', (e) => {
      const hits = map.queryRenderedFeatures(e.point, { layers: ['intersections-ring'] });
      if (hits.length > 0) return;
      const id = e.features?.[0]?.properties?.id;
      if (id) onSelectTargetRef.current({ type: 'road', id: String(id) });
    });

    const handleEnter = () => {
      map.getCanvas().style.cursor = 'pointer';
    };
    const handleLeave = () => {
      map.getCanvas().style.cursor = '';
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
  }, [roadsGeoJson, intersectionsGeoJson, layerVisible, basemapStyle]);

  useEffect(() => {
    if (useFallback) return;

    if (!layerVisible.flowParticles || !layerVisible.roadNetwork) {
      overlayRef.current?.setProps({ layers: [] });
      return;
    }

    let rafId = 0;
    let tick = 0;
    let lastFrameTime = 0;

    const renderFrame = (now: number) => {
      if (document.visibilityState === 'visible' && now - lastFrameTime >= 32) {
        lastFrameTime = now;
        const overlay = overlayRef.current;
        if (overlay && mapLoadedRef.current) {
          tick += isSimulating ? 0.018 : 0.008;
          overlay.setProps({
            layers: [buildTrafficFlowLayer(network, roadStates, tick)],
          });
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
          roadStates={roadStates}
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
