import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState<number>(0);

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    setContactFocusTrigger((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060A14] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onNavigateContact={() => scrollToContact()} />

      <main id="main-content">
        <Hero onGetWebsite={() => scrollToContact()} />
        <AboutSection />
        <ServicesSection onSelectService={(title) => scrollToContact(title)} />
        <PortfolioSection onRequestSimilar={(title) => scrollToContact(title)} />
        <ProcessSection />
        <WhyChooseSection onGetStarted={() => scrollToContact()} />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          focusTrigger={contactFocusTrigger}
        />
      </main>

      <Footer />
    </div>
  );
}
