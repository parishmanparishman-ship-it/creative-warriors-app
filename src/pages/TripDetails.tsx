import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Users, Clock, Route, Save } from "lucide-react";
import { toast } from "sonner";

const TripDetails = () => {
  const navigate = useNavigate();
  const [tripData, setTripData] = useState({
    origin: "",
    destination: "",
    startTime: "",
    endTime: "",
    mode: "",
    companions: "0",
    purpose: "",
    notes: ""
  });

  const transportModes = [
    "Walking",
    "Bicycle", 
    "Two Wheeler",
    "Car",
    "Auto Rickshaw",
    "Bus",
    "Train",
    "Taxi/Cab",
    "Metro",
    "Boat/Ferry",
    "Other"
  ];

  const tripPurposes = [
    "Work/Office",
    "Education/School",
    "Shopping",
    "Medical",
    "Recreation",
    "Social Visit",
    "Religious",
    "Business",
    "Other"
  ];

  const handleInputChange = (field: string, value: string) => {
    setTripData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!tripData.origin || !tripData.destination || !tripData.mode) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate saving data
    toast.success("Trip data saved successfully!");
    
    // Navigate back to dashboard
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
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
              <h1 className="text-xl font-bold">Trip Details</h1>
              <p className="text-sm opacity-75">Enter your travel information</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Trip Information Form */}
        <Card className="natpac-card animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5 text-primary" />
              Trip Information
            </CardTitle>
          </CardHeader>
          <CardContent className="natpac-form">
            {/* Origin and Destination */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="origin" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Origin *
                </Label>
                <Input
                  id="origin"
                  placeholder="Starting location"
                  value={tripData.origin}
                  onChange={(e) => handleInputChange("origin", e.target.value)}
                  className="natpac-input"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="destination" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-secondary" />
                  Destination *
                </Label>
                <Input
                  id="destination"
                  placeholder="Ending location"
                  value={tripData.destination}
                  onChange={(e) => handleInputChange("destination", e.target.value)}
                  className="natpac-input"
                />
              </div>
            </div>

            {/* Time Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime" className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  Start Time
                </Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={tripData.startTime}
                  onChange={(e) => handleInputChange("startTime", e.target.value)}
                  className="natpac-input"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="endTime" className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  End Time
                </Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={tripData.endTime}
                  onChange={(e) => handleInputChange("endTime", e.target.value)}
                  className="natpac-input"
                />
              </div>
            </div>

            {/* Transport Mode */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Route className="h-4 w-4 text-success" />
                Mode of Transport *
              </Label>
              <Select onValueChange={(value) => handleInputChange("mode", value)}>
                <SelectTrigger className="natpac-input">
                  <SelectValue placeholder="Select transport mode" />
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

            {/* Companions */}
            <div className="space-y-2">
              <Label htmlFor="companions" className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Number of Companions
              </Label>
              <Select onValueChange={(value) => handleInputChange("companions", value)}>
                <SelectTrigger className="natpac-input">
                  <SelectValue placeholder="Select number of companions" />
                </SelectTrigger>
                <SelectContent>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num === 0 ? "No companions" : `${num} companion${num > 1 ? 's' : ''}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Trip Purpose */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Trip Purpose
              </Label>
              <Select onValueChange={(value) => handleInputChange("purpose", value)}>
                <SelectTrigger className="natpac-input">
                  <SelectValue placeholder="Select trip purpose" />
                </SelectTrigger>
                <SelectContent>
                  {tripPurposes.map((purpose) => (
                    <SelectItem key={purpose} value={purpose.toLowerCase()}>
                      {purpose}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">
                Additional Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Any additional information about this trip..."
                value={tripData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                className="natpac-input min-h-20"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => navigate("/dashboard")}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                variant="government"
                onClick={handleSubmit}
                className="flex-1"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Trip Data
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="natpac-card mt-6 animate-slide-up">
          <CardContent className="p-4">
            <h4 className="font-medium text-sm mb-2">💡 Tips for accurate data</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Be as specific as possible with location names</li>
              <li>• Include intermediate stops if they were significant</li>
              <li>• Record the primary mode of transport used</li>
              <li>• Count all people traveling together, including yourself</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TripDetails;