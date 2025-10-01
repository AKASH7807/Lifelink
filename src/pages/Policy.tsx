import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Eye, Lock, FileText, Users, AlertTriangle } from "lucide-react";

const sections = [
  {
    id: "data-collection",
    icon: Eye,
    title: "Data Collection",
    content: [
      "We collect personal information necessary for organ donation coordination including medical history, contact details, and consent records.",
      "Hospital registration information including licenses, certifications, and administrative contacts.",
      "Usage data to improve our platform's functionality and user experience.",
      "Communication records for quality assurance and legal compliance purposes."
    ]
  },
  {
    icon: Lock,
    title: "Data Protection", 
    content: [
      "All personal health information is encrypted using industry-standard AES-256 encryption.",
      "Data transmission occurs over secure HTTPS connections with certificate pinning.",
      "Access controls ensure only authorized personnel can view sensitive medical information.", 
      "Regular security audits and penetration testing to maintain the highest security standards."
    ]
  },
  {
    icon: Users,
    title: "Data Sharing",
    content: [
      "Medical information is shared only with verified hospitals and medical professionals involved in the transplantation process.",
      "We never sell personal information to third parties for commercial purposes.",
      "Anonymous, aggregated statistics may be shared for medical research and public health initiatives.",
      "Legal authorities may access data when required by law or court order."
    ]
  },
  {
    icon: FileText,
    title: "Your Rights",
    content: [
      "You have the right to access, correct, or delete your personal information at any time.",
      "You can withdraw consent for organ donation without affecting your account status.",
      "You may request a copy of all data we hold about you in a portable format.",
      "You can file complaints about data handling with relevant privacy authorities."
    ]
  },
  {
    icon: AlertTriangle,
    title: "Medical Privacy",
    content: [
      "We comply with HIPAA regulations and maintain strict medical privacy standards.",
      "Donor anonymity is preserved throughout the donation process unless explicitly waived.",
      "Medical records are retained for the minimum time required by law and medical standards.",
      "Access logs are maintained for all medical data access for accountability and auditing."
    ]
  }
];

export default function Policy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-background via-surface to-primary/5">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 mx-auto mb-8 flex items-center justify-center">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-8">
              Your privacy and the security of your medical information is our top priority. 
              Learn how we protect, use, and manage your data.
            </p>
            <div className="mt-8 text-sm text-muted-foreground">
              Last updated: December 29, 2024
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-12">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6">Our Commitment to Privacy</h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground leading-7 mb-4">
                    LifeLink Organ Donation Network ("LifeLink," "we," "our," or "us") is committed to 
                    protecting the privacy and security of your personal and medical information. This 
                    Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                    when you use our organ donation coordination platform.
                  </p>
                  <p className="text-muted-foreground leading-7 mb-4">
                    As a healthcare technology platform, we understand the sensitive nature of medical 
                    information and adhere to the highest standards of data protection, including compliance 
                    with HIPAA, GDPR, and other applicable privacy regulations.
                  </p>
                  <p className="text-muted-foreground leading-7">
                    By using our services, you agree to the collection and use of information in accordance 
                    with this Privacy Policy. If you do not agree with our policies and practices, 
                    please do not use our services.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Policy Sections */}
            <div className="space-y-8">
              {sections.map((section, index) => (
                <Card 
                  key={section.title}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="bg-gradient-primary p-2 rounded-lg">
                        <section.icon className="h-5 w-5 text-white" />
                      </div>
                      <span>{section.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <p className="text-muted-foreground leading-6">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Information */}
            <Card className="mt-12">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="bg-gradient-primary p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <span>Contact Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground leading-7 mb-4">
                    If you have questions or concerns about this Privacy Policy or our data practices, 
                    please contact us using the information below:
                  </p>
                  <div className="bg-surface p-6 rounded-lg">
                    <h4 className="font-semibold mb-3">Privacy Officer</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Email: privacy@lifelink.org</p>
                      <p>Phone: 1-800-PRIVACY (1-800-774-8229)</p>
                      <p>Address: LifeLink Privacy Office, 123 Medical Way, Healthcare City, HC 12345</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-7 mt-6">
                    We will respond to your inquiry within 30 days. For urgent medical matters, 
                    please contact emergency services or your healthcare provider directly.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Updates */}
            <Card className="mt-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Policy Updates</h3>
                <p className="text-muted-foreground leading-6">
                  We may update this Privacy Policy from time to time. We will notify you of any 
                  changes by posting the new Privacy Policy on this page and updating the "Last updated" 
                  date. For significant changes, we will provide additional notice via email or through 
                  our platform.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}