import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Search, Filter, MapPin, User, Phone, Mail } from "lucide-react";

interface Donor {
  id: string;
  name: string;
  bloodType: string;
  location: string;
  registeredOrgans: string[];
  verified: boolean;
  phone: string;
  email: string;
}

export default function DonorList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [bloodTypeFilter, setBloodTypeFilter] = useState("all");
  const [donors, setDonors] = useState<Donor[]>([]);

  useEffect(() => {
    // Load mock donors or from localStorage
    const mockDonors: Donor[] = [
      {
        id: "1",
        name: "John Doe",
        bloodType: "O+",
        location: "New York, NY",
        registeredOrgans: ["Heart", "Kidney", "Liver"],
        verified: true,
        phone: "+1 234-567-8900",
        email: "john@example.com",
      },
      {
        id: "2",
        name: "Jane Smith",
        bloodType: "A+",
        location: "Los Angeles, CA",
        registeredOrgans: ["Kidney", "Corneas"],
        verified: true,
        phone: "+1 234-567-8901",
        email: "jane@example.com",
      },
      {
        id: "3",
        name: "Mike Johnson",
        bloodType: "B+",
        location: "Chicago, IL",
        registeredOrgans: ["Liver", "Lungs"],
        verified: false,
        phone: "+1 234-567-8902",
        email: "mike@example.com",
      },
      {
        id: "4",
        name: "Sarah Williams",
        bloodType: "AB+",
        location: "Houston, TX",
        registeredOrgans: ["Heart", "Kidney", "Liver", "Lungs"],
        verified: true,
        phone: "+1 234-567-8903",
        email: "sarah@example.com",
      },
      {
        id: "5",
        name: "David Brown",
        bloodType: "O-",
        location: "Phoenix, AZ",
        registeredOrgans: ["Kidney", "Pancreas"],
        verified: true,
        phone: "+1 234-567-8904",
        email: "david@example.com",
      },
    ];

    setDonors(mockDonors);
  }, []);

  const filteredDonors = donors.filter((donor) => {
    const matchesSearch =
      donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodType =
      bloodTypeFilter === "all" || donor.bloodType === bloodTypeFilter;
    return matchesSearch && matchesBloodType;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Registered Donors
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Connect with verified organ donors in your area
              </p>
            </div>
          </ScrollReveal>

          {/* Search and Filter */}
          <ScrollReveal delay={0.1}>
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or location..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <Select value={bloodTypeFilter} onValueChange={setBloodTypeFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Blood Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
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
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredDonors.length} of {donors.length} donors
                  </p>
                  {bloodTypeFilter !== "all" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setBloodTypeFilter("all")}
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          {/* Donor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor, index) => (
              <ScrollReveal key={donor.id} delay={0.1 * (index % 6)}>
                <Card className="hover-scale cursor-pointer transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="bg-gradient-primary p-2 rounded-full">
                          <User className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{donor.name}</h3>
                          <p className="text-sm text-muted-foreground flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {donor.location}
                          </p>
                        </div>
                      </div>
                      {donor.verified && (
                        <Badge className="bg-success text-success-foreground">
                          Verified
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center space-x-2">
                        <Heart className="h-4 w-4 text-primary" />
                        <span className="text-sm">
                          Blood Type: <strong>{donor.bloodType}</strong>
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Registered Organs:</p>
                        <div className="flex flex-wrap gap-1">
                          {donor.registeredOrgans.map((organ) => (
                            <Badge key={organ} variant="secondary" className="text-xs">
                              {organ}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          <span>{donor.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          <span>{donor.email}</span>
                        </div>
                      </div>
                    </div>

                    <Link to={`/donor/${donor.id}`}>
                      <Button className="w-full btn-gradient" size="sm">
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          {filteredDonors.length === 0 && (
            <ScrollReveal>
              <div className="text-center py-12">
                <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                  No donors found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or filters.
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
