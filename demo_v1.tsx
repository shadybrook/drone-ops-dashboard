import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { 
  Cpu, Shield, Battery, Activity, Satellite, Radio, Thermometer, 
  Gauge, AlertTriangle, CheckCircle, WifiOff, Signal, Download, 
  Upload, RefreshCw, Settings, Power, Zap, Wind, Navigation,
  Plane, Target, Clock, MapPin, Eye, HardDrive
} from "lucide-react";

// Realistic telemetry data
const flightTelemetry = [
  { time: "14:20:00", alt: 152.3, speed: 12.5, battery: 94, temp: 42 },
  { time: "14:20:30", alt: 158.7, speed: 13.2, battery: 93, temp: 44 },
  { time: "14:21:00", alt: 161.2, speed: 14.1, battery: 92, temp: 45 },
  { time: "14:21:30", alt: 164.5, speed: 13.8, battery: 91, temp: 46 },
  { time: "14:22:00", alt: 167.9, speed: 12.9, battery: 90, temp: 47 },
  { time: "14:22:30", alt: 171.2, speed: 13.5, battery: 89, temp: 48 }
];

const systemHealth = [
  { component: "Flight Controller", status: "HEALTHY", temp: 38.2, uptime: "04:23:17" },
  { component: "GPS Module", status: "HEALTHY", temp: 35.1, uptime: "04:23:17" },
  { component: "ESC Bank 1-4", status: "HEALTHY", temp: 52.3, uptime: "04:23:17" },
  { component: "Camera Gimbal", status: "WARNING", temp: 58.7, uptime: "04:21:03" },
  { component: "Radio Modem", status: "HEALTHY", temp: 41.5, uptime: "04:23:17" },
  { component: "Payload Bay", status: "HEALTHY", temp: 29.8, uptime: "04:23:17" }
];

const networkMetrics = [
  { time: "14:20", rssi: -67, latency: 45, throughput: 2.3, packets: 1247 },
  { time: "14:21", rssi: -71, latency: 52, throughput: 2.1, packets: 1251 },
  { time: "14:22", rssi: -69, latency: 48, throughput: 2.4, packets: 1255 },
  { time: "14:23", rssi: -73, latency: 58, throughput: 1.9, packets: 1259 },
  { time: "14:24", rssi: -75, latency: 62, throughput: 1.7, packets: 1263 }
];

const batteryPacks = [
  { id: "MAIN", voltage: 22.3, current: 8.5, temp: 38.2, cycles: 47, health: 98 },
  { id: "AUX", voltage: 11.1, current: 2.1, temp: 35.7, cycles: 23, health: 99 },
  { id: "PAYLOAD", voltage: 5.0, current: 1.8, temp: 32.1, cycles: 12, health: 100 }
];

const fleetStatus = [
  { 
    id: "HAWK-07", 
    status: "IN_FLIGHT", 
    lat: 28.6139, 
    lon: 77.2090, 
    alt: 167.9, 
    battery: 89, 
    signal: -69,
    mission: "CARGO_DELIVERY",
    eta: "00:14:32"
  },
  { 
    id: "HAWK-12", 
    status: "READY", 
    lat: 28.6089, 
    lon: 77.2045, 
    alt: 0.0, 
    battery: 100, 
    signal: -45,
    mission: "STANDBY",
    eta: "—"
  },
  { 
    id: "HAWK-03", 
    status: "CHARGING", 
    lat: 28.6089, 
    lon: 77.2045, 
    alt: 0.0, 
    battery: 67, 
    signal: -35,
    mission: "MAINTENANCE",
    eta: "01:23:00"
  },
  { 
    id: "HAWK-19", 
    status: "UPDATING", 
    lat: 28.6089, 
    lon: 77.2045, 
    alt: 0.0, 
    battery: 85, 
    signal: -38,
    mission: "FIRMWARE_UPDATE",
    eta: "00:05:47"
  }
];

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    HEALTHY: "bg-green-100 text-green-800",
    WARNING: "bg-yellow-100 text-yellow-800",
    CRITICAL: "bg-red-100 text-red-800",
    IN_FLIGHT: "bg-blue-100 text-blue-800",
    READY: "bg-green-100 text-green-800",
    CHARGING: "bg-orange-100 text-orange-800",
    UPDATING: "bg-purple-100 text-purple-800"
  };
  
  return (
    <Badge className={variants[status] || "bg-gray-100 text-gray-800"}>
      {status.replace(/_/g, " ")}
    </Badge>
  );
}

function FlightMap() {
  return (
    <div className="relative h-80 w-full rounded-lg bg-slate-50 border overflow-hidden">
      {/* Coordinate grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100">
        <svg className="absolute inset-0 h-full w-full opacity-40">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Flight path */}
          <path 
            d="M 60,280 Q 180,220 300,180 Q 420,140 540,120" 
            fill="none" 
            stroke="#3b82f6" 
            strokeWidth="3" 
            strokeDasharray="8,4"
            opacity="0.8"
          />
          
          {/* No-fly zones */}
          <circle cx="200" cy="200" r="40" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,4" />
          <circle cx="450" cy="120" r="25" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,4" />
          
          {/* Current position */}
          <g transform="translate(300,180)">
            <circle r="8" fill="#1f2937" />
            <circle r="4" fill="#3b82f6" />
            <text x="15" y="5" className="text-xs fill-slate-700 font-medium">HAWK-07</text>
            <text x="15" y="18" className="text-xs fill-slate-500">167.9m AGL</text>
          </g>
          
          {/* Waypoints */}
          <circle cx="180" cy="220" r="4" fill="#10b981" />
          <text x="188" y="225" className="text-xs fill-green-700">WP1</text>
          
          <circle cx="420" cy="140" r="4" fill="#10b981" />
          <text x="428" y="145" className="text-xs fill-green-700">WP2</text>
          
          <circle cx="540" cy="120" r="4" fill="#f59e0b" />
          <text x="548" y="125" className="text-xs fill-amber-700">DEST</text>
        </svg>
      </div>
      
      {/* Map controls */}
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        <div className="bg-white/90 rounded-lg px-3 py-2 shadow-sm text-xs">
          <div className="font-medium">28°36'50.2"N 77°12'32.4"E</div>
          <div className="text-slate-500">Ground Speed: 13.5 m/s</div>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 flex gap-2">
        <Button size="sm" variant="outline" className="h-8">
          <Target className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline" className="h-8">
          <Navigation className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="absolute bottom-4 left-4 bg-white/90 rounded-lg px-3 py-2 shadow-sm text-xs">
        <div className="font-medium text-amber-700">⚠ Restricted Zone Ahead</div>
        <div className="text-slate-500">0.8 km - Auto-altitude adjustment</div>
      </div>
    </div>
  );
}

export default function DroneOpsPanel() {
  const [selectedDrone, setSelectedDrone] = useState("HAWK-07");
  const [autoUpdate, setAutoUpdate] = useState(true);
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">DroneOps Command Center</h1>
                <p className="text-sm text-slate-600">Remote Avionics Control & Health Monitoring</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Live Telemetry</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">Auto-refresh</span>
                <Switch 
                  checked={autoUpdate} 
                  onCheckedChange={setAutoUpdate}
                />
              </div>
              <Badge variant="outline" className="bg-blue-50">
                <Satellite className="h-3 w-3 mr-1" />
                4 Aircraft Online
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Tabs defaultValue="flight" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="flight">Flight Control</TabsTrigger>
            <TabsTrigger value="avionics">Avionics Health</TabsTrigger>
            <TabsTrigger value="comms">Communications</TabsTrigger>
            <TabsTrigger value="power">Power Systems</TabsTrigger>
            <TabsTrigger value="fleet">Fleet Management</TabsTrigger>
          </TabsList>

          {/* Flight Control Tab */}
          <TabsContent value="flight">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Mission: CARGO_DELIVERY_07
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Auto Pilot</Badge>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        HEALTHY
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FlightMap />
                  
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-sm font-medium mb-1">
                        <Activity className="h-4 w-4" />
                        Altitude
                      </div>
                      <div className="text-2xl font-bold">167.9m</div>
                      <div className="text-xs text-slate-600">AGL • Target: 170m</div>
                    </div>
                    
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-sm font-medium mb-1">
                        <Wind className="h-4 w-4" />
                        Ground Speed
                      </div>
                      <div className="text-2xl font-bold">13.5m/s</div>
                      <div className="text-xs text-slate-600">Wind: 2.1m/s NNE</div>
                    </div>
                    
                    <div className="bg-slate-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-sm font-medium mb-1">
                        <Clock className="h-4 w-4" />
                        ETA Destination
                      </div>
                      <div className="text-2xl font-bold">00:14:32</div>
                      <div className="text-xs text-slate-600">Distance: 2.8km</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center gap-3 mt-6">
                    <Button variant="outline" size="sm">
                      <Target className="h-4 w-4 mr-2" />
                      Return to Launch
                    </Button>
                    <Button variant="outline" size="sm">
                      <Navigation className="h-4 w-4 mr-2" />
                      Hold Position
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      <Power className="h-4 w-4 mr-2" />
                      Emergency Land
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Live Telemetry
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-slate-600 mb-2">Altitude Trend (AGL)</div>
                      <div className="h-24">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={flightTelemetry.slice(-6)}>
                            <Line 
                              type="monotone" 
                              dataKey="alt" 
                              stroke="#3b82f6" 
                              strokeWidth={2}
                              dot={false}
                            />
                            <Tooltip formatter={(value) => [`${value}m`, "Altitude"]} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Battery</span>
                        <div className="flex items-center gap-2">
                          <Progress value={89} className="w-20 h-2" />
                          <span className="text-sm font-medium">89%</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Signal Strength</span>
                        <div className="flex items-center gap-2">
                          <Signal className="h-4 w-4" />
                          <span className="text-sm font-medium">-69 dBm</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm">System Temp</span>
                        <div className="flex items-center gap-2">
                          <Thermometer className="h-4 w-4" />
                          <span className="text-sm font-medium">48°C</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Flight Time</span>
                        <span className="text-sm font-medium">00:23:17</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Avionics Health Tab */}
          <TabsContent value="avionics">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5" />
                    System Health Monitor
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {systemHealth.map((system, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <div className="font-medium text-sm">{system.component}</div>
                          <div className="text-xs text-slate-600">
                            {system.temp}°C • Uptime: {system.uptime}
                          </div>
                        </div>
                        <StatusBadge status={system.status} />
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-medium text-amber-800">
                        Camera Gimbal: High Temperature
                      </span>
                    </div>
                    <div className="text-xs text-amber-700 mt-1">
                      58.7°C (Threshold: 55°C) • Recommend inspection after landing
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Firmware & Updates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Flight Controller</span>
                        <Badge variant="outline">v4.2.1</Badge>
                      </div>
                      <div className="text-xs text-slate-600">
                        Last updated: 2 days ago • Latest: v4.2.1 ✓
                      </div>
                    </div>
                    
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">ESC Firmware</span>
                        <Badge className="bg-blue-100 text-blue-800">Update Available</Badge>
                      </div>
                      <div className="text-xs text-blue-700 mb-2">
                        Current: v2.1.0 → Latest: v2.1.3
                      </div>
                      <Button size="sm" className="h-7">
                        <Download className="h-3 w-3 mr-1" />
                        Schedule Update
                      </Button>
                    </div>
                    
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Radio Firmware</span>
                        <Badge variant="outline">v1.8.2</Badge>
                      </div>
                      <div className="text-xs text-slate-600">
                        Last updated: 1 week ago • Latest: v1.8.2 ✓
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="text-xs text-slate-600">
                      <div className="flex items-center gap-1 mb-1">
                        <HardDrive className="h-3 w-3" />
                        Storage: 2.3GB used / 8GB total
                      </div>
                      <div>
                        Next maintenance window: Tonight 02:00-04:00 UTC
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Communications Tab */}
          <TabsContent value="comms">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="h-5 w-5" />
                    Communication Links
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Signal className="h-4 w-4 text-green-600" />
                          <span className="font-medium">Primary Radio (900MHz)</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800">ACTIVE</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-xs">
                        <div>RSSI: <span className="font-medium">-69 dBm</span></div>
                        <div>SNR: <span className="font-medium">12.3 dB</span></div>
                        <div>Range: <span className="font-medium">2.8 km</span></div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <WifiOff className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">Backup 4G (LTE)</span>
                        </div>
                        <Badge variant="outline">STANDBY</Badge>
                      </div>
                      <div className="text-xs text-slate-600">
                        Auto-failover enabled • Latency: ~150ms
                      </div>
                    </div>
                    
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Satellite className="h-4 w-4 text-slate-400" />
                          <span className="font-medium">Satellite Link</span>
                        </div>
                        <Badge variant="outline">BACKUP</Badge>
                      </div>
                      <div className="text-xs text-slate-600">
                        Iridium • Emergency use only
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Network Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-slate-600 mb-2">Signal Strength (dBm)</div>
                      <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={networkMetrics}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} domain={[-80, -60]} />
                            <Tooltip />
                            <Line 
                              type="monotone" 
                              dataKey="rssi" 
                              stroke="#3b82f6" 
                              strokeWidth={2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <div className="text-lg font-bold">45ms</div>
                        <div className="text-xs text-slate-600">Latency</div>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <div className="text-lg font-bold">2.3MB/s</div>
                        <div className="text-xs text-slate-600">Throughput</div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between text-sm">
                        <span>Packet Loss</span>
                        <span className="font-medium text-green-600">0.02%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-1">
                        <span>Data Usage</span>
                        <span className="font-medium">847MB / 2GB</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Power Systems Tab */}
          <TabsContent value="power">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Battery className="h-5 w-5" />
                    Battery Management System
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {batteryPacks.map((pack, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="font-medium">{pack.id} Battery</div>
                          <Badge className="bg-green-100 text-green-800">
                            {pack.health}% Health
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-slate-600">Voltage:</span>
                            <span className="font-medium ml-1">{pack.voltage}V</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Current:</span>
                            <span className="font-medium ml-1">{pack.current}A</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Temperature:</span>
                            <span className="font-medium ml-1">{pack.temp}°C</span>
                          </div>
                          <div>
                            <span className="text-slate-600">Cycles:</span>
                            <span className="font-medium ml-1">{pack.cycles}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span>State of Charge</span>
                            <span>{pack.id === 'MAIN' ? '89%' : pack.id === 'AUX' ? '94%' : '100%'}</span>
                          </div>
                          <Progress 
                            value={pack.id === 'MAIN' ? 89 : pack.id === 'AUX' ? 94 : 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                    
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">
                          Power Optimization Active
                        </span>
                      </div>
                      <div className="text-xs text-blue-700 mt-1">
                        Estimated flight time remaining: 18 minutes
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="h-5 w-5" />
                    Power Consumption Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-slate-600 mb-2">Current Draw by System (A)</div>
                      <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={[
                            { system: 'Motors', current: 8.5 },
                            { system: 'Avionics', current: 2.1 },
                            { system: 'Payload', current: 1.8 },
                            { system: 'Comms', current: 0.9 },
                            { system: 'Other', current: 0.7 }
                          ]}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="system" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip formatter={(value) => [`${value}A`, "Current Draw"]} />
                            <Bar dataKey="current" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <div className="text-lg font-bold">312W</div>
                        <div className="text-xs text-slate-600">Total Power</div>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-3 text-center">
                        <div className="text-lg font-bold">14.2A</div>
                        <div className="text-xs text-slate-600">Total Current</div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-slate-600">
                      <div>• Motor efficiency: 89.3%</div>
                      <div>• Battery discharge rate: 0.8C</div>
                      <div>• Thermal management: Normal</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Fleet Management Tab */}
          <TabsContent value="fleet">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Plane className="h-5 w-5" />
                      Fleet Overview
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Refresh All
                      </Button>
                      <Button size="sm">
                        <Settings className="h-4 w-4 mr-1" />
                        Fleet Config
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {fleetStatus.map((drone, i) => (
                      <div 
                        key={i} 
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedDrone === drone.id 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                        onClick={() => setSelectedDrone(drone.id)}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="font-medium">{drone.id}</div>
                          <StatusBadge status={drone.status} />
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-600">Mission:</span>
                            <span className="font-medium">{drone.mission.replace(/_/g, ' ')}</span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-slate-600">Battery:</span>
                            <div className="flex items-center gap-2">
                              <Progress value={drone.battery} className="w-12 h-1.5" />
                              <span className="font-medium">{drone.battery}%</span>
                            </div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-slate-600">Signal:</span>
                            <span className="font-medium">{drone.signal} dBm</span>
                          </div>
                          
                          {drone.status === 'IN_FLIGHT' && (
                            <div className="flex justify-between">
                              <span className="text-slate-600">Altitude:</span>
                              <span className="font-medium">{drone.alt}m</span>
                            </div>
                          )}
                          
                          <div className="flex justify-between">
                            <span className="text-slate-600">ETA:</span>
                            <span className="font-medium">{drone.eta}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3 pt-3 border-t border-slate-200">
                          <div className="text-xs text-slate-500">
                            {drone.lat.toFixed(4)}°N, {drone.lon.toFixed(4)}°E
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Selected Drone Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    {selectedDrone} - Detailed View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 lg:grid-cols-3">
                    <div>
                      <h4 className="font-medium mb-3">Recent Commands</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                          <span>TAKEOFF</span>
                          <span className="text-xs text-slate-500">14:19:45</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                          <span>SET_WAYPOINT_2</span>
                          <span className="text-xs text-slate-500">14:20:12</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                          <span>ALTITUDE_ADJUST</span>
                          <span className="text-xs text-slate-500">14:21:33</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">System Alerts</h4>
                      <div className="space-y-2">
                        <div className="p-2 bg-amber-50 border border-amber-200 rounded text-sm">
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3 text-amber-600" />
                            <span className="font-medium">Temperature Warning</span>
                          </div>
                          <div className="text-xs text-amber-700 mt-1">
                            Gimbal: 58.7°C (Limit: 60°C)
                          </div>
                        </div>
                        
                        <div className="p-2 bg-blue-50 border border-blue-200 rounded text-sm">
                          <div className="flex items-center gap-1">
                            <Upload className="h-3 w-3 text-blue-600" />
                            <span className="font-medium">Firmware Update Available</span>
                          </div>
                          <div className="text-xs text-blue-700 mt-1">
                            ESC firmware v2.1.3 ready
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3">Quick Actions</h4>
                      <div className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <Target className="h-4 w-4 mr-2" />
                          Return to Launch
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <Navigation className="h-4 w-4 mr-2" />
                          Hold Position
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <Download className="h-4 w-4 mr-2" />
                          Download Logs
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start">
                          <Settings className="h-4 w-4 mr-2" />
                          Remote Configure
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <div>
              © 2025 DroneOps Systems • Real-time Avionics Control Platform
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span>System Operational</span>
              </div>
              <div>Last update: {new Date().toLocaleTimeString()}</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}