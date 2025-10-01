import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MapPin, Phone, Mail, Calendar, Award, ArrowLeft, FileText } from "lucide-react";
import { toast } from "sonner";

export default function DonorProfileDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock donor data - in real app, fetch based on ID
  const donor = {
    id: id || "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234-567-8900",
    bloodType: "O+",
    location: "New York, NY",
    registrationDate: "2024-01-15",
    verified: true,
    registeredOrgans: ["Heart", "Liver", "Kidney", "Corneas"],
    donationHistory: [
      { type: "Blood", date: "2024-11-15", recipient: "City General Hospital" },
      { type: "Platelets", date: "2024-09-20", recipient: "St. Mary's Medical Center" },
    ],
    medicalInfo: {
      age: 35,
      weight: "75 kg",
      height: "180 cm",
      allergies: "None",
      chronicConditions: "None",
    },
    documents: [
      { name: "Medical Certificate", date: "2024-01-15", verified: true },
      { name: "ID Proof", date: "2024-01-15", verified: true },
    ],
  };

  const handleContact = () => {
    toast.success("Contact initiated", {
      description: "The donor will be notified of your interest",
    });
  };

  const handleRequest = () => {
    toast.success("Request sent", {
      description: "Your organ request has been submitted",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          {/* Profile Header */}
          <ScrollReveal>
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="bg-gradient-primary text-white text-2xl">
                      {donor.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-foreground">{donor.name}</h1>
                      {donor.verified && (
                        <Badge className="bg-success text-success-foreground">
                          Verified Donor
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{donor.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{donor.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span>{donor.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Registered: {new Date(donor.registrationDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 w-full md:w-auto">
                    <Button className="btn-gradient" onClick={handleContact}>
                      Contact Donor
                    </Button>
                    <Button variant="outline" onClick={handleRequest}>
                      Request Organ
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Registered Organs */}
              <ScrollReveal delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-primary" />
                      Registered Organs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {donor.registeredOrgans.map((organ) => (
                        <div
                          key={organ}
                          className="p-4 border rounded-lg text-center bg-primary/5"
                        >
                          <Heart className="h-6 w-6 text-primary mx-auto mb-2" />
                          <p className="font-medium text-sm">{organ}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>

              {/* Medical Information */}
              <ScrollReveal delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle>Medical Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Blood Type</span>
                        <span className="font-semibold text-primary">{donor.bloodType}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Age</span>
                        <span className="font-semibold">{donor.medicalInfo.age} years</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Weight</span>
                        <span className="font-semibold">{donor.medicalInfo.weight}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Height</span>
                        <span className="font-semibold">{donor.medicalInfo.height}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Allergies</span>
                        <span className="font-semibold">{donor.medicalInfo.allergies}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Chronic Conditions</span>
                        <span className="font-semibold">{donor.medicalInfo.chronicConditions}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>

              {/* Donation History */}
              <ScrollReveal delay={0.3}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-success" />
                      Donation History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {donor.donationHistory.map((donation, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Heart className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-medium">{donation.type} Donation</p>
                              <p className="text-sm text-muted-foreground">{donation.recipient}</p>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {new Date(donation.date).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <ScrollReveal delay={0.1}>
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <p className="text-3xl font-bold text-primary">
                          {donor.registeredOrgans.length}
                        </p>
                        <p className="text-sm text-muted-foreground">Registered Organs</p>
                      </div>
                      <div className="text-center p-4 bg-success/10 rounded-lg">
                        <p className="text-3xl font-bold text-success">
                          {donor.donationHistory.length}
                        </p>
                        <p className="text-sm text-muted-foreground">Donations Made</p>
                      </div>
                      <div className="text-center p-4 bg-info/10 rounded-lg">
                        <p className="text-3xl font-bold text-info">8+</p>
                        <p className="text-sm text-muted-foreground">Lives Impacted</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>

              {/* Documents */}
              <ScrollReveal delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {donor.documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(doc.date).toLocaleDateString()}
                            </p>
                          </div>
                          {doc.verified && (
                            <Badge variant="secondary" className="text-xs">
                              Verified
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
