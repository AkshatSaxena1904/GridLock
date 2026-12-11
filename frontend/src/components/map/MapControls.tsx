import React from 'react';
import {
  Plus,
  Minus,
  Compass,
  Maximize2,
  Box,
  Map as MapIcon,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetNorth: () => void;
  onFitNetwork: () => void;
  onToggle3D: () => void;
  is3D: boolean;
  zoom: number;
  center: [number, number];
  isFallback?: boolean;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onResetNorth,
  onFitNetwork,
  onToggle3D,
  is3D,
  zoom,
  center,
  isFallback = false,
}) => {
  const basemapStyle = useAppStore((s) => s.basemapStyle);
  const setBasemapStyle = useAppStore((s) => s.setBasemapStyle);

  return (
    <>
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
        <div className="bg-[#0D141C]/95 border border-[#253341] rounded-[5px] shadow-lg overflow-hidden flex flex-col divide-y divide-[#253341]">
          <button
            type="button"
            onClick={onZoomIn}
            title="Zoom in"
            className="w-8 h-8 flex items-center justify-center text-[#E7EDF4] hover:bg-[#182330] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            title="Zoom out"
            className="w-8 h-8 flex items-center justify-center text-[#E7EDF4] hover:bg-[#182330] transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#0D141C]/95 border border-[#253341] rounded-[5px] shadow-lg overflow-hidden flex flex-col divide-y divide-[#253341]">
          <button
            type="button"
            onClick={onFitNetwork}
            title="Fit city network"
            className="w-8 h-8 flex items-center justify-center text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#182330] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetNorth}
            title="Reset bearing to North"
            className="w-8 h-8 flex items-center justify-center text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#182330] transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
          </button>
          {!isFallback && (
            <button
              type="button"
              onClick={onToggle3D}
              title="Toggle 2.5D pitch"
              className={`w-8 h-8 flex items-center justify-center transition-colors cursor-pointer ${
                is3D
                  ? 'bg-[#38BDF8]/14 text-[#38BDF8]'
                  : 'text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#182330]'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
            </button>
          )}
          {!isFallback && (
            <button
              type="button"
              onClick={() =>
                setBasemapStyle(basemapStyle === 'dark-osm' ? 'tactical-grid' : 'dark-osm')
              }
              title={`Basemap: ${basemapStyle === 'dark-osm' ? 'Dark OSM Tiles' : 'Vector Grid'}`}
              className={`w-8 h-8 flex items-center justify-center transition-colors cursor-pointer ${
                basemapStyle === 'dark-osm'
                  ? 'text-[#38BDF8] bg-[#38BDF8]/10'
                  : 'text-[#91A0AF] hover:text-[#E7EDF4] hover:bg-[#182330]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="absolute bottom-3 left-3 z-20 pointer-events-none flex items-center gap-2 bg-[#0B1016]/90 border border-[#253341] rounded-[5px] px-2.5 py-1 text-[10px] font-mono text-[#91A0AF] tabular-nums">
        <span>
          {center[1].toFixed(4)}°N, {center[0].toFixed(4)}°E
        </span>
        <span className="text-[#253341]">|</span>
        <span>
          Z <strong className="text-[#38BDF8] font-medium">{zoom.toFixed(1)}</strong>
        </span>
        <span className="text-[#253341] hidden sm:inline">|</span>
        <span className="hidden sm:inline text-[#667788]">
          {isFallback ? 'Vector Fallback' : 'MapLibre + deck.gl'}
        </span>
      </div>
    </>
  );
};
