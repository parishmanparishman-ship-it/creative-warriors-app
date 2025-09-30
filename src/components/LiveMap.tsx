import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Navigation, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCAyNSA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMEMyMC4xIDAgMjYuMiA2LjEgMjYuMiAxMy43QzI2LjIgMjQuNSAxMi41IDQwLjcgMTIuNSA0MC43UzEuMiAyNC41IDEuMiAxMy43QzEuMiA2LjEgNy40IDAgMTIuNSAwWiIgZmlsbD0iIzMzNzNkYyIvPgo8Y2lyY2xlIGN4PSIxMi41IiBjeT0iMTMuNyIgcj0iNC4zIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K',
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCAyNSA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjUgMEMyMC4xIDAgMjYuMiA2LjEgMjYuMiAxMy43QzI2LjIgMjQuNSAxMi41IDQwLjcgMTIuNSA0MC43UzEuMiAyNC41IDEuMiAxMy43QzEuMiA2LjEgNy40IDAgMTIuNSAwWiIgZmlsbD0iIzMzNzNkYyIvPgo8Y2lyY2xlIGN4PSIxMi41IiBjeT0iMTMuNyIgcj0iNC4zIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K',
  shadowUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDEiIGhlaWdodD0iNDEiIHZpZXdCb3g9IjAgMCA0MSA0MSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGVsbGlwc2UgY3g9IjIwLjUiIGN5PSIzNy41IiByeD0iMjAuNSIgcnk9IjMuNSIgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMC4zIi8+Cjwvc3ZnPgo=',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface LiveMapProps {
  isRecording: boolean;
  onLocationUpdate?: (lat: number, lng: number) => void;
}

const LiveMap = ({ isRecording, onLocationUpdate }: LiveMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const watchIdRef = useRef<number | null>(null);
  
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [routePoints, setRoutePoints] = useState<[number, number][]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [speed, setSpeed] = useState<number | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Default to Kerala center coordinates
    const map = L.map(mapRef.current).setView([10.8505, 76.2711], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Handle geolocation tracking
  useEffect(() => {
    if (!isRecording || !mapInstanceRef.current) {
      // Stop tracking when not recording
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      return;
    }

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser");
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude, accuracy: posAccuracy } = position.coords;
      const newLocation = { lat: latitude, lng: longitude };
      
      setCurrentLocation(newLocation);
      setAccuracy(posAccuracy);
      setSpeed(position.coords.speed);
      
      if (onLocationUpdate) {
        onLocationUpdate(latitude, longitude);
      }

      const map = mapInstanceRef.current;
      if (!map) return;

      // Update or create user marker
      if (userMarkerRef.current) {
        userMarkerRef.current.setLatLng([latitude, longitude]);
      } else {
        const userIcon = L.divIcon({
          className: 'custom-user-marker',
          html: '<div class="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg animate-pulse"></div>',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
          .addTo(map)
          .bindPopup("Your current location");
      }

      // Add point to route
      setRoutePoints(prev => {
        const newPoints = [...prev, [latitude, longitude] as [number, number]];
        
        // Update route polyline
        if (routePolylineRef.current) {
          routePolylineRef.current.setLatLngs(newPoints);
        } else if (newPoints.length > 1) {
          routePolylineRef.current = L.polyline(newPoints, {
            color: 'hsl(212, 84%, 45%)', // Primary color
            weight: 4,
            opacity: 0.8,
            dashArray: '10, 5'
          }).addTo(map);
        }
        
        return newPoints;
      });

      // Center map on user location (only on first location)
      if (!currentLocation) {
        map.setView([latitude, longitude], 16);
      }
    };

    const handleError = (error: GeolocationPositionError) => {
      let errorMessage = "Location error: ";
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage += "Location access denied by user";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage += "Location information unavailable";
          break;
        case error.TIMEOUT:
          errorMessage += "Location request timeout";
          break;
        default:
          errorMessage += "Unknown location error";
          break;
      }
      toast.error(errorMessage);
    };

    // Start watching position
    watchIdRef.current = navigator.geolocation.watchPosition(
      handleSuccess,
      handleError,
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000
      }
    );

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, [isRecording, currentLocation, onLocationUpdate]);

  // Clear route when recording stops
  useEffect(() => {
    if (!isRecording) {
      setRoutePoints([]);
      if (routePolylineRef.current && mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(routePolylineRef.current);
        routePolylineRef.current = null;
      }
    }
  }, [isRecording]);

  const centerOnUser = () => {
    if (currentLocation && mapInstanceRef.current) {
      mapInstanceRef.current.setView([currentLocation.lat, currentLocation.lng], 16);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getSpeedDisplay = () => {
    if (speed === null || speed === undefined) return "-- km/h";
    const kmh = speed * 3.6; // Convert m/s to km/h
    return `${kmh.toFixed(1)} km/h`;
  };

  const getDistanceCovered = () => {
    if (routePoints.length < 2) return "0 m";
    
    let distance = 0;
    for (let i = 1; i < routePoints.length; i++) {
      const latlng1 = L.latLng(routePoints[i - 1]);
      const latlng2 = L.latLng(routePoints[i]);
      distance += latlng1.distanceTo(latlng2);
    }
    
    if (distance > 1000) {
      return `${(distance / 1000).toFixed(2)} km`;
    }
    return `${distance.toFixed(0)} m`;
  };

  return (
    <Card className={`natpac-card ${isFullscreen ? 'fixed inset-4 z-50' : ''} animate-slide-up`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-primary" />
              Live Route Tracking
            </CardTitle>
            {currentLocation && (
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs status-active">
                  GPS Active
                </Badge>
                {accuracy && (
                  <span className="text-xs text-muted-foreground">
                    ±{accuracy.toFixed(0)}m accuracy
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={centerOnUser}
              disabled={!currentLocation}
            >
              <MapPin className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div 
          ref={mapRef} 
          className={`rounded-lg border border-card-border ${
            isFullscreen ? 'h-[calc(100vh-200px)]' : 'h-64 md:h-80'
          }`}
          style={{ minHeight: isFullscreen ? '400px' : '256px' }}
        />
        
        {/* Trip Stats */}
        {isRecording && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-sm font-medium text-primary">{getDistanceCovered()}</div>
              <div className="text-xs text-muted-foreground">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-secondary">{getSpeedDisplay()}</div>
              <div className="text-xs text-muted-foreground">Current Speed</div>
            </div>
            <div className="text-center col-span-2 md:col-span-1">
              <div className="text-sm font-medium text-accent">{routePoints.length}</div>
              <div className="text-xs text-muted-foreground">GPS Points</div>
            </div>
          </div>
        )}

        {!isRecording && (
          <div className="text-center py-6 text-muted-foreground">
            <Navigation className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Start recording to see live tracking</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveMap;