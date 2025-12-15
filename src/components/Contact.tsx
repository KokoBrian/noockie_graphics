import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const whatsappLink = "https://wa.me/254798272319?text=Hi%20Noockie%20Graphics%21%20I%27m%20interested%20in%20your%20services.";

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-primary via-primary to-noockie-blue-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-foreground/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Info */}
          <div>
            <span className="inline-block glass-dark text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              Get In Touch
            </span>
            <h2 className="text-primary-foreground mb-6">
              Let's Bring Your
              <span className="text-noockie-yellow"> Ideas to Life</span>
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-10 max-w-md leading-relaxed">
              Ready to start your project? Reach out via WhatsApp for the fastest response, 
              or use any of the contact methods below.
            </p>

            {/* Contact Info */}
            <div className="space-y-5">
              {[
                { icon: MapPin, title: "Location", text: "Maseno Town, Near Maseno University\nKisumu County, Kenya" },
                { icon: Phone, title: "Phone / WhatsApp", text: "+254 798 272 319" },
                { icon: Mail, title: "Email", text: "amolonicholas6300@gmail.com" },
                { icon: Clock, title: "Working Hours", text: "Mon - Sat: 8:00 AM - 7:00 PM\nSunday: 10:00 AM - 4:00 PM" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-primary-foreground text-sm mb-0.5">{item.title}</h4>
                    <p className="text-primary-foreground/60 text-sm whitespace-pre-line">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - CTA Card */}
          <div className="flex items-center">
            <div className="bg-card rounded-2xl p-7 md:p-8 shadow-card-hover w-full">
              <div className="w-12 h-12 rounded-xl bg-noockie-green/10 flex items-center justify-center mb-5">
                <MessageCircle className="w-6 h-6 text-noockie-green" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3">
                Chat With Us on WhatsApp
              </h3>
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                Get an instant quote, ask questions, or start your project. 
                We typically respond within minutes during working hours!
              </p>
              <Button variant="default" size="lg" className="w-full bg-noockie-green hover:bg-noockie-green/90 text-primary-foreground" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4 mr-2" />
                  Start WhatsApp Chat
                </a>
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-4">
                Fast replies • No commitment • Free quotes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
