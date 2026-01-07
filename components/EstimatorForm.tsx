
import React from 'react';
import { ProjectType, FinishLevel } from '../types';

interface EstimatorFormProps {
  onEstimate: (params: { size: number; type: ProjectType; finish: FinishLevel; notes: string }) => void;
  isLoading: boolean;
}

export const EstimatorForm: React.FC<EstimatorFormProps> = ({ onEstimate, isLoading }) => {
  const [size, setSize] = React.useState<number>(100);
  const [type, setType] = React.useState<ProjectType>(ProjectType.BOTH);
  const [finish, setFinish] = React.useState<FinishLevel>(FinishLevel.STANDARD);
  const [notes, setNotes] = React.useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEstimate({ size, type, finish, notes });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Project Parameters</h2>
      
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Project Size (sqm)</label>
          <input 
            type="number" 
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            min="10"
            max="10000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Estimate For</label>
          <select 
            value={type}
            onChange={(e) => setType(e.target.value as ProjectType)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
          >
            <option value={ProjectType.ARCHITECTURE}>Architecture (Shell & Core)</option>
            <option value={ProjectType.INTERIOR_DESIGN}>Interior Design (Finishes & Furniture)</option>
            <option value={ProjectType.BOTH}>Full Project (End-to-End)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Finish Level</label>
          <div className="grid grid-cols-3 gap-3">
            {Object.values(FinishLevel).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setFinish(lvl)}
                className={`py-2 px-3 text-sm font-medium rounded-lg border transition-all ${
                  finish === lvl 
                  ? 'bg-amber-100 border-amber-600 text-amber-900 shadow-sm' 
                  : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Custom Notes / Specific Materials</label>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Italian marble tiles, mahogany doors, solar heating..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none h-24"
          />
        </div>

        <button 
          type="submit"
          disabled={isLoading}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Estimating...</span>
            </>
          ) : (
            <>
              <span>Generate Detailed Estimate</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
