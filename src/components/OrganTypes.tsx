import { Heart, Brain, Eye, Droplet, Wind, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollReveal } from "./ScrollReveal"

const organTypes = [
  {
    name: "Heart",
    icon: Heart,
    description: "Vital organ responsible for pumping blood throughout the body",
    urgency: "Critical",
    urgencyColor: "text-destructive",
    compatible: "A+, A-, B+, AB+, AB-, O+, O-",
  },
  {
    name: "Liver", 
    icon: Zap,
    description: "Largest internal organ, essential for detoxification",
    urgency: "High",
    urgencyColor: "text-warning",
    compatible: "A+, B+, AB+, O+",
  },
  {
    name: "Kidney",
    icon: Droplet,
    description: "Filters blood and produces urine",
    urgency: "High", 
    urgencyColor: "text-warning",
    compatible: "A+, A-, B+, B-, O+, O-",
  },
  {
    name: "Eyes",
    icon: Eye,
    description: "Corneal transplants can restore vision",
    urgency: "Medium",
    urgencyColor: "text-info",
    compatible: "Universal",
  },
  {
    name: "Lungs",
    icon: Wind,
    description: "Essential for breathing and oxygen exchange",
    urgency: "Critical",
    urgencyColor: "text-destructive",
    compatible: "A+, B+, AB+, O+",
  },
  {
    name: "Brain",
    icon: Brain,
    description: "Brain tissue for research and medical advancement",
    urgency: "Low",
    urgencyColor: "text-success",
    compatible: "Research purposes",
  },
]

export function OrganTypes() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Types of Organ Donation
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Understanding the different types of organs and tissues that can be donated
              to help save and improve lives.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {organTypes.map((organ, index) => (
            <ScrollReveal key={organ.name} delay={index * 150}>
              <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm h-full">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-primary p-2 sm:p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <organ.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <div className="ml-3 sm:ml-4 flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground truncate">
                        {organ.name}
                      </h3>
                      <p className={`text-xs sm:text-sm font-medium ${organ.urgencyColor}`}>
                        Urgency: {organ.urgency}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                    {organ.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-start text-xs sm:text-sm">
                      <Droplet className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <span className="text-muted-foreground">Compatible: </span>
                        <span className="text-foreground break-words">{organ.compatible}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}