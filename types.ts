export interface CrimeIncident {
  id: string;
  type: 'Theft' | 'Assault' | 'Burglary' | 'Vandalism' | 'Drug Offense';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  lat: number; // Normalized 0-100 for the demo map
  lng: number; // Normalized 0-100 for the demo map
  timestamp: string;
}

export interface TrendData {
  month: string;
  incidents: number;
  predicted: number;
}

export interface RiskMetric {
  title: string;
  score: number; // 0-100
  trend: 'up' | 'down' | 'stable';
  change: string;
  description: string;
}

export type ViewState = 'home' | 'dashboard';
export type DashboardTab = 'overview' | 'map' | 'analytics' | 'settings';
