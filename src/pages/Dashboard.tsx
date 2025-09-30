import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import LiveMap from "@/components/LiveMap";
import { 
  Play, 
  Square, 
  Plus, 
  MapPin, 
  Clock, 
  Users, 
  BarChart3,
  Settings,
  History,
  Navigation
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [routeData, setRouteData] = useState<{lat: number, lng: number, timestamp: number}[]>([]);
  const [todayTrips] = useState(3);
  const [weekTrips] = useState(12);

  // Simulate recording timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    setRouteData([]);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // Navigate to trip details form with route data
    navigate("/trip-details", { 
      state: { 
        routeData, 
        duration: recordingDuration,
        startLocation: routeData.length > 0 ? routeData[0] : null,
        endLocation: routeData.length > 0 ? routeData[routeData.length - 1] : null
      } 
    });
  };

  const handleLocationUpdate = (lat: number, lng: number) => {
    const newPoint = { lat, lng, timestamp: Date.now() };
    setCurrentLocation({ lat, lng });
    setRouteData(prev => [...prev, newPoint]);
  };

  const recentTrips = [
    {
      id: 1,
      origin: "Thiruvananthapuram",
      destination: "Kochi",
      mode: "Bus",
      duration: "3h 45m",
      companions: 0,
      status: "completed"
    },
    {
      id: 2,
      origin: "Home",
      destination: "Office",
      mode: "Auto Rickshaw",
      duration: "25m",
      companions: 1,
      status: "completed"
    },
    {
      id: 3,
      origin: "Mall",
      destination: "Home",
      mode: "Walking",
      duration: "15m",
      companions: 2,
      status: "completed"
    }
  ];

  return (
    <div className="min-h-screen gradient-subtle">
      {/* Header */}
      <div className="natpac-header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold">Travel Tracker</h1>
              <p className="text-sm opacity-75">NATPAC Data Collection</p>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate("/profile")}
              className="text-primary-foreground hover:bg-white/20"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 animate-fade-in">
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{todayTrips}</div>
              <div className="text-xs text-muted-foreground">Today's Trips</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-secondary">{weekTrips}</div>
              <div className="text-xs text-muted-foreground">This Week</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">2.5h</div>
              <div className="text-xs text-muted-foreground">Avg Duration</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-success">85%</div>
              <div className="text-xs text-muted-foreground">Data Quality</div>
            </CardContent>
          </Card>
        </div>

        {/* Recording Section */}
        <Card className={`natpac-card mb-6 animate-slide-up ${isRecording ? 'trip-active' : ''}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Trip Recording
              {currentLocation && (
                <Badge variant="secondary" className="status-active ml-2">
                  <Navigation className="h-3 w-3 mr-1" />
                  GPS Locked
                </Badge>
              )}
            </CardTitle>
            <CardDescription>
              {isRecording ? 'Recording your current trip with GPS tracking...' : 'Start recording a new trip with live location'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isRecording ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-success/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 bg-success rounded-full animate-pulse"></div>
                    <span className="font-medium">Recording Active</span>
                    {routeData.length > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {routeData.length} GPS points
                      </Badge>
                    )}
                  </div>
                  <div className="text-lg font-mono">{formatDuration(recordingDuration)}</div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Trip Progress</span>
                    <span>{Math.min(recordingDuration / 10, 100).toFixed(0)}%</span>
                  </div>
                  <Progress value={Math.min(recordingDuration / 10, 100)} />
                </div>
                
                {currentLocation && (
                  <div className="text-xs text-muted-foreground p-2 bg-muted/50 rounded">
                    Current: {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                  </div>
                )}
                
                <Button 
                  variant="destructive" 
                  onClick={handleStopRecording}
                  className="w-full"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Stop & Save Trip
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Tap the button below to start tracking your trip. The app will record 
                  your route, timing, and other travel details using GPS.
                </p>
                
                <div className="flex gap-3">
                  <Button 
                    variant="government"
                    onClick={handleStartRecording}
                    className="flex-1"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Trip Recording
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => navigate("/trip-details")}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Manual Entry
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Live Map - Only show when recording */}
        {isRecording && (
          <LiveMap 
            isRecording={isRecording} 
            onLocationUpdate={handleLocationUpdate}
          />
        )}

        {/* Recent Trips */}
        <Card className="natpac-card animate-slide-up">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Recent Trips
                </CardTitle>
                <CardDescription>Your latest travel data</CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate("/history")}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTrips.map((trip) => (
                <div 
                  key={trip.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer transition-colors"
                  onClick={() => navigate(`/trip/${trip.id}`)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{trip.origin}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="font-medium text-sm">{trip.destination}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {trip.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {trip.companions} companions
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="text-xs">
                      {trip.mode}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-6 animate-slide-up">
          <Button 
            variant="outline" 
            onClick={() => navigate("/analytics")}
            className="p-6 h-auto flex-col gap-2"
          >
            <BarChart3 className="h-6 w-6" />
            <span>View Analytics</span>
          </Button>
          <Button 
            variant="outline" 
            onClick={() => navigate("/profile")}
            className="p-6 h-auto flex-col gap-2"
          >
            <Settings className="h-6 w-6" />
            <span>Settings</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;