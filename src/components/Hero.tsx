import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const whatsappLink = "https://wa.me/254798272319?text=Hi%20Noockie%20Graphics%21%20I%27m%20interested%20in%20your%20services.";

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary via-primary to-noockie-blue-dark pt-18">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-foreground/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-primary-foreground/6 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-2 mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-noockie-yellow" />
            <span className="text-primary-foreground/90 text-sm font-medium">Maseno's Trusted Print Partner</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-primary-foreground mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Bold Designs.
            <br />
            <span className="relative inline-block">
              Sharp Prints.
              <svg className="absolute -bottom-1 left-0 w-full h-3" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                <path d="M2 8C40 3 80 3 100 5C120 7 160 7 198 3" stroke="hsl(var(--noockie-yellow))" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/75 max-w-xl mx-auto mb-10 animate-fade-up leading-relaxed" style={{ animationDelay: "0.15s" }}>
            Quality graphic design & printing for students, businesses, and institutions. 
            Fast turnaround, affordable prices, right here in Maseno.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto text-primary font-semibold">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Get a Free Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild className="w-full sm:w-auto text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10">
              <a href="#services">
                View Services
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 animate-fade-up" style={{ animationDelay: "0.25s" }}>
            {[
              { label: "500+ Happy Clients" },
              { label: "24hr Turnaround" },
              { label: "5-Star Rated" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-noockie-green" />
                <span className="text-sm text-yellow-600 font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0 40L60 35C120 30 240 20 360 22C480 24 600 38 720 44C840 50 960 48 1080 42C1200 36 1320 26 1380 21L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V40Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
