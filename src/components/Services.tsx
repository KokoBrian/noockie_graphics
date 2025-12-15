import { Palette, Printer, Image, FileText, Award, Megaphone, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Logos, branding, social media graphics, and creative visuals that make your brand stand out.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Printer,
    title: "Printing Services",
    description: "Business cards, flyers, brochures, certificates, and documents with sharp, vibrant quality.",
    color: "bg-noockie-green/10 text-noockie-green",
  },
  {
    icon: Image,
    title: "Banners & Posters",
    description: "Eye-catching roll-up banners, flex banners, and posters for events and promotions.",
    color: "bg-noockie-yellow/10 text-noockie-navy",
  },
  {
    icon: FileText,
    title: "Student Printing",
    description: "Thesis binding, project reports, assignments, and academic documents at student-friendly rates.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Award,
    title: "Branding Packages",
    description: "Complete brand identity design including logos, letterheads, and marketing materials.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Megaphone,
    title: "Event Materials",
    description: "Invitations, programs, name tags, and promotional materials for your special occasions.",
    color: "bg-noockie-green/10 text-noockie-green",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/8 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            Our Services
          </span>
          <h2 className="mb-5">
            Everything You Need to
            <span className="text-primary"> Stand Out</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From creative design to professional printing, we've got you covered with quality solutions at affordable prices.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/40"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2.5">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <p className="text-muted-foreground mb-3 text-sm">
            Don't see what you need? We handle custom requests too!
          </p>
          <a
            href="https://wa.me/254700000000?text=Hi!%20I%20have%20a%20custom%20project%20request."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-2.5 transition-all"
          >
            Chat with us about your project
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
