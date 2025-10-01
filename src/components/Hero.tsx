import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Building2 } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function Hero() {
  return (
    <section className="hero-section min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-7xl mx-auto text-center">
        <ScrollReveal direction="down">
          {/* Badge */}
          <div className=" mt-4 inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-primary/10 text-primary ring-1 ring-primary/20">
            🎗️ Join 50,000+ Life Savers
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          {/* Main Heading */}
          <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">
            Give{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-300% animate-pulse-gentle">
              Life
            </span>
            <br />
            Through Donation
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-muted-foreground max-w-3xl mx-auto px-4">
            Connect with a nationwide network of donors and hospitals. Every
            organ donation can save up to 8 lives. Be a hero today.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-6 px-4">
            <Link to="/donor-portal" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="btn-gradient group w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
              >
                <Users className="w-5 h-5 mr-2" />
                Become a Donor
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/hospital-portal" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="group w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
              >
                <Building2 className="w-5 h-5 mr-2" />
                Hospital Portal
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={800}>
          {/* Stats Preview */}
          <div className="mt-16 sm:mt-20">
            <p className="text-sm font-semibold text-primary mb-6">
              Our Impact
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:grid-cols-4 max-w-4xl mx-auto">
              <ScrollReveal delay={900} className="text-center p-4">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  10,000+
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Lives Saved
                </div>
              </ScrollReveal>
              <ScrollReveal delay={1000} className="text-center p-4">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  500+
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Partner Hospitals
                </div>
              </ScrollReveal>
              <ScrollReveal delay={1100} className="text-center p-4">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  50,000+
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Registered Donors
                </div>
              </ScrollReveal>
              <ScrollReveal delay={1200} className="text-center p-4">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  25,000+
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Organs Donated
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
