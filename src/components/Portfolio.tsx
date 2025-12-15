import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Branding", "Print", "Banners", "Events"];

const portfolioItems = [
  {
    id: 1,
    title: "Maseno Tech Hub Branding",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "University Event Poster",
    category: "Print",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Business Roll-up Banner",
    category: "Banners",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Wedding Invitation Suite",
    category: "Events",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Local Restaurant Menu",
    category: "Print",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Startup Logo Design",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?w=600&h=400&fit=crop",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-muted/40">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block bg-primary/8 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            Portfolio
          </span>
          <h2 className="mb-5">
            Our Recent <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Take a look at some of the projects we've completed for our amazing clients in Maseno and beyond.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-button"
                  : "bg-card text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/60"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-noockie-navy/90 via-noockie-navy/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-5 w-full">
                  <span className="text-noockie-yellow text-xs font-semibold uppercase tracking-wide">{item.category}</span>
                  <h3 className="font-display text-lg font-bold text-primary-foreground mt-1">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="default" asChild>
            <a href="https://wa.me/254798272319?text=Hi!%20I'd%20like%20to%20see%20more%20of%20your%20portfolio." target="_blank" rel="noopener noreferrer">
              View More Projects
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
