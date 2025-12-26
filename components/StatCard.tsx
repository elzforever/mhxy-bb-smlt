import React from 'react';

interface StatCardProps {
  label: string;
  value: number;
  subLabel: string;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, subLabel, color = "bg-white" }) => {
  return (
    <div className={`${color} p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center transition-transform hover:-translate-y-1 duration-200`}>
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-2xl font-black text-gray-800 my-1">{value.toLocaleString()}</span>
      <span className="text-xs text-gray-400 font-mono">{subLabel}</span>
    </div>
  );
};