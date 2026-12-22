import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import WhatWeDo from "./components/WhatWeDo";
import ProcessSection from "./components/ProcessSection";
import PortfolioGrid from "./components/PortfolioGrid";
import ClientLogos from "./components/ClientLogos";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import About from "./components/About";
import CTASection from "./components/CTASection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <WhatWeDo />
        <ProcessSection />
        <PortfolioGrid />
        <ClientLogos />
        <WhyUs />
        <Testimonials />
        <Services />
        <About />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
