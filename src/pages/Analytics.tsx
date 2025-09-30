import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BarChart3, TrendingUp, MapPin, Clock, Users, Route } from "lucide-react";

const Analytics = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  // Mock analytics data
  const analytics = {
    totalTrips: 24,
    totalDistance: 145.6,
    totalTime: "18h 30m",
    avgTripTime: "46m",
    carbonFootprint: 12.3,
    walkingDistance: 8.2,
    publicTransportUsage: 65
  };

  const modeBreakdown = [
    { mode: "Auto Rickshaw", trips: 8, percentage: 33, color: "bg-primary" },
    { mode: "Bus", trips: 6, percentage: 25, color: "bg-secondary" },
    { mode: "Walking", trips: 5, percentage: 21, color: "bg-success" },
    { mode: "Two Wheeler", trips: 3, percentage: 13, color: "bg-accent" },
    { mode: "Train", trips: 2, percentage: 8, color: "bg-muted" }
  ];

  const purposeBreakdown = [
    { purpose: "Work", trips: 10, percentage: 42 },
    { purpose: "Shopping", trips: 5, percentage: 21 },
    { purpose: "Recreation", trips: 4, percentage: 17 },
    { purpose: "Medical", trips: 3, percentage: 12 },
    { purpose: "Social", trips: 2, percentage: 8 }
  ];

  const weeklyTrends = [
    { day: "Mon", trips: 4, distance: 28.5 },
    { day: "Tue", trips: 3, distance: 15.2 },
    { day: "Wed", trips: 5, distance: 42.8 },
    { day: "Thu", trips: 2, distance: 12.1 },
    { day: "Fri", trips: 4, distance: 22.6 },
    { day: "Sat", trips: 3, distance: 18.3 },
    { day: "Sun", trips: 3, distance: 16.1 }
  ];

  const insights = [
    {
      title: "Peak Travel Time",
      value: "8:00 AM - 9:00 AM",
      description: "Most trips start during morning hours",
      icon: Clock,
      color: "text-primary"
    },
    {
      title: "Frequent Route",
      value: "Home ↔ Office", 
      description: "Your most traveled route this week",
      icon: Route,
      color: "text-secondary"
    },
    {
      title: "Environmental Impact",
      value: "12.3 kg CO₂",
      description: "Carbon footprint this week",
      icon: TrendingUp,
      color: "text-accent"
    },
    {
      title: "Social Trips",
      value: "45% with companions",
      description: "You often travel with others",
      icon: Users,
      color: "text-success"
    }
  ];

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
              <h1 className="text-xl font-bold">Travel Analytics</h1>
              <p className="text-sm opacity-75">Insights into your travel patterns</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 animate-fade-in">
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <BarChart3 className="h-6 w-6 text-primary mx-auto mb-2" />
              <div className="text-xl font-bold text-primary">{analytics.totalTrips}</div>
              <div className="text-xs text-muted-foreground">Total Trips</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <MapPin className="h-6 w-6 text-secondary mx-auto mb-2" />
              <div className="text-xl font-bold text-secondary">{analytics.totalDistance} km</div>
              <div className="text-xs text-muted-foreground">Distance</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <Clock className="h-6 w-6 text-accent mx-auto mb-2" />
              <div className="text-xl font-bold text-accent">{analytics.totalTime}</div>
              <div className="text-xs text-muted-foreground">Total Time</div>
            </CardContent>
          </Card>
          <Card className="natpac-card">
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 text-success mx-auto mb-2" />
              <div className="text-xl font-bold text-success">{analytics.avgTripTime}</div>
              <div className="text-xs text-muted-foreground">Avg Trip</div>
            </CardContent>
          </Card>
        </div>

        {/* Transport Mode Analysis */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Transport Mode Analysis</CardTitle>
            <CardDescription>Breakdown of your preferred transportation methods</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {modeBreakdown.map((mode, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{mode.mode}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{mode.trips} trips</span>
                      <Badge variant="secondary" className="text-xs">
                        {mode.percentage}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={mode.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Trends */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Weekly Travel Pattern</CardTitle>
            <CardDescription>Your travel activity throughout the week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {weeklyTrends.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs font-medium mb-2">{day.day}</div>
                  <div 
                    className="bg-primary rounded-lg mb-2 flex items-end justify-center text-white text-xs font-bold"
                    style={{ 
                      height: `${Math.max((day.trips / 5) * 80, 20)}px`,
                      minHeight: "20px" 
                    }}
                  >
                    {day.trips}
                  </div>
                  <div className="text-xs text-muted-foreground">{day.distance.toFixed(1)} km</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trip Purposes */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Trip Purposes</CardTitle>
            <CardDescription>Why you travel most often</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {purposeBreakdown.map((purpose, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium">{purpose.purpose}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{purpose.trips} trips</span>
                    <span className="text-xs font-medium">{purpose.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Insights */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Travel Insights</CardTitle>
            <CardDescription>Key patterns in your travel behavior</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <insight.icon className={`h-5 w-5 mt-0.5 ${insight.color}`} />
                  <div>
                    <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                    <p className="text-sm font-semibold mb-1">{insight.value}</p>
                    <p className="text-xs text-muted-foreground">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Environmental Impact */}
        <Card className="natpac-card animate-slide-up">
          <CardHeader>
            <CardTitle className="text-success">Environmental Impact</CardTitle>
            <CardDescription>Your contribution to sustainable transportation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-success/10">
                <div className="text-2xl font-bold text-success mb-1">{analytics.walkingDistance} km</div>
                <div className="text-xs text-success">Walking Distance</div>
                <div className="text-xs text-muted-foreground mt-1">Great for health!</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/10">
                <div className="text-2xl font-bold text-secondary mb-1">{analytics.publicTransportUsage}%</div>
                <div className="text-xs text-secondary">Public Transport</div>
                <div className="text-xs text-muted-foreground mt-1">Eco-friendly choice</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/10">
                <div className="text-2xl font-bold text-accent mb-1">{analytics.carbonFootprint} kg</div>
                <div className="text-xs text-accent">CO₂ Emissions</div>
                <div className="text-xs text-muted-foreground mt-1">This week</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mt-6 animate-slide-up">
          <Button 
            variant="outline" 
            onClick={() => navigate("/history")}
            className="p-4 h-auto flex-col gap-2"
          >
            <BarChart3 className="h-5 w-5" />
            <span>View Trip History</span>
          </Button>
          <Button 
            variant="government" 
            onClick={() => navigate("/dashboard")}
            className="p-4 h-auto flex-col gap-2"
          >
            <MapPin className="h-5 w-5" />
            <span>Record New Trip</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;