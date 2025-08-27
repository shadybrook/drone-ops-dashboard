import React from 'react';

interface SeparatorProps {
  className?: string;
}

export const Separator = ({ className = "" }: SeparatorProps) => (
  <div className={`shrink-0 bg-gray-700 h-[1px] w-full ${className}`} />
);
