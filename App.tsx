import React, { useState, useCallback } from 'react';
import { Menu, Upload, Sparkles } from 'lucide-react';
import { Hero } from './components/Hero';
import { Sidebar } from './components/Sidebar';
import { HeatmapMap } from './components/HeatmapMap';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { RiskCards } from './components/RiskCards';
import { ViewState, DashboardTab } from './types';
import { MOCK_INCIDENTS, MOCK_TRENDS, RISK_METRICS } from './constants';
import { generateCrimeReport } from './services/geminiService';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>('home');
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // AI Report State
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);

  const handleGenerateReport = useCallback(async () => {
    setIsGeneratingReport(true);
    setShowReportModal(true);
    // Simulate a small delay if API key is instant, or just to show UI loading state properly
    const report = await generateCrimeReport(MOCK_TRENDS, RISK_METRICS);
    setAiReport(report);
    setIsGeneratingReport(false);
  }, []);

  if (viewState === 'home') {
    return <Hero onGetStarted={() => setViewState('dashboard')} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={() => setViewState('home')}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 mr-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold text-slate-800">
              {activeTab === 'overview' && 'Command Dashboard'}
              {activeTab === 'map' && 'Geospatial Analysis'}
              {activeTab === 'analytics' && 'Predictive Models'}
              {activeTab === 'settings' && 'System Settings'}
            </h2>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleGenerateReport}
              className="hidden sm:flex items-center px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate AI Report
            </button>
            <button className="flex items-center px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
               {/* Stats Row */}
               <RiskCards metrics={RISK_METRICS} />
               
               {/* Main Visuals Grid */}
               <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-[600px] xl:h-[500px]">
                 <div className="xl:col-span-2 h-full flex flex-col">
                    <h3 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Live Heatmap</h3>
                    <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-1">
                       <HeatmapMap data={MOCK_INCIDENTS} />
                    </div>
                 </div>
                 <div className="xl:col-span-1 h-full flex flex-col">
                    <h3 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Recent Alerts</h3>
                    <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <span className="text-xs font-bold text-slate-400">LIVE FEED</span>
                      </div>
                      <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {MOCK_INCIDENTS.slice(0, 8).map((inc) => (
                          <div key={inc.id} className="p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer group">
                             <div className="flex justify-between items-start">
                               <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                 inc.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                                 inc.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                                 'bg-blue-100 text-blue-700'
                               }`}>
                                 {inc.type}
                               </span>
                               <span className="text-[10px] text-slate-400">{new Date(inc.timestamp).toLocaleTimeString()}</span>
                             </div>
                             <p className="text-xs text-slate-600 mt-1 group-hover:text-slate-900">
                               Detected activity in Sector {Math.floor(inc.lng / 10)}-{Math.floor(inc.lat / 10)}.
                             </p>
                          </div>
                        ))}
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'map' && (
             <div className="h-full flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-800">Citywide Incident Heatmap</h3>
                  <div className="flex space-x-2">
                     <select className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg p-2">
                       <option>Last 24 Hours</option>
                       <option>Last 7 Days</option>
                       <option>Last 30 Days</option>
                     </select>
                  </div>
                </div>
                <div className="flex-1 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden relative">
                   <HeatmapMap data={MOCK_INCIDENTS} />
                </div>
             </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
               <RiskCards metrics={RISK_METRICS} />
               <AnalyticsCharts trendData={MOCK_TRENDS} />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8 mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">System Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Data Refresh Rate</label>
                  <select className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-900 bg-slate-50">
                    <option>Real-time (WebSocket)</option>
                    <option>Every 1 minute</option>
                    <option>Every 5 minutes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Risk Threshold Alert</label>
                  <input type="range" min="0" max="100" defaultValue="75" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Low Sensitivity</span>
                    <span>High Sensitivity</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <button className="w-full px-4 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800">
                    Save Configuration
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* AI Report Modal */}
        {showReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-white">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                     <Sparkles className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">AI Intelligence Briefing</h3>
                </div>
                <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  ✕
                </button>
              </div>
              <div className="p-6 overflow-y-auto text-slate-600 leading-relaxed whitespace-pre-line">
                {isGeneratingReport ? (
                   <div className="flex flex-col items-center justify-center py-12 space-y-4">
                      <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-sm font-medium text-indigo-600 animate-pulse">Analyzing crime patterns...</p>
                   </div>
                ) : (
                  aiReport
                )}
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 mr-2"
                >
                  Close
                </button>
                <button 
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm"
                  onClick={() => {
                     // Placeholder for print/export
                     alert("Export functionality would generate a PDF here.");
                  }}
                >
                  Export to PDF
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
