import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Heart,
  User,
  FileText,
  Calendar,
  Award,
  Clock,
  MapPin,
  Phone,
  Mail,
  Droplet,
} from "lucide-react";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/ScrollReveal";

const availableOrgans = [
  "Heart",
  "Liver",
  "Kidney",
  "Lungs",
  "Pancreas",
  "Corneas",
  "Skin",
  "Bone",
];

export default function DonorPortal() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { user } = useAuth();

  // Profile state
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bloodType: user?.bloodType || "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  // Organ registration state
  const [registeredOrgans, setRegisteredOrgans] = useState<string[]>([]);
  const [selectedOrgans, setSelectedOrgans] = useState<string[]>([]);
  const [isOrganDialogOpen, setIsOrganDialogOpen] = useState(false);

  // Blood donation state
  const [bloodDonations, setBloodDonations] = useState<any[]>([]);
  const [bloodDonationForm, setBloodDonationForm] = useState({
    donorName: user?.name || "",
    bloodGroup: user?.bloodType || "",
    location: "",
    contactNumber: user?.phone || "",
    lastDonationDate: "",
  });

  const donorProfile = {
    name: user?.name || "John Doe",
    email: user?.email || "john@example.com",
    bloodType: user?.bloodType || "O+",
    registrationDate: "2024-01-15",
    avatar: "",
    isVerified: true,
    donationHistory: [
      {
        type: "Blood",
        date: "2024-11-15",
        status: "Completed",
        recipient: "City General Hospital",
      },
      {
        type: "Platelets",
        date: "2024-09-20",
        status: "Completed",
        recipient: "St. Mary's Medical Center",
      },
    ],
    nextEligibleDate: "2025-02-15",
  };

  // Load data from localStorage on mount
  useEffect(() => {
    const savedOrgans = localStorage.getItem(`organs_${user?.email}`);
    if (savedOrgans) {
      setRegisteredOrgans(JSON.parse(savedOrgans));
    }

    const savedProfile = localStorage.getItem(`profile_${user?.email}`);
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    const savedBloodDonations = localStorage.getItem(
      `bloodDonations_${user?.email}`
    );
    if (savedBloodDonations) {
      setBloodDonations(JSON.parse(savedBloodDonations));
    }
  }, [user?.email]);

  const handleProfileUpdate = () => {
    localStorage.setItem(`profile_${user?.email}`, JSON.stringify(profile));
    toast.success("Profile Updated", {
      description: "Your profile information has been saved successfully",
    });
  };

  const handleOrganUpdate = () => {
    localStorage.setItem(
      `organs_${user?.email}`,
      JSON.stringify(selectedOrgans)
    );
    setRegisteredOrgans(selectedOrgans);
    setIsOrganDialogOpen(false);
    toast.success("Organs Updated", {
      description: "Your organ registration has been updated successfully",
    });
  };

  const handleBloodDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDonation = {
      ...bloodDonationForm,
      id: Date.now(),
      date: new Date().toISOString(),
      status: "Registered",
    };
    const updatedDonations = [...bloodDonations, newDonation];
    setBloodDonations(updatedDonations);
    localStorage.setItem(
      `bloodDonations_${user?.email}`,
      JSON.stringify(updatedDonations)
    );

    setBloodDonationForm({
      donorName: user?.name || "",
      bloodGroup: user?.bloodType || "",
      location: "",
      contactNumber: user?.phone || "",
      lastDonationDate: "",
    });

    toast.success("Blood Donation Registered", {
      description:
        "Your blood donation request has been submitted successfully",
    });
  };

  const toggleOrganSelection = (organ: string) => {
    setSelectedOrgans((prev) =>
      prev.includes(organ) ? prev.filter((o) => o !== organ) : [...prev, organ]
    );
  };

  useEffect(() => {
    setSelectedOrgans(registeredOrgans);
  }, [isOrganDialogOpen, registeredOrgans]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={donorProfile.avatar} />
                  <AvatarFallback className="bg-gradient-primary text-white text-lg">
                    {donorProfile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    {donorProfile.name}
                    {donorProfile.isVerified && (
                      <Badge className="bg-success text-success-foreground">
                        Verified
                      </Badge>
                    )}
                  </h1>
                  <p className="text-muted-foreground">
                    Donor since{" "}
                    {new Date(
                      donorProfile.registrationDate
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsList className="h-auto grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              <TabsTrigger
                value="dashboard"
                className="flex flex-col sm:flex-row items-center justify-center p-2 sm:p-3 space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger
                value="profile"
                className="flex flex-col sm:flex-row items-center justify-center p-2 sm:p-3 space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm"
              >
                <FileText className="h-5 w-5" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="flex flex-col sm:flex-row items-center justify-center p-2 sm:p-3 space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm"
              >
                <Calendar className="h-5 w-5" />
                <span className="hidden sm:inline">History</span>
              </TabsTrigger>
              <TabsTrigger
                value="register"
                className="flex flex-col sm:flex-row items-center justify-center p-2 sm:p-3 space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm"
              >
                <Heart className="h-5 w-5" />
                <span className="hidden sm:inline">Register Organs</span>
              </TabsTrigger>
              <TabsTrigger
                value="blood"
                className="flex flex-col sm:flex-row items-center justify-center p-2 sm:p-3 space-y-1 sm:space-y-0 sm:space-x-2 text-xs sm:text-sm"
              >
                <Droplet className="h-5 w-5" />
                <span className="hidden sm:inline">Blood Donation</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-6">
              <ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Blood Type
                          </p>
                          <p className="text-2xl font-bold text-primary">
                            {donorProfile.bloodType}
                          </p>
                        </div>
                        <Heart className="h-8 w-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Registered Organs
                          </p>
                          <p className="text-2xl font-bold">
                            {registeredOrgans.length}
                          </p>
                        </div>
                        <Award className="h-8 w-8 text-success" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Donations Made
                          </p>
                          <p className="text-2xl font-bold">
                            {donorProfile.donationHistory.length}
                          </p>
                        </div>
                        <Calendar className="h-8 w-8 text-info" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            Lives Saved
                          </p>
                          <p className="text-2xl font-bold">8+</p>
                        </div>
                        <Heart className="h-8 w-8 text-destructive animate-pulse-gentle" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ScrollReveal delay={0.1}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>
                        Your latest donation activities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {donorProfile.donationHistory
                          .slice(0, 3)
                          .map((donation, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 border rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <Heart className="h-5 w-5 text-primary" />
                                <div>
                                  <p className="font-medium">
                                    {donation.type} Donation
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {donation.recipient}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge variant="secondary">
                                  {donation.status}
                                </Badge>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {new Date(donation.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Eligibility Status</CardTitle>
                      <CardDescription>
                        When you can donate next
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-5 w-5 text-warning" />
                          <span className="font-medium">
                            Next Blood Donation
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Eligible Date</span>
                            <span>
                              {new Date(
                                donorProfile.nextEligibleDate
                              ).toLocaleDateString()}
                            </span>
                          </div>
                          <Progress value={75} className="w-full" />
                          <p className="text-sm text-muted-foreground">
                            75% through waiting period
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              </div>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <ScrollReveal>
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>
                      Update your personal information
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) =>
                            setProfile({ ...profile, name: e.target.value })
                          }
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) =>
                            setProfile({ ...profile, email: e.target.value })
                          }
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) =>
                            setProfile({ ...profile, phone: e.target.value })
                          }
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="bloodType">Blood Type</Label>
                        <Select
                          value={profile.bloodType}
                          onValueChange={(value) =>
                            setProfile({ ...profile, bloodType: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select blood type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="A+">A+</SelectItem>
                            <SelectItem value="A-">A-</SelectItem>
                            <SelectItem value="B+">B+</SelectItem>
                            <SelectItem value="B-">B-</SelectItem>
                            <SelectItem value="AB+">AB+</SelectItem>
                            <SelectItem value="AB-">AB-</SelectItem>
                            <SelectItem value="O+">O+</SelectItem>
                            <SelectItem value="O-">O-</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          value={profile.address}
                          onChange={(e) =>
                            setProfile({ ...profile, address: e.target.value })
                          }
                          placeholder="Enter your address"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={profile.city}
                          onChange={(e) =>
                            setProfile({ ...profile, city: e.target.value })
                          }
                          placeholder="Enter your city"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input
                          id="state"
                          value={profile.state}
                          onChange={(e) =>
                            setProfile({ ...profile, state: e.target.value })
                          }
                          placeholder="Enter your state"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code</Label>
                        <Input
                          id="zipCode"
                          value={profile.zipCode}
                          onChange={(e) =>
                            setProfile({ ...profile, zipCode: e.target.value })
                          }
                          placeholder="Enter your ZIP code"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <Button
                        onClick={handleProfileUpdate}
                        className="btn-gradient"
                      >
                        Save Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <ScrollReveal>
                <Card>
                  <CardHeader>
                    <CardTitle>Donation History</CardTitle>
                    <CardDescription>
                      Your complete donation history
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {donorProfile.donationHistory.map((donation, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4"
                        >
                          <div className="flex items-center space-x-4">
                            <Heart className="h-6 w-6 text-primary flex-shrink-0" />
                            <div>
                              <h4 className="font-medium">
                                {donation.type} Donation
                              </h4>
                              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{donation.recipient}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={
                                donation.status === "Completed"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {donation.status}
                            </Badge>
                            <p className="text-sm text-muted-foreground mt-1">
                              {new Date(donation.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </TabsContent>

            <TabsContent value="register" className="space-y-6">
              <ScrollReveal>
                <Card>
                  <CardHeader>
                    <CardTitle>Organ Registration</CardTitle>
                    <CardDescription>
                      Register to donate organs and tissues after your passing
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="p-4 bg-info/10 border border-info/20 rounded-lg">
                        <h4 className="font-semibold text-info mb-2">
                          Currently Registered Organs
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {registeredOrgans.length > 0 ? (
                            registeredOrgans.map((organ) => (
                              <Badge key={organ} variant="secondary">
                                {organ}
                              </Badge>
                            ))
                          ) : (
                            <p className="text-sm text-muted-foreground">
                              No organs registered yet
                            </p>
                          )}
                        </div>
                      </div>

                      <Dialog
                        open={isOrganDialogOpen}
                        onOpenChange={setIsOrganDialogOpen}
                      >
                        <DialogTrigger asChild>
                          <Button className="btn-gradient">
                            Update Organ Registration
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Select Organs to Register</DialogTitle>
                            <DialogDescription>
                              Choose the organs and tissues you wish to donate
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              {availableOrgans.map((organ) => (
                                <div
                                  key={organ}
                                  className="flex items-center space-x-2"
                                >
                                  <Checkbox
                                    id={organ}
                                    checked={selectedOrgans.includes(organ)}
                                    onCheckedChange={() =>
                                      toggleOrganSelection(organ)
                                    }
                                  />
                                  <label
                                    htmlFor={organ}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                  >
                                    {organ}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button
                              onClick={handleOrganUpdate}
                              className="flex-1 btn-gradient"
                            >
                              Save Changes
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setIsOrganDialogOpen(false)}
                              className="flex-1"
                            >
                              Cancel
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </TabsContent>

            <TabsContent value="blood" className="space-y-6">
              <ScrollReveal>
                <Card>
                  <CardHeader>
                    <CardTitle>Blood Donation Registration</CardTitle>
                    <CardDescription>
                      Register for blood donation and track your contributions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      onSubmit={handleBloodDonationSubmit}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="donorName">Full Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="donorName"
                              value={bloodDonationForm.donorName}
                              onChange={(e) =>
                                setBloodDonationForm({
                                  ...bloodDonationForm,
                                  donorName: e.target.value,
                                })
                              }
                              placeholder="Enter your name"
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="bloodGroup">Blood Group</Label>
                          <Select
                            value={bloodDonationForm.bloodGroup}
                            onValueChange={(value) =>
                              setBloodDonationForm({
                                ...bloodDonationForm,
                                bloodGroup: value,
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select blood group" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="A+">A+</SelectItem>
                              <SelectItem value="A-">A-</SelectItem>
                              <SelectItem value="B+">B+</SelectItem>
                              <SelectItem value="B-">B-</SelectItem>
                              <SelectItem value="AB+">AB+</SelectItem>
                              <SelectItem value="AB-">AB-</SelectItem>
                              <SelectItem value="O+">O+</SelectItem>
                              <SelectItem value="O-">O-</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="location"
                              value={bloodDonationForm.location}
                              onChange={(e) =>
                                setBloodDonationForm({
                                  ...bloodDonationForm,
                                  location: e.target.value,
                                })
                              }
                              placeholder="Enter your location"
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contactNumber">Contact Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="contactNumber"
                              value={bloodDonationForm.contactNumber}
                              onChange={(e) =>
                                setBloodDonationForm({
                                  ...bloodDonationForm,
                                  contactNumber: e.target.value,
                                })
                              }
                              placeholder="Enter contact number"
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="lastDonationDate">
                            Last Donation Date (Optional)
                          </Label>
                          <Input
                            id="lastDonationDate"
                            type="date"
                            value={bloodDonationForm.lastDonationDate}
                            onChange={(e) =>
                              setBloodDonationForm({
                                ...bloodDonationForm,
                                lastDonationDate: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>

                      <Button type="submit" className="btn-gradient">
                        <Droplet className="mr-2 h-4 w-4" />
                        Register Blood Donation
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </ScrollReveal>

              {bloodDonations.length > 0 && (
                <ScrollReveal delay={0.1}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Your Blood Donations</CardTitle>
                      <CardDescription>
                        History of your blood donation registrations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {bloodDonations.map((donation) => (
                          <div
                            key={donation.id}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4"
                          >
                            <div className="flex items-center space-x-4">
                              <Droplet className="h-6 w-6 text-destructive flex-shrink-0" />
                              <div>
                                <h4 className="font-medium">
                                  {donation.donorName} - {donation.bloodGroup}
                                </h4>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                                  <div className="flex items-center space-x-1">
                                    <MapPin className="h-4 w-4" />
                                    <span>{donation.location}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Phone className="h-4 w-4" />
                                    <span>{donation.contactNumber}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="secondary">
                                {donation.status}
                              </Badge>
                              <p className="text-sm text-muted-foreground mt-1">
                                {new Date(donation.date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
