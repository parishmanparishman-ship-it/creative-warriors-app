import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, User, Shield, Bell, Download, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: "Research Participant",
    email: "participant@example.com",
    phone: "",
    age: "",
    occupation: "",
  });
  
  const [settings, setSettings] = useState({
    dataSharing: true,
    notifications: true,
    autoRecording: false,
    locationTracking: true,
  });

  const handleProfileUpdate = () => {
    toast.success("Profile updated successfully!");
  };

  const handleExportData = () => {
    toast.success("Data export initiated. You'll receive an email shortly.");
  };

  const handleDeleteAccount = () => {
    toast.error("Account deletion would be handled by NATPAC administrators.");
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
              <h1 className="text-xl font-bold">Profile & Settings</h1>
              <p className="text-sm opacity-75">Manage your account and preferences</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* User Profile */}
        <Card className="natpac-card mb-6 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              User Profile
            </CardTitle>
            <CardDescription>
              Your personal information (optional)
            </CardDescription>
          </CardHeader>
          <CardContent className="natpac-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Display Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="natpac-input"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  className="natpac-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age Group (Optional)</Label>
                <Input
                  id="age"
                  placeholder="e.g., 25-35"
                  value={profile.age}
                  onChange={(e) => setProfile(prev => ({ ...prev, age: e.target.value }))}
                  className="natpac-input"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="occupation">Occupation (Optional)</Label>
                <Input
                  id="occupation"
                  placeholder="e.g., Engineer, Student"
                  value={profile.occupation}
                  onChange={(e) => setProfile(prev => ({ ...prev, occupation: e.target.value }))}
                  className="natpac-input"
                />
              </div>
            </div>

            <Button 
              variant="government" 
              onClick={handleProfileUpdate}
              className="w-full md:w-auto"
            >
              <Save className="h-4 w-4 mr-2" />
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Privacy & Data Settings
            </CardTitle>
            <CardDescription>
              Control how your data is collected and used
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Data Sharing</Label>
                <p className="text-xs text-muted-foreground">
                  Allow NATPAC to use your anonymized travel data for research
                </p>
              </div>
              <Switch
                checked={settings.dataSharing}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, dataSharing: checked }))
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Location Tracking</Label>
                <p className="text-xs text-muted-foreground">
                  Enable automatic location detection for trip recording
                </p>
              </div>
              <Switch
                checked={settings.locationTracking}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, locationTracking: checked }))
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Auto Recording</Label>
                <p className="text-xs text-muted-foreground">
                  Automatically detect and start recording trips
                </p>
              </div>
              <Switch
                checked={settings.autoRecording}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, autoRecording: checked }))
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="natpac-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Push Notifications</Label>
                <p className="text-xs text-muted-foreground">
                  Receive reminders and updates about the study
                </p>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(checked) => 
                  setSettings(prev => ({ ...prev, notifications: checked }))
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="natpac-card animate-slide-up">
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
            <CardDescription>
              Export or delete your data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Button 
                variant="outline" 
                onClick={handleExportData}
                className="w-full justify-start"
              >
                <Download className="h-4 w-4 mr-2" />
                Export My Data
              </Button>
              
              <Button 
                variant="destructive" 
                onClick={handleDeleteAccount}
                className="w-full justify-start"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account & Data
              </Button>
            </div>

            <div className="bg-muted/50 p-3 rounded-lg">
              <p className="text-xs text-muted-foreground">
                <strong>Note:</strong> Data deletion requests will be processed by NATPAC 
                administrators within 7 business days. Exported data will be provided in 
                JSON format and sent to your registered email address.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card className="natpac-card mt-6 animate-slide-up">
          <CardContent className="p-4">
            <div className="text-center space-y-2">
              <h4 className="font-medium text-sm">NATPAC Travel Tracker</h4>
              <p className="text-xs text-muted-foreground">
                Version 1.0.0 | Government of Kerala<br />
                KSCSTE-National Transportation Planning and Research Centre
              </p>
              <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-3">
                <button className="hover:text-primary">Privacy Policy</button>
                <button className="hover:text-primary">Terms of Service</button>
                <button className="hover:text-primary">Support</button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;