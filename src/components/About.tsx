import { MapPin, Clock, Users, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "5+", label: "Years Experience" },
  { icon: Clock, value: "24hr", label: "Turnaround Time" },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src="/public/nockie_profile.jpg"
                alt="Noockie Graphics workspace"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-5 -right-5 bg-card rounded-xl p-5 shadow-card-hover border border-border/40 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-display font-bold text-foreground text-sm">Maseno Town</div>
                  <div className="text-xs text-muted-foreground">Near Maseno University</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block bg-primary/8 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              About Us
            </span>
            <h2 className="mb-6">
              Your Local <span className="text-primary">Creative Partner</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
              <p>
                Noockie Graphics is Maseno's go-to destination for professional graphic design and printing services. 
                Located conveniently near Maseno University, we serve students, local businesses, and institutions 
                with quality work at affordable prices.
              </p>
              <p>
                We understand the unique needs of our community—whether you're a student printing your thesis, 
                a business owner creating marketing materials, or an organization planning an event. 
                We deliver fast, reliable, and stunning results every time.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-muted/50 rounded-xl border border-border/40">
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="font-display text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
