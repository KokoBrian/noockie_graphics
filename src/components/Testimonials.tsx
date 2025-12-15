import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Felix Otieno",
    role: "Maseno University Student",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face",
    quote: "Noockie Graphics saved my thesis! They bound it perfectly and delivered same day. Super affordable for students. Highly recommend!",
    rating: 5,
  },
  {
    id: 2,
    name: "Stacy Anyango",
    role: "Business Owner, Maseno",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "They designed our restaurant's menu and banners. The quality is amazing and the prices are fair. Now they handle all our printing needs.",
    rating: 5,
  },
  {
    id: 3,
    name: "Donata Martha",
    role: "Event Planner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote: "I use Noockie for all my event materials - invitations, programs, banners. They're fast, creative, and always deliver on time!",
    rating: 5,
  },
  {
    id: 4,
    name: "Julius Tekah",
    role: "NGO Coordinator",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Professional branding work for our organization. They understood our vision perfectly and delivered beyond expectations.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-muted/40">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/8 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            Testimonials
          </span>
          <h2 className="mb-5">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here's what our happy customers have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-6 md:p-7 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/40 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center">
                <Quote className="w-4 h-4 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-noockie-yellow text-noockie-yellow" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-5">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-display font-bold text-foreground text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-card px-5 py-3 rounded-full shadow-card border border-border/40">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 3).map((t) => (
                <img
                  key={t.id}
                  src={t.image}
                  alt=""
                  className="w-7 h-7 rounded-full border-2 border-card object-cover"
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">
              Trusted by <span className="font-semibold text-foreground">500+ clients</span> in Maseno
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
