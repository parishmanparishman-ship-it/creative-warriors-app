import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Users, Clock, Route } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();
  const [consentGiven, setConsentGiven] = useState(false);

  const handleGetStarted = () => {
    if (consentGiven) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen gradient-subtle">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="natpac-header rounded-lg p-6 mb-6">
            <h1 className="text-3xl font-bold mb-2">NATPAC Travel Tracker</h1>
            <p className="text-lg opacity-90">
              Transportation Planning & Research Centre
            </p>
            <p className="text-sm opacity-75 mt-1">Government of Kerala</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="natpac-card text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Track Routes</p>
            </div>
            <div className="natpac-card text-center">
              <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
              <p className="text-sm font-medium">Trip Timing</p>
            </div>
            <div className="natpac-card text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <p className="text-sm font-medium">Companions</p>
            </div>
            <div className="natpac-card text-center">
              <Route className="h-8 w-8 text-success mx-auto mb-2" />
              <p className="text-sm font-medium">Trip Chains</p>
            </div>
          </div>
        </div>

        {/* About the App */}
        <Card className="natpac-card animate-slide-up mb-6">
          <CardHeader>
            <CardTitle className="text-primary">About This App</CardTitle>
            <CardDescription>
              Help improve transportation planning in Kerala
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              This app collects anonymous travel data to help NATPAC scientists 
              understand transportation patterns and improve infrastructure planning 
              across Kerala. Your participation helps create better transport systems 
              for everyone.
            </p>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">What we collect:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                  Trip origins and destinations
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                  Transportation modes used
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                  Travel times and duration
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                  Number of accompanying travelers
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Consent */}
        <Card className="natpac-card animate-slide-up mb-8">
          <CardHeader>
            <CardTitle className="text-primary">Privacy & Data Protection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="text-success font-bold">✓</span>
                All data is anonymized and aggregated for research purposes
              </p>
              <p className="flex items-start gap-2">
                <span className="text-success font-bold">✓</span>
                No personal identifiable information is stored
              </p>
              <p className="flex items-start gap-2">
                <span className="text-success font-bold">✓</span>
                Data is used only for transportation planning research
              </p>
              <p className="flex items-start gap-2">
                <span className="text-success font-bold">✓</span>
                You can stop participating at any time
              </p>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex items-start space-x-3">
                <Checkbox 
                  id="consent" 
                  checked={consentGiven}
                  onCheckedChange={(checked) => setConsentGiven(checked as boolean)}
                />
                <label 
                  htmlFor="consent" 
                  className="text-sm leading-relaxed cursor-pointer"
                >
                  I understand and consent to the collection of my travel data 
                  for transportation planning research by NATPAC. I confirm that 
                  I am voluntarily participating in this study.
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Get Started */}
        <div className="text-center animate-slide-up">
          <Button 
            variant="government"
            size="lg"
            onClick={handleGetStarted}
            disabled={!consentGiven}
            className="w-full md:w-auto"
          >
            Start Tracking My Trips
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            By clicking above, you agree to participate in this research study
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;