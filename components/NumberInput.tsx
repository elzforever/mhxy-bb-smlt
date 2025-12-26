import React from 'react';

interface NumberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  subLabel?: string;
  error?: boolean;
}

export const NumberInput: React.FC<NumberInputProps> = ({ label, subLabel, error, className, ...props }) => {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-semibold text-gray-700 mb-1">
        {label}
        {subLabel && <span className="text-xs text-gray-400 font-normal ml-1">{subLabel}</span>}
      </label>
      <input
        type="number"
        className={`px-3 py-2 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md text-sm shadow-sm placeholder-gray-400
      focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
      disabled:bg-gray-100 disabled:text-gray-500 transition-colors ${className}`}
        onWheel={(e) => e.currentTarget.blur()}
        {...props}
      />
    </div>
  );
};