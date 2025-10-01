import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { OrganTypes } from "@/components/OrganTypes";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <OrganTypes />

        {/* Call to Action Section */}
        <ScrollReveal>
          <section className="py-16 sm:py-20 md:py-24 bg-gradient-primary">
            <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 sm:mb-6">
                Ready to Save Lives?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-7">
                Join thousands of donors making a difference. Your decision
                today can bring hope to families tomorrow.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <a href="/auth">
                  <button className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-lg">
                    Get Started Now →
                  </button>
                </a>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
