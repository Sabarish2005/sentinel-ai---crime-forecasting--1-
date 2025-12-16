import React from 'react';
import { ArrowRight, Activity, Shield, Map, BarChart3 } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="w-full px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Sentinel AI</span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Technology</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Case Studies</a>
        </div>
        <button 
          onClick={onGetStarted}
          className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all active:scale-95"
        >
          Access Dashboard
        </button>
      </nav>

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center px-6 pt-20 pb-20">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Copy */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide border border-blue-100">
              <Activity className="w-3 h-3 mr-2" />
              Predictive Analytics V2.5 Live
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Predict Crime <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Before It Happens</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Leverage state-of-the-art AI models and geospatial heatmaps to forecast incident risks. Empower command with data-driven foresight.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onGetStarted}
                className="flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-xl shadow-blue-600/20 hover:bg-blue-700 hover:translate-y-[-2px] transition-all duration-300 group"
              >
                Launch Platform
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
                View Documentation
              </button>
            </div>
            <div className="pt-8 border-t border-slate-200 grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl font-bold text-slate-900">94%</p>
                <p className="text-sm text-slate-500">Accuracy Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">100+</p>
                <p className="text-sm text-slate-500">Cities Monitored</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">24/7</p>
                <p className="text-sm text-slate-500">Real-time Analysis</p>
              </div>
            </div>
          </div>

          {/* Right: Visual Abstract */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-3xl transform rotate-3 scale-95 -z-10 opacity-50 blur-2xl"></div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-xs font-mono text-slate-400">LIVE_MONITOR.exe</div>
              </div>
              <div className="p-6 grid gap-6">
                 {/* Mock Map Mini */}
                 <div className="bg-slate-100 rounded-lg h-48 w-full relative overflow-hidden border border-slate-200">
                    <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                    <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-red-500 rounded-full opacity-20 blur-xl"></div>
                    <div className="absolute top-1/3 left-2/3 w-24 h-24 bg-blue-500 rounded-full opacity-20 blur-xl"></div>
                    <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded text-xs font-bold text-slate-600 flex items-center shadow">
                      <Map className="w-3 h-3 mr-1" /> Sector 4 Heatmap
                    </div>
                 </div>
                 {/* Mock Chart Mini */}
                 <div className="flex gap-4">
                    <div className="flex-1 p-4 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="flex items-center mb-2 text-slate-500 text-xs font-bold uppercase">
                        <BarChart3 className="w-3 h-3 mr-2" />
                        Incident Rate
                      </div>
                      <div className="h-16 flex items-end space-x-1">
                        {[40, 65, 45, 80, 55, 70, 90].map((h, i) => (
                          <div key={i} className="flex-1 bg-blue-500 rounded-t-sm opacity-80" style={{height: `${h}%`}}></div>
                        ))}
                      </div>
                    </div>
                    <div className="w-1/3 p-4 bg-slate-900 rounded-lg text-white flex flex-col justify-center items-center text-center">
                      <span className="text-2xl font-bold">A+</span>
                      <span className="text-xs text-slate-400 mt-1">Risk Score</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
