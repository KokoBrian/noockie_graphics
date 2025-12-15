import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Noockie Graphics | Graphic Design & Printing in Maseno, Kenya</title>
        <meta 
          name="description" 
          content="Professional graphic design and printing services in Maseno, Kisumu, Kenya. Affordable branding, posters, banners, student printing, and more. Fast turnaround!" 
        />
        <meta name="keywords" content="graphic design Maseno, printing Kisumu, banners Kenya, student printing, thesis binding, branding services" />
        <link rel="canonical" href="amolonicholas6300@gmail.com" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <Testimonials />
          <About />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Index;
