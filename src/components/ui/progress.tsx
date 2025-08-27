import React from 'react';

interface ProgressProps {
  value: number;
  className?: string;
}

export const Progress = ({ value, className = "" }: ProgressProps) => (
  <div className={`relative h-3 w-full overflow-hidden rounded-full bg-gray-700 border border-gray-600 ${className}`}>
    <div
      className="h-full w-full flex-1 bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </div>
);
