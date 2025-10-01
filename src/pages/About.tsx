import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Shield, Clock, Users, Building2, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your data is protected with enterprise-grade security and HIPAA compliance."
  },
  {
    icon: Clock,
    title: "24/7 Availability", 
    description: "Access our platform anytime, anywhere with round-the-clock support."
  },
  {
    icon: Users,
    title: "Certified Network",
    description: "All hospitals are verified and certified members of our trusted network."
  },
  {
    icon: Building2,
    title: "Nationwide Coverage",
    description: "Connect with hospitals and donors across the entire country."
  }
];

const team = [
  {
    name: "Dr. Sarah Johnson",
    role: "Chief Medical Officer",
    bio: "20+ years in transplant medicine and organ donation coordination."
  },
  {
    name: "Michael Chen", 
    role: "Technology Director",
    bio: "Leading healthcare technology innovation for life-saving platforms."
  },
  {
    name: "Maria Rodriguez",
    role: "Patient Advocacy Lead", 
    bio: "Dedicated to ensuring the best outcomes for patients and families."
  },
  {
    name: "Dr. James Wilson",
    role: "Medical Ethics Advisor",
    bio: "Ensuring ethical practices and compliance in organ donation processes."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-background via-surface to-primary/5">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <Heart className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              About <span className="text-gradient">LifeLink</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-8">
              We're dedicated to connecting donors and hospitals nationwide to save lives through organ donation. 
              Our mission is to make the donation process seamless, secure, and impactful.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-8 mb-6">
                  To revolutionize organ donation by creating a seamless, transparent, and efficient 
                  platform that connects willing donors with those in critical need.
                </p>
                <p className="text-lg text-muted-foreground leading-8 mb-8">
                  Every day, people die waiting for organ transplants. We believe technology can 
                  bridge this gap, saving more lives and giving hope to countless families.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Award className="h-6 w-6 text-primary" />
                    <span className="font-semibold">10,000+ Lives Saved</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-6 w-6 text-primary" />
                    <span className="font-semibold">500+ Partner Hospitals</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-6 w-6 text-primary" />
                    <span className="font-semibold">50,000+ Registered Donors</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                    <p className="text-muted-foreground leading-7">
                      A world where no one dies waiting for an organ transplant. Where the gift of life 
                      can be shared seamlessly, transparently, and with dignity for all involved.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Why Choose LifeLink?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience the best organ donation platform with features designed for safety, 
                efficiency, and life-saving outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title} 
                  className="text-center hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="bg-gradient-primary p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-6">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Our Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet the dedicated professionals working around the clock to save lives 
                through innovative organ donation solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card 
                  key={member.name}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-5">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-primary">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our community of life-savers. Whether you're a potential donor or 
              representing a healthcare facility, we're here to help.
            </p>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <Link to="/donor-portal">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 group">
                  <Users className="w-5 h-5 mr-2" />
                  Become a Donor
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/hospital-portal">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary group">
                  <Building2 className="w-5 h-5 mr-2" />
                  Hospital Portal
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}