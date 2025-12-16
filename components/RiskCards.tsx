import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { RiskMetric } from '../types';

interface RiskCardsProps {
  metrics: RiskMetric[];
}

export const RiskCards: React.FC<RiskCardsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric, idx) => (
        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200">
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-sm font-medium text-slate-500">{metric.title}</h4>
            <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${
              metric.trend === 'up' 
                ? metric.title.includes('Score') || metric.title.includes('Efficiency') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                : metric.trend === 'down'
                  ? metric.title.includes('Score') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-700'
            }`}>
              {metric.trend === 'up' && <ArrowUpRight className="w-3 h-3 mr-1" />}
              {metric.trend === 'down' && <ArrowDownRight className="w-3 h-3 mr-1" />}
              {metric.trend === 'stable' && <Minus className="w-3 h-3 mr-1" />}
              {metric.change}
            </span>
          </div>
          <div className="flex items-baseline mb-1">
            <span className="text-3xl font-bold text-slate-900">{metric.score}</span>
            {metric.title.includes('Score') && <span className="text-sm text-slate-400 ml-1">/100</span>}
          </div>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            {metric.description}
          </p>
        </div>
      ))}
    </div>
  );
};
