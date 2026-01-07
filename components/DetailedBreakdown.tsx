
import React from 'react';
import { EstimationResult } from '../types';

interface DetailedBreakdownProps {
  data: EstimationResult;
}

export const DetailedBreakdown: React.FC<DetailedBreakdownProps> = ({ data }) => {
  const formatter = new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800">Detailed Bill of Quantities (Provisional)</h3>
        <span className="text-xs bg-slate-100 px-2 py-1 rounded-full text-slate-500 font-semibold uppercase tracking-wider">Market Rate Analysis</span>
      </div>
      
      <div className="divide-y divide-slate-100">
        {data.breakdown.map((phase) => (
          <details key={phase.id} className="group" open>
            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-slate-50 transition-colors list-none">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <div>
                  <h4 className="font-bold text-slate-800">{phase.name}</h4>
                  <p className="text-xs text-slate-500">{phase.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-900">{formatter.format(phase.amount)}</div>
                <div className="text-xs text-slate-400">{phase.percentage.toFixed(1)}% of total</div>
              </div>
            </summary>
            
            <div className="px-6 pb-6 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase font-semibold">
                  <tr>
                    <th className="pb-3 pr-4">Item Description</th>
                    <th className="pb-3 px-4 text-center">Qty</th>
                    <th className="pb-3 px-4 text-center">Unit</th>
                    <th className="pb-3 px-4 text-right">Rate</th>
                    <th className="pb-3 pl-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {phase.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/30">
                      <td className="py-3 pr-4 text-slate-700 font-medium">{item.name}</td>
                      <td className="py-3 px-4 text-center text-slate-500">{item.quantity || '-'}</td>
                      <td className="py-3 px-4 text-center text-slate-500">{item.unit || '-'}</td>
                      <td className="py-3 px-4 text-right text-slate-500">{item.rate ? formatter.format(item.rate) : '-'}</td>
                      <td className="py-3 pl-4 text-right text-slate-900 font-semibold">{formatter.format(item.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>

      <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <span className="text-lg font-bold text-slate-800">Grand Total Estimate</span>
        <span className="text-2xl font-black text-amber-700">{formatter.format(data.totalCost)}</span>
      </div>
    </div>
  );
};
