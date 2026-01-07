
import React from 'react';
import { MarketRates, FinishLevel } from '../types';
import { DEFAULT_MARKET_RATES } from '../constants';

interface MarketRateEditorProps {
  rates: MarketRates;
  onChange: (newRates: MarketRates) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const MarketRateEditor: React.FC<MarketRateEditorProps> = ({ rates, onChange, isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleInputChange = (category: keyof MarketRates, field: string, value: number) => {
    const newRates = { ...rates };
    if (category === 'basePerSqm') {
      (newRates.basePerSqm as any)[field] = value;
    } else {
      (newRates[category] as any)[field] = value;
    }
    onChange(newRates);
  };

  const isOverridden = (category: keyof MarketRates, field: string, value: number) => {
    const defaultValue = category === 'basePerSqm' 
      ? (DEFAULT_MARKET_RATES.basePerSqm as any)[field]
      : (DEFAULT_MARKET_RATES[category] as any)[field];
    return value !== defaultValue;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-amber-50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Market Rate Overrides</h2>
            <p className="text-sm text-slate-500">Customize the unit prices used for estimation</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Base Costs */}
          <section>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-6 h-6 rounded bg-amber-100 text-amber-600 flex items-center justify-center mr-2 text-xs">01</span>
              Base Construction (KES/SQM)
            </h3>
            <div className="space-y-3">
              {Object.values(FinishLevel).map(lvl => (
                <div key={lvl}>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">{lvl} Finish</label>
                  <input 
                    type="number"
                    value={rates.basePerSqm[lvl]}
                    onChange={(e) => handleInputChange('basePerSqm', lvl, Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none ${isOverridden('basePerSqm', lvl, rates.basePerSqm[lvl]) ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'}`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Labor */}
          <section>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-6 h-6 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center mr-2 text-xs">02</span>
              Labor Rates
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Avg Labor KES/SQM', field: 'ratePerSqm' },
                { label: 'Trenching (per lm)', field: 'trenching' },
                { label: 'Demolition (per sqm)', field: 'demolition' },
                { label: 'Site Clearance (per sqm)', field: 'clearance' },
              ].map(item => (
                <div key={item.field}>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">{item.label}</label>
                  <input 
                    type="number"
                    value={(rates.labor as any)[item.field]}
                    onChange={(e) => handleInputChange('labor', item.field, Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none ${isOverridden('labor', item.field, (rates.labor as any)[item.field]) ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'}`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Professionals */}
          <section>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-2 text-xs">03</span>
              Professional Fees (%)
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Architect', field: 'architect' },
                { label: 'Structural Engineer', field: 'engineer' },
                { label: 'Interior Designer', field: 'interiorDesigner' },
                { label: 'Quantity Surveyor', field: 'quantitySurveyor' },
              ].map(item => (
                <div key={item.field}>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">{item.label} (e.g. 0.06 = 6%)</label>
                  <input 
                    type="number"
                    step="0.01"
                    value={(rates.professionals as any)[item.field]}
                    onChange={(e) => handleInputChange('professionals', item.field, Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none ${isOverridden('professionals', item.field, (rates.professionals as any)[item.field]) ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'}`}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Key Materials */}
          <section>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-6 h-6 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-2 text-xs">04</span>
              Material Prices (KES)
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Cement (50kg bag)', field: 'cement' },
                { label: 'Steel (per kg)', field: 'steel' },
                { label: 'Sand (per ton)', field: 'sand' },
                { label: 'Timber (per ft)', field: 'timber' },
              ].map(item => (
                <div key={item.field}>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">{item.label}</label>
                  <input 
                    type="number"
                    value={(rates.materials as any)[item.field]}
                    onChange={(e) => handleInputChange('materials', item.field, Number(e.target.value))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none ${isOverridden('materials', item.field, (rates.materials as any)[item.field]) ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'}`}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
          <button 
            onClick={() => onChange(DEFAULT_MARKET_RATES)}
            className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
          >
            Reset to Defaults
          </button>
          <button 
            onClick={onClose}
            className="bg-slate-800 text-white px-8 py-2 rounded-lg font-bold hover:bg-slate-900 transition-colors"
          >
            Apply Overrides
          </button>
        </div>
      </div>
    </div>
  );
};
