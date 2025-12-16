import { CrimeIncident, TrendData, RiskMetric } from './types';

// Generate dummy heatmap data (clustered somewhat for visual effect)
export const MOCK_INCIDENTS: CrimeIncident[] = Array.from({ length: 150 }).map((_, i) => {
  const cluster = i % 3;
  let baseX = 50, baseY = 50;
  
  if (cluster === 0) { baseX = 30; baseY = 30; } // Downtown
  else if (cluster === 1) { baseX = 70; baseY = 60; } // Industrial
  else { baseX = 45; baseY = 80; } // Residential

  return {
    id: `inc-${i}`,
    type: ['Theft', 'Assault', 'Burglary', 'Vandalism', 'Drug Offense'][Math.floor(Math.random() * 5)] as any,
    severity: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)] as any,
    lat: baseY + (Math.random() * 20 - 10),
    lng: baseX + (Math.random() * 20 - 10),
    timestamp: new Date().toISOString()
  };
});

export const MOCK_TRENDS: TrendData[] = [
  { month: 'Jan', incidents: 120, predicted: 115 },
  { month: 'Feb', incidents: 132, predicted: 125 },
  { month: 'Mar', incidents: 101, predicted: 110 },
  { month: 'Apr', incidents: 134, predicted: 140 },
  { month: 'May', incidents: 90, predicted: 105 },
  { month: 'Jun', incidents: 230, predicted: 180 },
  { month: 'Jul', incidents: 210, predicted: 220 },
  { month: 'Aug', incidents: 180, predicted: 190 },
  { month: 'Sep', incidents: 150, predicted: 160 },
  { month: 'Oct', incidents: 110, predicted: 120 },
  { month: 'Nov', incidents: 95, predicted: 100 },
  { month: 'Dec', incidents: 140, predicted: 130 },
];

export const RISK_METRICS: RiskMetric[] = [
  {
    title: 'Citywide Safety Score',
    score: 78,
    trend: 'up',
    change: '+2.4%',
    description: 'Overall safety index based on recent incident reports.'
  },
  {
    title: 'Violent Crime Risk',
    score: 42,
    trend: 'down',
    change: '-5.1%',
    description: 'Probability of violent incidents in high-density zones.'
  },
  {
    title: 'Property Crime Risk',
    score: 65,
    trend: 'up',
    change: '+1.2%',
    description: 'Projected trend for burglary and theft over the next 30 days.'
  },
  {
    title: 'Police Response Efficiency',
    score: 92,
    trend: 'stable',
    change: '0%',
    description: 'Average response time vs target benchmarks.'
  }
];
