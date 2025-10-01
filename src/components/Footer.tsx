import { Link } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  platform: [
    { name: "Become a Donor", href: "/donor-portal" },
    { name: "Hospital Registration", href: "/hospital-portal" },
    { name: "About Us", href: "/about" },
    { name: "How It Works", href: "/about" },
  ],
  support: [
    { name: "Help Center", href: "/support" },
    { name: "Contact Us", href: "/contact" },
    { name: "Emergency Support", href: "/emergency" },
    { name: "Medical Guidelines", href: "/guidelines" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/policy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Medical Privacy", href: "/medical-privacy" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Youtube", icon: Youtube, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">LifeLink</span>
            </Link>
            <p className="text-background/70 mb-6 max-w-md">
              Connecting donors and hospitals nationwide to save lives through
              organ donation. Every registration can help save up to 8 lives.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-background/70">
                <Phone className="h-4 w-4 mr-3" />
                <span>1-800-DONATE-NOW</span>
              </div>
              <div className="flex items-center text-background/70">
                <Mail className="h-4 w-4 mr-3" />
                <span>support@lifelink.org</span>
              </div>
              <div className="flex items-center text-background/70">
                <MapPin className="h-4 w-4 mr-3" />
                <span>Available Nationwide</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Platform</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-background transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-background transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-background transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-background/20 pt-8 mt-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h3 className="text-lg font-semibold mb-2">Stay Informed</h3>
              <p className="text-background/70">
                Get updates about donation opportunities and success stories.
              </p>
            </div>
            <div className="max-sm:flex-col gap-4 flex space-x-4">
              <Button
                variant="outline"
                className="border-background/20 text-black hover:bg-background hover:text-blue-700"
              >
                Subscribe to Newsletter
              </Button>
              <Button className="bg-primary hover:bg-primary-dark">
                Volunteer Today
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-background/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-background/70 text-sm mb-4 md:mb-0">
              © 2025 LifeLink Organ Donation Network. All rights reserved by{" "}
              <a target="_blank" href="https://akash--dev.web.app/">
                Akash M
              </a>{" "}
              .
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-background/70 hover:text-background transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
