import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, History as HistoryIcon, Search, Filter, MapPin, Clock, Users, Calendar } from "lucide-react";

const History = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("all");

  // Mock trip history data
  const trips = [
    {
      id: 1,
      date: "2024-01-15",
      origin: "Thiruvananthapuram Central",
      destination: "Kochi Ernakulam Junction",
      mode: "Train",
      duration: "4h 30m",
      companions: 2,
      purpose: "Business",
      status: "completed",
      distance: "185 km"
    },
    {
      id: 2,
      date: "2024-01-15",
      origin: "Home",
      destination: "NATPAC Office",
      mode: "Auto Rickshaw",
      duration: "25m",
      companions: 0,
      purpose: "Work",
      status: "completed",
      distance: "8 km"
    },
    {
      id: 3,
      date: "2024-01-14",
      origin: "Lulu Mall",
      destination: "Home",
      mode: "Bus",
      duration: "35m",
      companions: 3,
      purpose: "Shopping",
      status: "completed",
      distance: "12 km"
    },
    {
      id: 4,
      date: "2024-01-14",
      origin: "Home",
      destination: "Lulu Mall",
      mode: "Auto Rickshaw",
      duration: "20m",
      companions: 3,
      purpose: "Shopping",
      status: "completed",
      distance: "12 km"
    },
    {
      id: 5,
      date: "2024-01-13",
      origin: "Medical College",
      destination: "Home",
      mode: "Walking",
      duration: "15m",
      companions: 0,
      purpose: "Medical",
      status: "completed",
      distance: "1.2 km"
    },
    {
      id: 6,
      date: "2024-01-12",
      origin: "Home",
      destination: "Kovalam Beach",
      mode: "Two Wheeler",
      duration: "45m",
      companions: 1,
      purpose: "Recreation",
      status: "completed",
      distance: "16 km"
    }
  ];

  const transportModes = ["All", "Walking", "Two Wheeler", "Auto Rickshaw", "Bus", "Train", "Car"];

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMode = filterMode === "all" || trip.mode.toLowerCase() === filterMode.toLowerCase();
    return matchesSearch && matchesMode;
  });

  const getModeColor = (mode: string) => {
    const colors: Record<string, string> = {
      "Walking": "bg-success/10 text-success border-success/20",
      "Two Wheeler": "bg-accent/10 text-accent border-accent/20", 
      "Auto Rickshaw": "bg-warning/10 text-warning border-warning/20",
      "Bus": "bg-primary/10 text-primary border-primary/20",
      "Train": "bg-secondary/10 text-secondary border-secondary/20",
      "Car": "bg-muted text-muted-foreground border-muted"
    };
    return colors[mode] || "bg-muted text-muted-foreground";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric'
    });
  };

  const stats = {
    totalTrips: trips.length,
    totalDistance: trips.reduce((sum, trip) => sum + parseFloat(trip.distance), 0),
    avgDuration: "35m",
    mostUsedMode: "Auto Rickshaw"
  };

  return (
    <div className="min-h-screen gradient-subtle">
      {/* Header */}
      <div className="natpac-header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/dashboard")}
              className="text-primary-foreground hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Trip History</h1>
              <p className="text-sm opacity-75">View all your recorded trips</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 animate-fade-in">
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stats.totalTrips}</div>
              <div className="text-xs text-muted-foreground">Total Trips</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-secondary">{stats.totalDistance.toFixed(0)} km</div>
              <div className="text-xs text-muted-foreground">Distance</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">{stats.avgDuration}</div>
              <div className="text-xs text-muted-foreground">Avg Duration</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <div className="text-lg font-bold text-success">{stats.mostUsedMode}</div>
              <div className="text-xs text-muted-foreground">Most Used</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HistoryIcon className="h-5 w-5 text-primary" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by origin or destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="natpac-input pl-10"
                />
              </div>
              <Select onValueChange={setFilterMode} defaultValue="all">
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {transportModes.map((mode) => (
                    <SelectItem key={mode} value={mode.toLowerCase()}>
                      {mode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Trip List */}
        <Card className="natpac-card animate-slide-up">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Recent Trips</CardTitle>
                <CardDescription>
                  {filteredTrips.length} trip{filteredTrips.length !== 1 ? 's' : ''} found
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredTrips.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No trips found matching your criteria.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchTerm("");
                      setFilterMode("all");
                    }}
                    className="mt-2"
                  >
                    Clear Filters
                  </Button>
                </div>
              ) : (
                filteredTrips.map((trip) => (
                  <div 
                    key={trip.id}
                    className="border border-card-border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => navigate(`/trip/${trip.id}`)}
                  >
                    {/* Trip Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground font-medium">
                            {formatDate(trip.date)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{trip.origin}</span>
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">→</span>
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="font-medium text-sm">{trip.destination}</span>
                        </div>
                      </div>
                      <Badge 
                        className={`text-xs ${getModeColor(trip.mode)}`}
                        variant="outline"
                      >
                        {trip.mode}
                      </Badge>
                    </div>

                    {/* Trip Details */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{trip.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{trip.companions} companion{trip.companions !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{trip.distance}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="capitalize">{trip.purpose}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-6 animate-slide-up">
          <Button 
            variant="outline" 
            onClick={() => navigate("/analytics")}
            className="p-4 h-auto flex-col gap-2"
          >
            <HistoryIcon className="h-5 w-5" />
            <span>View Analytics</span>
          </Button>
          <Button 
            variant="government" 
            onClick={() => navigate("/trip-details")}
            className="p-4 h-auto flex-col gap-2"
          >
            <MapPin className="h-5 w-5" />
            <span>Add New Trip</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default History;