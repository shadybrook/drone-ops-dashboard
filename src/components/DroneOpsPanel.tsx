import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, XAxis, YAxis } from "@/components/ui/charts";
import { 
  Cpu, Battery, Activity, Satellite, Radio, 
  Gauge, AlertTriangle, CheckCircle, WifiOff, Signal, Download, 
  Upload, RefreshCw, Settings, Power, Zap, Navigation,
  Plane, Target, MapPin, Eye, HardDrive
} from "@/components/ui/icons";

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
  // Dynamic import to handle SSR issues
  const [MapContainer, setMapContainer] = useState<any>(null);
  const [TileLayer, setTileLayer] = useState<any>(null);
  const [Polyline, setPolyline] = useState<any>(null);
  const [Circle, setCircle] = useState<any>(null);
  const [Marker, setMarker] = useState<any>(null);
  const [Popup, setPopup] = useState<any>(null);

  React.useEffect(() => {
    import('react-leaflet').then((leaflet) => {
      setMapContainer(() => leaflet.MapContainer);
      setTileLayer(() => leaflet.TileLayer);
      setPolyline(() => leaflet.Polyline);
      setCircle(() => leaflet.Circle);
      setMarker(() => leaflet.Marker);
      setPopup(() => leaflet.Popup);
    });
  }, []);

  // Import Leaflet CSS
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      // Dynamic import of Leaflet CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);
    }
  }, []);

  if (!MapContainer) {
    return (
      <div className="relative h-80 w-full rounded-lg bg-gray-800 border border-gray-700 overflow-hidden flex items-center justify-center">
        <div className="text-gray-400 text-sm">Loading Interactive Map...</div>
      </div>
    );
  }

  const center = [28.6139, 77.2090]; // Delhi coordinates  
  const flightPath = [
    [28.6139, 77.2090],
    [28.6200, 77.2150], 
    [28.6250, 77.2200],
    [28.6300, 77.2250]
  ];

  return (
    <div className="relative h-80 w-full rounded-lg bg-gray-800 border border-gray-700 overflow-hidden">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <Polyline 
          pathOptions={{ 
            color: '#06b6d4', 
            weight: 3, 
            dashArray: '8,4',
            opacity: 0.9 
          }} 
          positions={flightPath} 
        />
        <Circle 
          center={[28.6180, 77.2120]} 
          pathOptions={{ 
            color: '#ef4444', 
            fillColor: 'rgba(239,68,68,0.2)', 
            fillOpacity: 0.2,
            weight: 2,
            dashArray: '4,4'
          }} 
          radius={500} 
        />
        <Circle 
          center={[28.6280, 77.2220]} 
          pathOptions={{ 
            color: '#f59e0b', 
            fillColor: 'rgba(245,158,11,0.2)', 
            fillOpacity: 0.2,
            weight: 2,
            dashArray: '4,4'
          }} 
          radius={300} 
        />
        <Marker position={[28.6250, 77.2200]}>
          <Popup>
            <div className="text-gray-900">
              <strong>HAWK-07</strong><br />
              167.9m AGL<br />
              Status: In Flight
      </div>
          </Popup>
        </Marker>
      </MapContainer>
      
      {/* Overlay controls */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-[1000]">
        <div className="bg-gray-900/90 border border-gray-700 rounded-lg px-3 py-2 text-xs backdrop-blur-sm">
          <div className="font-bold text-white">28°36'50.2"N 77°12'32.4"E</div>
          <div className="text-gray-400">GS: 13.5 m/s • HDG: 045°</div>
        </div>
      </div>
      
      <div className="absolute top-4 right-4 flex gap-2 z-[1000]">
        <Button className="h-8 w-8 p-0 bg-gray-700/90 border border-gray-600 hover:bg-gray-600 backdrop-blur-sm">
          <Target className="h-4 w-4" />
        </Button>
        <Button className="h-8 w-8 p-0 bg-gray-700/90 border border-gray-600 hover:bg-gray-600 backdrop-blur-sm">
          <Navigation className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="absolute bottom-4 left-4 bg-amber-900/90 border border-amber-700 rounded-lg px-3 py-2 text-xs z-[1000] backdrop-blur-sm">
        <div className="font-bold text-amber-300">RESTRICTED ZONE AHEAD</div>
        <div className="text-amber-400">0.8 km • Auto-altitude engaged</div>
      </div>
    </div>
  );
}

export default function DroneOpsPanel() {
  const [selectedDrone, setSelectedDrone] = useState("HAWK-07");
  const [autoUpdate, setAutoUpdate] = useState(true);
  
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Plane className="h-5 w-5 text-white" />
              </div>
              <div>
                  <h1 className="text-lg font-bold text-white">DroneOps Control</h1>
                  <p className="text-xs text-gray-400 font-medium">Mission Command Interface</p>
              </div>
            </div>
            
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg">
                  <div className="h-2 w-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-gray-300">DATALINK ACTIVE</span>
              </div>
                <div className="text-xs text-gray-400">
                  System Status: <span className="text-emerald-400 font-medium">OPERATIONAL</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg">
                <span className="text-xs text-gray-400">Auto-refresh</span>
                <Switch 
                  checked={autoUpdate} 
                  onCheckedChange={setAutoUpdate}
                />
              </div>
              <Badge className="bg-blue-900/50 text-blue-300 border border-blue-700">
                <Satellite className="h-3 w-3 mr-1.5" />
                4 Units Active
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Tabs defaultValue="flight" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-900 border border-gray-700 rounded-lg p-1">
            <TabsTrigger value="flight" className="text-sm data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white transition-all">
              Flight Control
            </TabsTrigger>
            <TabsTrigger value="avionics" className="text-sm data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white transition-all">
              System Health
            </TabsTrigger>
            <TabsTrigger value="comms" className="text-sm data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white transition-all">
              Communications
            </TabsTrigger>
            <TabsTrigger value="power" className="text-sm data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white transition-all">
              Power Systems
            </TabsTrigger>
            <TabsTrigger value="fleet" className="text-sm data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-300 hover:text-white transition-all">
              Fleet Overview
            </TabsTrigger>
          </TabsList>

          {/* Flight Control Tab */}
          <TabsContent value="flight">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2 bg-gray-900 border-gray-700">
                <CardHeader className="border-gray-700">
                  <CardTitle className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <div className="h-6 w-6 bg-gradient-to-br from-red-500 to-red-600 rounded flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-white" />
                    </div>
                      <div>
                        <span className="text-lg font-bold">CARGO_DELIVERY_07</span>
                        <div className="text-xs text-gray-400 font-normal">Active Mission</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-blue-900/50 text-blue-300 border border-blue-700 font-medium">
                        AUTOPILOT ENGAGED
                      </Badge>
                      <Badge className="bg-emerald-900/50 text-emerald-300 border border-emerald-700 font-medium">
                        <CheckCircle className="h-3 w-3 mr-1.5" />
                        NOMINAL
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FlightMap />
                  
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                        <div className="h-4 w-4 bg-blue-500 rounded"></div>
                        ALTITUDE AGL
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">167.9m</div>
                      <div className="text-xs text-gray-400">Target: 170m • Delta: +2.1m</div>
                    </div>
                    
                    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                        <div className="h-4 w-4 bg-cyan-500 rounded"></div>
                        GROUND SPEED
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">13.5m/s</div>
                      <div className="text-xs text-gray-400">Wind: 2.1m/s NNE • 48.6 km/h</div>
                    </div>
                    
                    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                        <div className="h-4 w-4 bg-orange-500 rounded"></div>
                        TIME TO TARGET
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">14:32</div>
                      <div className="text-xs text-gray-400">Distance: 2.8km • ETA: 15:42</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center gap-3 mt-8">
                    <Button className="bg-gray-700 border border-gray-600 text-gray-200 hover:bg-gray-600 hover:text-white transition-all">
                      <Target className="h-4 w-4 mr-2" />
                      RTL SEQUENCE
                    </Button>
                    <Button className="bg-gray-700 border border-gray-600 text-gray-200 hover:bg-gray-600 hover:text-white transition-all">
                      <Navigation className="h-4 w-4 mr-2" />
                      HOLD POSITION
                    </Button>
                    <Button className="bg-red-600 border border-red-500 text-white hover:bg-red-500 transition-all font-bold">
                      <Power className="h-4 w-4 mr-2" />
                      EMERGENCY LAND
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader className="border-gray-700">
                  <CardTitle className="flex items-center gap-2 text-white">
                    <div className="h-5 w-5 bg-emerald-500 rounded"></div>
                    TELEMETRY STREAM
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="text-xs text-gray-400 mb-3 font-medium">ALTITUDE TREND (6-MIN WINDOW)</div>
                      <div className="h-24 bg-gray-800 border border-gray-700 rounded-lg">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={flightTelemetry.slice(-6)}>
                            <Line 
                              type="monotone" 
                              dataKey="alt" 
                              stroke="#3b82f6" 
                              strokeWidth={2}
                              dot={false}
                            />
                            <Tooltip formatter={(value: any) => [`${value}m`, "Altitude"]} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <Separator className="bg-gray-700" />
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-green-500 rounded"></div>
                          <span className="text-sm text-gray-300 font-medium">BATTERY LEVEL</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={89} className="w-20 h-2" />
                          <span className="text-sm font-bold text-white">89%</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-blue-500 rounded"></div>
                          <span className="text-sm text-gray-300 font-medium">SIGNAL STRENGTH</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">-69 dBm</span>
                          <div className="text-xs text-gray-400">EXCELLENT</div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-orange-500 rounded"></div>
                          <span className="text-sm text-gray-300 font-medium">CORE TEMP</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">48°C</span>
                          <div className="text-xs text-gray-400">NORMAL</div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 bg-cyan-500 rounded"></div>
                          <span className="text-sm text-gray-300 font-medium">FLIGHT TIME</span>
                        </div>
                        <span className="text-sm font-bold text-white">23:17</span>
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
                                      <div className="space-y-3">
                    {systemHealth.map((system, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <div>
                            <div className="font-medium text-sm text-white">{system.component}</div>
                            <div className="text-xs text-gray-400">
                            {system.temp}°C • Uptime: {system.uptime}
                          </div>
                        </div>
                        <StatusBadge status={system.status} />
                      </div>
                    ))}
                  </div>
                  
                    <div className="mt-4 p-3 bg-amber-900/30 border border-amber-700 rounded-lg">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-400" />
                        <span className="text-sm font-medium text-amber-300">
                        Camera Gimbal: High Temperature
                      </span>
                    </div>
                      <div className="text-xs text-amber-400 mt-1">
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
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-white">Flight Controller</span>
                          <Badge className="bg-gray-700 text-gray-300 border border-gray-600">v4.2.1</Badge>
                      </div>
                        <div className="text-xs text-gray-400">
                        Last updated: 2 days ago • Latest: v4.2.1 ✓
                      </div>
                    </div>
                    
                      <div className="p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-white">ESC Firmware</span>
                          <Badge className="bg-blue-800 text-blue-300 border border-blue-600">Update Available</Badge>
                      </div>
                        <div className="text-xs text-blue-400 mb-2">
                        Current: v2.1.0 → Latest: v2.1.3
                      </div>
                        <Button size="sm" className="h-7 bg-blue-600 hover:bg-blue-700">
                        <Download className="h-3 w-3 mr-1" />
                        Schedule Update
                      </Button>
                    </div>
                    
                      <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-white">Radio Firmware</span>
                          <Badge className="bg-gray-700 text-gray-300 border border-gray-600">v1.8.2</Badge>
                      </div>
                        <div className="text-xs text-gray-400">
                        Last updated: 1 week ago • Latest: v1.8.2 ✓
                      </div>
                    </div>
                    
                    <Separator />
                    
                      <div className="text-xs text-gray-400">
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
                    <div className="space-y-3">
                      <div className="p-3 bg-emerald-900/30 border border-emerald-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Signal className="h-4 w-4 text-emerald-400" />
                            <span className="font-medium text-white">Primary Radio (900MHz)</span>
                        </div>
                          <Badge className="bg-emerald-800 text-emerald-300 border border-emerald-600">ACTIVE</Badge>
                      </div>
                        <div className="grid grid-cols-3 gap-4 text-xs text-gray-300">
                          <div>RSSI: <span className="font-medium text-white">-69 dBm</span></div>
                          <div>SNR: <span className="font-medium text-white">12.3 dB</span></div>
                          <div>Range: <span className="font-medium text-white">2.8 km</span></div>
                      </div>
                    </div>
                    
                      <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <WifiOff className="h-4 w-4 text-gray-400" />
                            <span className="font-medium text-white">Backup 4G (LTE)</span>
                        </div>
                          <Badge className="bg-gray-700 text-gray-300 border border-gray-600">STANDBY</Badge>
                      </div>
                        <div className="text-xs text-gray-400">
                        Auto-failover enabled • Latency: ~150ms
                      </div>
                    </div>
                    
                      <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Satellite className="h-4 w-4 text-gray-400" />
                            <span className="font-medium text-white">Satellite Link</span>
                        </div>
                          <Badge className="bg-gray-700 text-gray-300 border border-gray-600">BACKUP</Badge>
                      </div>
                        <div className="text-xs text-gray-400">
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
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-center">
                        <div className="text-base font-bold text-white">45ms</div>
                        <div className="text-xs text-gray-400">Latency</div>
                      </div>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-center">
                        <div className="text-base font-bold text-white">2.3MB/s</div>
                        <div className="text-xs text-gray-400">Throughput</div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">Packet Loss</span>
                        <span className="font-medium text-emerald-400">0.02%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-1">
                        <span className="text-gray-300">Data Usage</span>
                        <span className="font-medium text-white">847MB / 2GB</span>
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
                                      <div className="space-y-3">
                    {batteryPacks.map((pack, i) => (
                        <div key={i} className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                            <div className="font-medium text-white">{pack.id} Battery</div>
                            <Badge className="bg-emerald-800 text-emerald-300 border border-emerald-600">
                            {pack.health}% Health
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                              <span className="text-gray-400">Voltage:</span>
                              <span className="font-medium ml-1 text-white">{pack.voltage}V</span>
                          </div>
                          <div>
                              <span className="text-gray-400">Current:</span>
                              <span className="font-medium ml-1 text-white">{pack.current}A</span>
                          </div>
                          <div>
                              <span className="text-gray-400">Temperature:</span>
                              <span className="font-medium ml-1 text-white">{pack.temp}°C</span>
                          </div>
                          <div>
                              <span className="text-gray-400">Cycles:</span>
                              <span className="font-medium ml-1 text-white">{pack.cycles}</span>
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-400">State of Charge</span>
                              <span className="text-white">{pack.id === 'MAIN' ? '89%' : pack.id === 'AUX' ? '94%' : '100%'}</span>
                          </div>
                          <Progress 
                            value={pack.id === 'MAIN' ? 89 : pack.id === 'AUX' ? 94 : 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    ))}
                    
                      <div className="p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
                      <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-blue-400" />
                          <span className="text-sm font-medium text-blue-300">
                          Power Optimization Active
                        </span>
                      </div>
                        <div className="text-xs text-blue-400 mt-1">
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
                            <Tooltip formatter={(value: any) => [`${value}A`, "Current Draw"]} />
                            <Bar dataKey="current" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-center">
                        <div className="text-base font-bold text-white">312W</div>
                        <div className="text-xs text-gray-400">Total Power</div>
                      </div>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 text-center">
                        <div className="text-base font-bold text-white">14.2A</div>
                        <div className="text-xs text-gray-400">Total Current</div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-gray-400">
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
                              ? 'border-blue-500 bg-blue-900/30' 
                              : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        }`}
                        onClick={() => setSelectedDrone(drone.id)}
                      >
                        <div className="flex items-center justify-between mb-3">
                            <div className="font-medium text-white">{drone.id}</div>
                          <StatusBadge status={drone.status} />
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                              <span className="text-gray-400">Mission:</span>
                              <span className="font-medium text-white">{drone.mission.replace(/_/g, ' ')}</span>
                          </div>
                          
                          <div className="flex justify-between">
                              <span className="text-gray-400">Battery:</span>
                            <div className="flex items-center gap-2">
                              <Progress value={drone.battery} className="w-12 h-1.5" />
                                <span className="font-medium text-white">{drone.battery}%</span>
                            </div>
                          </div>
                          
                          <div className="flex justify-between">
                              <span className="text-gray-400">Signal:</span>
                              <span className="font-medium text-white">{drone.signal} dBm</span>
                          </div>
                          
                          {drone.status === 'IN_FLIGHT' && (
                            <div className="flex justify-between">
                                <span className="text-gray-400">Altitude:</span>
                                <span className="font-medium text-white">{drone.alt}m</span>
                            </div>
                          )}
                          
                          <div className="flex justify-between">
                              <span className="text-gray-400">ETA:</span>
                              <span className="font-medium text-white">{drone.eta}</span>
                          </div>
                        </div>
                        
                          <div className="mt-3 pt-3 border-t border-gray-700">
                            <div className="text-xs text-gray-500">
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
                                              <h4 className="font-medium mb-3 text-white">Recent Commands</h4>
                      <div className="space-y-2 text-sm">
                          <div className="flex justify-between items-center p-2 bg-gray-800 border border-gray-700 rounded">
                            <span className="text-white">TAKEOFF</span>
                            <span className="text-xs text-gray-400">14:19:45</span>
                        </div>
                          <div className="flex justify-between items-center p-2 bg-gray-800 border border-gray-700 rounded">
                            <span className="text-white">SET_WAYPOINT_2</span>
                            <span className="text-xs text-gray-400">14:20:12</span>
                        </div>
                          <div className="flex justify-between items-center p-2 bg-gray-800 border border-gray-700 rounded">
                            <span className="text-white">ALTITUDE_ADJUST</span>
                            <span className="text-xs text-gray-400">14:21:33</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3 text-white">System Alerts</h4>
                      <div className="space-y-2">
                        <div className="p-2 bg-amber-900/30 border border-amber-700 rounded text-sm">
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3 text-amber-400" />
                            <span className="font-medium text-amber-300">Temperature Warning</span>
                          </div>
                          <div className="text-xs text-amber-400 mt-1">
                            Gimbal: 58.7°C (Limit: 60°C)
                          </div>
                        </div>
                        
                        <div className="p-2 bg-blue-900/30 border border-blue-700 rounded text-sm">
                          <div className="flex items-center gap-1">
                            <Upload className="h-3 w-3 text-blue-400" />
                            <span className="font-medium text-blue-300">Firmware Update Available</span>
                          </div>
                          <div className="text-xs text-blue-400 mt-1">
                            ESC firmware v2.1.3 ready
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-3 text-white">Quick Actions</h4>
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
      <footer className="border-t border-gray-800 bg-gray-900 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm">
            <div className="text-gray-400">
              <span className="font-medium text-white">DroneOps Control Platform</span> • Mission-Critical UAV Management System
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-emerald-400 font-medium">ALL SYSTEMS NOMINAL</span>
              </div>
              <div className="text-gray-400">
                Last sync: <span className="text-white font-medium">{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}