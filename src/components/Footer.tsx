import { Button } from "@/components/ui/button";
import Logo from "@/assets/SHWETA INTERIOR.png";
import { 
  Phone, 
  Mail, 
  MapPin,
  Instagram,
  ArrowRight,
  MessageCircle
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    "Interior Design (2D/3D)",
    "Renovation Consultant",
    "Modular Kitchens",
    "Bathroom Design",
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/shweta_interiors_works", label: "Instagram" },
    { icon: MessageCircle, href: "https://wa.me/917678006974", label: "WhatsApp" }
  ];

  return (
    <footer className="footer-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-gold/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section removed as requested */}

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Company Info */}
            <div className="lg:col-span-4">
              <img
                src={Logo}
                alt="Shweta Interior Logo"
                className="h-12 w-auto mb-3"
              />
              {/* Contact Info */}
              <div className="space-y-4 max-w-sm">
                {/* Phone Numbers */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-white/90">
                    <Phone className="h-5 w-5 text-accent-gold flex-shrink-0" />
                    <span>+91 9867845944 / +91 7678006974</span>
                  </div>
                  <a 
                    href="https://wa.me/917678006974"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="flex items-center space-x-3 text-white/90 hover:text-accent-gold transition-colors duration-300 group ml-8"
                  >
                    <MessageCircle className="h-5 w-5 text-green-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-3 text-white/90 group">
                    <Mail className="h-5 w-5 text-accent-gold flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <div className="flex flex-col">
                      <span className="break-all">support@shwetainteriors.in</span>
                      <span className="text-xs text-accent-gold">Choose your email client below</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-8">
                    <a 
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=support@shwetainteriors.in&su=Inquiry%20for%20Interior%20Design%20Services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1 text-sm bg-accent-gold/20 text-accent-gold rounded-full hover:bg-accent-gold hover:text-white transition-all duration-300"
                    >
                      Gmail
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                    <a 
                      href="https://outlook.live.com/mail/0/deeplink/compose?to=support@shwetainteriors.in&subject=Inquiry%20for%20Interior%20Design%20Services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-1 text-sm bg-accent-gold/20 text-accent-gold rounded-full hover:bg-accent-gold hover:text-white transition-all duration-300"
                    >
                      Outlook
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                    <a 
                      href="mailto:support@shwetainteriors.in?subject=Inquiry%20for%20Interior%20Design%20Services"
                      className="inline-flex items-center px-3 py-1 text-sm bg-accent-gold/20 text-accent-gold rounded-full hover:bg-accent-gold hover:text-white transition-all duration-300"
                    >
                      Default Mail
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Address */}
                <a 
                  href="https://maps.app.goo.gl/StEJj56fDLz2waA5A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-white/90 hover:text-accent-gold transition-colors duration-300 group"
                >
                  <MapPin className="h-5 w-5 text-accent-gold flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                  <span>
                    Gala No. 29/2,<br />
                    Near M.S.E.B. Office,<br />
                    Wagle Industrial Estate,<br />
                    Thane West - 400604
                  </span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-semibold text-base mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="text-sm text-white/70 hover:text-accent-gold transition-colors duration-300 relative group"
                    >
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gold transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold text-base mb-4">Our Services</h4>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service}>
                    <a 
                      href="#services"
                      className="text-sm text-white/70 hover:text-accent-gold transition-colors duration-300 relative group"
                    >
                      {service}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-gold transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold text-base mb-4">Connect With Us</h4>
              <div className="space-y-3">
                {/* Social Links */}
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-accent-gold transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <social.icon className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  ))}
                </div>

                {/* Awards */}
                <div className="pt-2">
                  <p className="text-white/70 text-sm mb-2">Awards & Recognition</p>
                  <div className="space-y-1">
                    <div className="text-accent-gold text-sm">✦ Best Interior Design 2024</div>
                    <div className="text-accent-gold text-sm">✦ Design Excellence Award</div>
                    <div className="text-accent-gold text-sm">✦ Client Choice Award</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <div className="flex justify-center items-center">
              <div className="text-white/70 text-xs text-center">
                © 2025 Shweta Interior. All rights reserved.
                <span className="mx-1">|</span>
                <a href="#" className="hover:text-accent-gold transition-colors duration-300">Privacy Policy</a>
                <span className="mx-1">|</span>
                <a href="#" className="hover:text-accent-gold transition-colors duration-300">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;