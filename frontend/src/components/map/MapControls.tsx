export interface MapControlActions {
  zoomIn: () => void;
  zoomOut: () => void;
  fitNetwork: () => void;
  toggle3D: () => void;
  is3D: boolean;
  isFallback: boolean;
}
