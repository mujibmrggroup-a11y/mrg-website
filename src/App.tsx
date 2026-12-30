import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CompanyStandardsSection } from './components/CompanyStandardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/mrgData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);

  const scrollToContact = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A]">
      <Header onRequestQuote={() => scrollToContact()} />
      <main>
        <HeroSection onRequestQuote={() => scrollToContact()} />
        <ServicesSection onEnquireService={scrollToContact} />
        <CompanyStandardsSection />
        <ProjectsSection />
        <ClientsSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer onSelectService={scrollToContact} />
    </div>
  );
}
