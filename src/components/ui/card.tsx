import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = "" }: CardProps) => (
  <div className={`bg-gray-900 rounded-lg border border-gray-700 shadow-xl ${className}`}>
    {children}
  </div>
);

export const CardContent = ({ children, className = "" }: CardProps) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

export const CardHeader = ({ children, className = "" }: CardProps) => (
  <div className={`px-6 py-4 border-b border-gray-700 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = "" }: CardProps) => (
  <h3 className={`text-base font-semibold text-white ${className}`}>
    {children}
  </h3>
);
