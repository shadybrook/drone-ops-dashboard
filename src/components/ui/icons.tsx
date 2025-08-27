import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

// Simple icon components to replace lucide-react
export const Cpu = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);

export const Shield = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const Battery = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-green-600 rounded ${className}`} />
);

export const Activity = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-red-600 rounded ${className}`} />
);

export const Satellite = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-purple-600 rounded ${className}`} />
);

export const Radio = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-indigo-600 rounded ${className}`} />
);

export const Thermometer = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-orange-600 rounded ${className}`} />
);

export const Gauge = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-yellow-600 rounded ${className}`} />
);

export const AlertTriangle = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-amber-600 rounded ${className}`} />
);

export const CheckCircle = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-green-600 rounded ${className}`} />
);

export const WifiOff = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);

export const Signal = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const Download = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-green-600 rounded ${className}`} />
);

export const Upload = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const RefreshCw = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);

export const Settings = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);

export const Power = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-red-600 rounded ${className}`} />
);

export const Zap = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-yellow-600 rounded ${className}`} />
);

export const Wind = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const Navigation = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-indigo-600 rounded ${className}`} />
);

export const Plane = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const Target = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-red-600 rounded ${className}`} />
);

export const Clock = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);

export const MapPin = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-red-600 rounded ${className}`} />
);

export const Eye = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-blue-600 rounded ${className}`} />
);

export const HardDrive = ({ className = "" }: IconProps) => (
  <div className={`w-4 h-4 bg-gray-600 rounded ${className}`} />
);
