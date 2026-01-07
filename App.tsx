
import React, { useState } from 'react';
import { ProjectType, FinishLevel, EstimationResult, MarketRates } from './types';
import { generateDetailedEstimate } from './services/geminiService';
import { EstimatorForm } from './components/EstimatorForm';
import { SummaryDashboard } from './components/SummaryDashboard';
import { DetailedBreakdown } from './components/DetailedBreakdown';
import { MarketRateEditor } from './components/MarketRateEditor';
import { DEFAULT_MARKET_RATES } from './constants';

const App: React.FC = () => {
  const [estimate, setEstimate] = useState<EstimationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [projectParams, setProjectParams] = useState<{ size: number; type: ProjectType; finish: FinishLevel } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [marketRates, setMarketRates] = useState<MarketRates>(DEFAULT_MARKET_RATES);
  const [isRateEditorOpen, setIsRateEditorOpen] = useState(false);

  const handleEstimate = async (params: { size: number; type: ProjectType; finish: FinishLevel; notes: string }) => {
    setIsLoading(true);
    setError(null);
    setProjectParams(params);
    try {
      const result = await generateDetailedEstimate(
        params.size, 
        params.type, 
        params.finish, 
        params.notes,
        marketRates
      );
      setEstimate(result);
    } catch (err) {
      setError('Failed to generate estimate. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    if (!estimate) return;

    let csv = "Phase,Description,Item,Quantity,Unit,Rate (KES),Total (KES)\n";
    estimate.breakdown.forEach(phase => {
      phase.items.forEach(item => {
        csv += `"${phase.name}","${phase.description}","${item.name}","${item.quantity || ''}","${item.unit || ''}","${item.rate || ''}","${item.total}"\n`;
      });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `JengaTrack_Estimate_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hasOverrides = JSON.stringify(marketRates) !== JSON.stringify(DEFAULT_MARKET_RATES);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <MarketRateEditor 
        rates={marketRates} 
        onChange={setMarketRates} 
        isOpen={isRateEditorOpen} 
        onClose={() => setIsRateEditorOpen(false)} 
      />

      {/* Header */}
      <header className="bg-amber-800 text-white py-8 px-6 shadow-lg no-print">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-black flex items-center space-x-2 tracking-tight">
              <span className="bg-white text-amber-800 px-2 py-0.5 rounded leading-none">JENGA</span>
              <span>TRACK</span>
            </h1>
            <p className="text-amber-100 opacity-80 mt-1 font-medium">Kenyan Construction & Interior Cost Estimator</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsRateEditorOpen(true)}
              className="bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center border border-amber-600 relative"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Market Rates Settings
              {hasOverrides && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-amber-800"></span>}
            </button>
            <div className="text-right hidden md:block">
              <p className="text-xs uppercase tracking-widest font-bold opacity-60">Price Index</p>
              <p className="text-sm font-semibold">Updated 2025 Database</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar: Form */}
          <div className="lg:col-span-1 no-print">
            <EstimatorForm onEstimate={handleEstimate} isLoading={isLoading} />
            
            <div className="mt-6 bg-amber-50 border border-amber-100 p-4 rounded-xl">
              <h4 className="text-amber-800 font-bold text-sm mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Costing Logic
              </h4>
              <p className="text-amber-700 text-xs leading-relaxed">
                The AI integrates your <b>Manual Overrides</b> (if any) with regional benchmarks. Trenching is estimated by volume/linear distance, while professional fees are derived from total construction costs per Kenyan Board of Registration of Architects and Quantity Surveyors (BORAQS) guidelines.
              </p>
            </div>
          </div>

          {/* Right Section: Results */}
          <div className="lg:col-span-2 space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center space-x-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span>{error}</span>
              </div>
            )}

            {!estimate && !isLoading && !error && (
              <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="bg-slate-100 p-6 rounded-full">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">No active estimate</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">Input your project size and finish level to generate a detailed Bill of Quantities including labor for trenching, demolition, and professional fees.</p>
                </div>
              </div>
            )}

            {isLoading && (
              <div className="bg-white rounded-2xl p-12 text-center space-y-6 shadow-sm border border-slate-200 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/4 mx-auto"></div>
                <div className="grid grid-cols-4 gap-4">
                  {[1,2,3,4].map(i => <div key={i} className="h-24 bg-slate-100 rounded-xl"></div>)}
                </div>
                <div className="h-64 bg-slate-100 rounded-xl"></div>
                <p className="text-slate-400 text-sm font-medium">Calculating phases based on your custom market rates...</p>
              </div>
            )}

            {estimate && projectParams && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800">Estimation Report</h2>
                    <p className="text-slate-500">{projectParams.size} sqm • {projectParams.finish} Finish • {projectParams.type}</p>
                  </div>
                  <div className="flex space-x-2 no-print">
                    <button 
                      onClick={handleExportCSV}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center shadow-sm"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                      Excel (CSV)
                    </button>
                    <button 
                      onClick={handlePrint}
                      className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center shadow-sm"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                      PDF Report
                    </button>
                  </div>
                </div>

                <SummaryDashboard data={estimate} size={projectParams.size} />
                <div className="mt-8">
                  <DetailedBreakdown data={estimate} />
                </div>
                
                <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600 leading-relaxed no-print">
                  <h4 className="font-bold text-slate-800 mb-2">Technical Note</h4>
                  <p>
                    Labor for <b>trenching, demolition, and site clearance</b> has been factored into the "Sub-structure" or "Preliminaries" phases. Professional fees for <b>Interior Designers and Engineers</b> are allocated separately based on industry standard percentages applied to the calculated project cost.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-20 py-8 border-t border-slate-200 no-print">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>© 2025 JengaTrack. All rights reserved. Data powered by Gemini AI Market Analysis.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
