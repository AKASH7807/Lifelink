import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Heart, Search, Phone, MapPin, Clock, Building2, Users, Droplet, Mail } from "lucide-react";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HospitalPortal() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOrgan, setFilterOrgan] = useState("all");
  const [filterBloodType, setFilterBloodType] = useState("all");
  const [activeTab, setActiveTab] = useState("organs");
  const { user } = useAuth();

  const availableOrgans = [
    {
      id: 1,
      organ: "Heart",
      donor: "Anonymous",
      bloodType: "O+",
      location: "City General Hospital",
      distance: "2.5 km",
      urgency: "Critical",
      matchScore: "95%",
      contactNumber: "+1 (555) 123-4567",
      donorAge: 28,
      medicalHistory: "No significant medical history",
      availableDate: "2024-12-20"
    },
    {
      id: 2,
      organ: "Kidney",
      donor: "Anonymous",
      bloodType: "A+",
      location: "St. Mary's Medical Center",
      distance: "5.8 km",
      urgency: "High",
      matchScore: "88%",
      contactNumber: "+1 (555) 234-5678",
      donorAge: 35,
      medicalHistory: "Healthy donor",
      availableDate: "2024-12-22"
    },
    {
      id: 3,
      organ: "Liver",
      donor: "Anonymous",
      bloodType: "B+",
      location: "Regional Medical Center",
      distance: "8.2 km",
      urgency: "Medium",
      matchScore: "82%",
      contactNumber: "+1 (555) 345-6789",
      donorAge: 42,
      medicalHistory: "Regular health checkups",
      availableDate: "2024-12-25"
    },
    {
      id: 4,
      organ: "Cornea",
      donor: "Anonymous",
      bloodType: "AB+",
      location: "City Eye Institute",
      distance: "3.1 km",
      urgency: "Low",
      matchScore: "90%",
      contactNumber: "+1 (555) 456-7890",
      donorAge: 31,
      medicalHistory: "Perfect vision donor",
      availableDate: "2024-12-23"
    },
  ];

  const bloodDonors = [
    {
      id: 1,
      name: "John Smith",
      bloodType: "O+",
      location: "Downtown Area",
      phone: "+1 (555) 111-2222",
      lastDonation: "2024-09-15",
      status: "Available"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      bloodType: "A-",
      location: "Westside",
      phone: "+1 (555) 222-3333",
      lastDonation: "2024-10-20",
      status: "Available"
    },
    {
      id: 3,
      name: "Michael Chen",
      bloodType: "B+",
      location: "Eastside",
      phone: "+1 (555) 333-4444",
      lastDonation: "2024-11-05",
      status: "Available"
    },
    {
      id: 4,
      name: "Emily Davis",
      bloodType: "AB+",
      location: "North District",
      phone: "+1 (555) 444-5555",
      lastDonation: "2024-08-30",
      status: "Available"
    },
  ];

  const hospitalList = [
    {
      id: 1,
      name: "City General Hospital",
      address: "123 Medical Drive, Downtown",
      phone: "+1 (555) 100-1000",
      specialization: "Multi-specialty",
      registeredOrgans: 45,
      email: "contact@citygeneralhospital.com"
    },
    {
      id: 2,
      name: "St. Mary's Medical Center",
      address: "456 Health Avenue, Westside",
      phone: "+1 (555) 200-2000",
      specialization: "Cardiology & Nephrology",
      registeredOrgans: 38,
      email: "info@stmarysmedical.com"
    },
    {
      id: 3,
      name: "Regional Medical Center",
      address: "789 Care Street, Eastside",
      phone: "+1 (555) 300-3000",
      specialization: "Transplant Surgery",
      registeredOrgans: 52,
      email: "contact@regionalmedical.com"
    },
    {
      id: 4,
      name: "City Eye Institute",
      address: "321 Vision Road, North District",
      phone: "+1 (555) 400-4000",
      specialization: "Ophthalmology",
      registeredOrgans: 28,
      email: "info@cityeyeinstitute.com"
    },
  ];

  const filteredOrgans = availableOrgans.filter(organ => {
    const matchesSearch = organ.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         organ.organ.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrgan = filterOrgan === "all" || organ.organ === filterOrgan;
    const matchesBloodType = filterBloodType === "all" || organ.bloodType === filterBloodType;
    return matchesSearch && matchesOrgan && matchesBloodType;
  });

  const filteredBloodDonors = bloodDonors.filter(donor => {
    const matchesSearch = donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodType = filterBloodType === "all" || donor.bloodType === filterBloodType;
    return matchesSearch && matchesBloodType;
  });

  const filteredHospitals = hospitalList.filter(hospital => {
    return hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
           hospital.specialization.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleContact = (contactNumber: string, name: string) => {
    toast.success("Contact Information", {
      description: `Calling ${name} at ${contactNumber}`,
    });
  };

  const handleRequest = (organ: string) => {
    toast.success("Request Submitted", {
      description: `Your request for ${organ} has been submitted successfully`,
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case "critical":
        return "destructive";
      case "high":
        return "default";
      case "medium":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Hospital Portal
              </h1>
              <p className="text-muted-foreground">
                Welcome, {user?.name || "Hospital Admin"}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Available Organs</p>
                      <p className="text-3xl font-bold text-primary">{availableOrgans.length}</p>
                    </div>
                    <Heart className="h-10 w-10 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Blood Donors</p>
                      <p className="text-3xl font-bold text-destructive">{bloodDonors.length}</p>
                    </div>
                    <Droplet className="h-10 w-10 text-destructive" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Partner Hospitals</p>
                      <p className="text-3xl font-bold text-info">{hospitalList.length}</p>
                    </div>
                    <Building2 className="h-10 w-10 text-info" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </ScrollReveal>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="organs" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span className="hidden sm:inline">Available Organs</span>
                <span className="sm:hidden">Organs</span>
              </TabsTrigger>
              <TabsTrigger value="blood" className="flex items-center gap-2">
                <Droplet className="h-4 w-4" />
                <span className="hidden sm:inline">Blood Donors</span>
                <span className="sm:hidden">Blood</span>
              </TabsTrigger>
              <TabsTrigger value="hospitals" className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Hospital Network</span>
                <span className="sm:hidden">Network</span>
              </TabsTrigger>
            </TabsList>

            <ScrollReveal delay={0.2}>
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle>
                        {activeTab === "organs" && "Available Organs"}
                        {activeTab === "blood" && "Blood Donor List"}
                        {activeTab === "hospitals" && "Partner Hospitals"}
                      </CardTitle>
                      <CardDescription>
                        {activeTab === "organs" && "Search and filter available organ donations"}
                        {activeTab === "blood" && "Find blood donors by blood type and location"}
                        {activeTab === "hospitals" && "Connect with other hospitals for assistance"}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-4 mt-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={
                          activeTab === "organs" ? "Search by organ or location..." :
                          activeTab === "blood" ? "Search by name or location..." :
                          "Search hospitals..."
                        }
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    {activeTab === "organs" && (
                      <Select value={filterOrgan} onValueChange={setFilterOrgan}>
                        <SelectTrigger className="w-full md:w-[180px]">
                          <SelectValue placeholder="Filter by organ" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Organs</SelectItem>
                          <SelectItem value="Heart">Heart</SelectItem>
                          <SelectItem value="Kidney">Kidney</SelectItem>
                          <SelectItem value="Liver">Liver</SelectItem>
                          <SelectItem value="Cornea">Cornea</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    
                    {(activeTab === "organs" || activeTab === "blood") && (
                      <Select value={filterBloodType} onValueChange={setFilterBloodType}>
                        <SelectTrigger className="w-full md:w-[180px]">
                          <SelectValue placeholder="Blood type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Blood Types</SelectItem>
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
                    )}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <TabsContent value="organs" className="m-0">
                    <div className="space-y-4">
                      {filteredOrgans.map((organ) => (
                        <div key={organ.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                            <div className="flex-1 space-y-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg font-semibold">{organ.organ}</h3>
                                <Badge variant={getUrgencyColor(organ.urgency) as any}>
                                  {organ.urgency}
                                </Badge>
                                <Badge variant="outline">{organ.bloodType}</Badge>
                                <Badge variant="secondary">Match: {organ.matchScore}</Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-2">
                                  <MapPin className="h-4 w-4 flex-shrink-0" />
                                  <span>{organ.location}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-4 w-4 flex-shrink-0" />
                                  <span>{organ.distance} away</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleContact(organ.contactNumber, organ.location)}
                              >
                                <Phone className="h-4 w-4 mr-2" />
                                Contact
                              </Button>
                              
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" className="btn-gradient">
                                    Details
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-md">
                                  <DialogHeader>
                                    <DialogTitle>{organ.organ} Donation Details</DialogTitle>
                                    <DialogDescription>
                                      Complete information about this organ donation
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span className="font-medium">Organ Type:</span>
                                        <span>{organ.organ}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Blood Type:</span>
                                        <span>{organ.bloodType}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Donor Age:</span>
                                        <span>{organ.donorAge} years</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Match Score:</span>
                                        <span>{organ.matchScore}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Location:</span>
                                        <span>{organ.location}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Distance:</span>
                                        <span>{organ.distance}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="font-medium">Available Date:</span>
                                        <span>{new Date(organ.availableDate).toLocaleDateString()}</span>
                                      </div>
                                      <div className="pt-2">
                                        <span className="font-medium">Medical History:</span>
                                        <p className="text-sm text-muted-foreground mt-1">
                                          {organ.medicalHistory}
                                        </p>
                                      </div>
                                    </div>
                                    
                                    <div className="flex gap-2">
                                      <Button 
                                        className="flex-1"
                                        variant="outline"
                                        onClick={() => handleContact(organ.contactNumber, organ.location)}
                                      >
                                        <Phone className="h-4 w-4 mr-2" />
                                        Call Now
                                      </Button>
                                      <Button 
                                        className="flex-1 btn-gradient"
                                        onClick={() => handleRequest(organ.organ)}
                                      >
                                        Request This Organ
                                      </Button>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {filteredOrgans.length === 0 && (
                        <div className="text-center py-12">
                          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No organs found matching your criteria</p>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="blood" className="m-0">
                    <div className="space-y-4">
                      {filteredBloodDonors.map((donor) => (
                        <div key={donor.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                            <div className="flex-1 space-y-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg font-semibold">{donor.name}</h3>
                                <Badge variant="destructive">{donor.bloodType}</Badge>
                                <Badge variant="secondary">{donor.status}</Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-2">
                                  <MapPin className="h-4 w-4 flex-shrink-0" />
                                  <span>{donor.location}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Phone className="h-4 w-4 flex-shrink-0" />
                                  <span>{donor.phone}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-4 w-4 flex-shrink-0" />
                                  <span>Last donation: {new Date(donor.lastDonation).toLocaleDateString()}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleContact(donor.phone, donor.name)}
                              >
                                <Phone className="h-4 w-4 mr-2" />
                                Contact
                              </Button>
                              <Button 
                                size="sm" 
                                className="btn-gradient"
                                onClick={() => toast.success("Request Sent", {
                                  description: `Blood donation request sent to ${donor.name}`
                                })}
                              >
                                Request Donation
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {filteredBloodDonors.length === 0 && (
                        <div className="text-center py-12">
                          <Droplet className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No blood donors found matching your criteria</p>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="hospitals" className="m-0">
                    <div className="space-y-4">
                      {filteredHospitals.map((hospital) => (
                        <div key={hospital.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            <div className="flex-1 space-y-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <Building2 className="h-5 w-5 text-primary flex-shrink-0" />
                                <h3 className="text-lg font-semibold">{hospital.name}</h3>
                              </div>
                              
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-start space-x-2">
                                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                  <span>{hospital.address}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Phone className="h-4 w-4 flex-shrink-0" />
                                  <span>{hospital.phone}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Mail className="h-4 w-4 flex-shrink-0" />
                                  <span>{hospital.email}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Users className="h-4 w-4 flex-shrink-0" />
                                  <span>Specialization: {hospital.specialization}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Heart className="h-4 w-4 flex-shrink-0" />
                                  <span>Registered Organs: {hospital.registeredOrgans}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleContact(hospital.phone, hospital.name)}
                              >
                                <Phone className="h-4 w-4 mr-2" />
                                Call
                              </Button>
                              <Button 
                                size="sm" 
                                className="btn-gradient"
                                onClick={() => toast.success("Email Opened", {
                                  description: `Opening email client to contact ${hospital.name}`
                                })}
                              >
                                <Mail className="h-4 w-4 mr-2" />
                                Email
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {filteredHospitals.length === 0 && (
                        <div className="text-center py-12">
                          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No hospitals found matching your search</p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </CardContent>
              </Card>
            </ScrollReveal>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
