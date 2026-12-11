import type { CongestionLevel, RoadType } from '../types/traffic';

export function formatTimeOfDay(minutesFromMidnight: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minutesFromMidnight)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatTimePeriodLabel(minutesFromMidnight: number): string {
  const hour = minutesFromMidnight / 60;
  if (hour >= 7 && hour < 9.5) return 'AM Peak';
  if (hour >= 9.5 && hour < 15.5) return 'Midday';
  if (hour >= 15.5 && hour < 19) return 'PM Peak';
  if (hour >= 19) return 'Evening';
  return 'Early AM';
}

export function formatIndianDate(date: Date): string {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const dd = String(date.getDate()).padStart(2, '0');
  const mmm = months[date.getMonth()];
  const yyyy = date.getFullYear();
  return `${dd} ${mmm} ${yyyy}`;
}

export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatDelta(value: number, suffix = '%', decimals = 1): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}${suffix}`;
}

export function formatRoadType(type: RoadType): string {
  switch (type) {
    case 'arterial':
      return 'Primary Arterial';
    case 'boulevard':
      return 'Urban Boulevard';
    case 'collector':
      return 'Collector Street';
    case 'transit_corridor':
      return 'Transit Corridor';
    case 'local':
      return 'Local Street';
  }
}

export function getCongestionColor(level: CongestionLevel): string {
  switch (level) {
    case 'low':
      return '#22C55E';
    case 'medium':
      return '#F59E0B';
    case 'high':
      return '#EF4444';
    case 'severe':
      return '#DC2626';
    case 'closed':
      return '#64748B';
  }
}

export function getCongestionLabel(level: CongestionLevel): string {
  switch (level) {
    case 'low':
      return 'Free Flow';
    case 'medium':
      return 'Moderate';
    case 'high':
      return 'Heavy';
    case 'severe':
      return 'Gridlock';
    case 'closed':
      return 'Closed';
  }
}

export function getCongestionLevel(score: number, isClosed = false): CongestionLevel {
  if (isClosed) return 'closed';
  if (score < 0.45) return 'low';
  if (score < 0.72) return 'medium';
  if (score < 0.9) return 'high';
  return 'severe';
}
