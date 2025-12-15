import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-noockie-navy text-primary-foreground py-14">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold">N</span>
              </div>
              <span className="font-display font-bold text-lg">
                Noockie<span className="text-primary">Graphics</span>
              </span>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-xs">
              Your trusted partner for professional graphic design and printing in Maseno. 
              Quality work, affordable prices, fast delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Services", "Portfolio", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(" ", "")}`} className="text-primary-foreground/50 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              {["Graphic Design", "Printing Services", "Banners & Posters", "Student Printing", "Branding Packages"].map((service) => (
                <li key={service} className="text-primary-foreground/50 text-sm">{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/50 text-sm">Maseno Town, Kisumu, Kenya</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+254798272319" className="text-primary-foreground/50 hover:text-primary transition-colors text-sm">+254 798 272 319</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:amolonicholas6300@gmail.com" className="text-primary-foreground/50 hover:text-primary transition-colors text-sm">amolonicholas6300@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-primary-foreground/40 text-xs">
              © {currentYear} Noockie Graphics. All rights reserved.
            </p>
            <p className="text-primary-foreground/40 text-xs">
              Made with BriTech in Maseno, Kenya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
