
import React from 'react';
import { EstimationResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface SummaryDashboardProps {
  data: EstimationResult;
  size: number;
}

const COLORS = ['#d97706', '#059669', '#2563eb', '#7c3aed', '#db2777', '#4b5563', '#ea580c'];

export const SummaryDashboard: React.FC<SummaryDashboardProps> = ({ data, size }) => {
  const chartData = data.breakdown.map(phase => ({
    name: phase.name,
    value: phase.amount
  }));

  const formatter = new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Total Project Cost</p>
          <p className="text-2xl font-bold text-slate-900">{formatter.format(data.totalCost)}</p>
          <p className="text-xs text-slate-400 mt-1">approx. {formatter.format(data.totalCost / size)} / sqm</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Labor Cost (est.)</p>
          <p className="text-2xl font-bold text-amber-600">{formatter.format(data.laborCost)}</p>
          <p className="text-xs text-slate-400 mt-1">{((data.laborCost / data.totalCost) * 100).toFixed(1)}% of total</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Professional Fees</p>
          <p className="text-2xl font-bold text-emerald-600">{formatter.format(data.professionalFees)}</p>
          <p className="text-xs text-slate-400 mt-1">Designers, Engineers, QS</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500 font-medium">Material Cost</p>
          <p className="text-2xl font-bold text-blue-600">{formatter.format(data.totalCost - data.laborCost - data.professionalFees)}</p>
          <p className="text-xs text-slate-400 mt-1">Structural & Interior</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Cost Distribution by Phase</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatter.format(value)} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
