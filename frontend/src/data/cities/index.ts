import type { CityNetwork } from '../../types/simulation';
import type { MapLayer } from '../../types/traffic';
import { HYDERABAD_NETWORK } from './hyderabad';
import {
  BENGALURU_NETWORK,
  MUMBAI_NETWORK,
  DELHI_NETWORK,
  CHENNAI_NETWORK,
  PUNE_NETWORK,
} from './otherCities';

export const DEFAULT_MAP_LAYERS: MapLayer[] = [
  {
    id: 'roadNetwork',
    label: 'Road Network',
    description: 'Arterials, ring roads, flyovers & collectors',
    visible: true,
    color: '#475569',
    category: 'infrastructure',
  },
  {
    id: 'trafficCongestion',
    label: 'Congestion & LOS',
    description: 'IRC-106 PCU volume-to-capacity overlay',
    visible: true,
    color: '#F59E0B',
    category: 'analytics',
  },
  {
    id: 'flowParticles',
    label: 'Traffic Flow Vectors',
    description: 'deck.gl animated directional flow stream',
    visible: true,
    color: '#38BDF8',
    category: 'analytics',
  },
  {
    id: 'busRoutes',
    label: 'Bus & Feeder Corridors',
    description: 'Dedicated bus lanes & public transport routes',
    visible: true,
    color: '#A78BFA',
    category: 'transit',
  },
  {
    id: 'metroCorridors',
    label: 'Metro Rail Alignment',
    description: 'Elevated & underground metro rail corridors',
    visible: true,
    color: '#38BDF8',
    category: 'transit',
  },
  {
    id: 'trafficSignals',
    label: 'Junctions & Signals',
    description: 'Signalised junctions & bus priority nodes',
    visible: true,
    color: '#22C55E',
    category: 'infrastructure',
  },
  {
    id: 'roadClosures',
    label: 'Pedestrian & Restricted Zones',
    description: 'Pedestrian-only streets & access controls',
    visible: true,
    color: '#EF4444',
    category: 'infrastructure',
  },
];

export const CITY_NETWORKS: Record<string, CityNetwork> = {
  'hyderabad-hitec': HYDERABAD_NETWORK,
  'bengaluru-orr': BENGALURU_NETWORK,
  'mumbai-bkc': MUMBAI_NETWORK,
  'delhi-central': DELHI_NETWORK,
  'chennai-central': CHENNAI_NETWORK,
  'pune-central': PUNE_NETWORK,
};

export const AVAILABLE_CITIES = Object.values(CITY_NETWORKS).map((net) => ({
  cityId: net.cityId,
  cityName: net.cityName,
  state: net.state,
  country: net.country,
  authorityLabel: net.authorityLabel,
  availability: net.availability,
  totalRoadsMapped: net.totalRoadsMapped,
  corridorsTracked: net.roads.length,
  signalizedNodes: net.intersections.length,
  busRoutes: net.busRoutes.length,
}));
