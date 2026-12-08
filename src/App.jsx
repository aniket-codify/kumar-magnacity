import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import About from './components/About';
import Configurations from './components/Configurations';
import Amenities from './components/Amenities';
import MasterPlanSection from './components/MasterPlanSection';
import Gallery from './components/Gallery';
import LocationSection from './components/LocationSection';
import DeveloperSection from './components/DeveloperSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import LightboxModal from './components/LightboxModal';

export function scrollToSectionId(id) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const headerOffset = 72;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

export default function App() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    image: '',
    title: ''
  });

  const [selectedConfig, setSelectedConfig] = useState('3 BHK');

  const handleOpenLightbox = (image, title) => {
    setLightbox({ isOpen: true, image, title });
  };

  const handleCloseLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  const handleBookUnit = (configType) => {
    setSelectedConfig(configType.includes('2') ? '2 BHK' : '3 BHK');
    scrollToSectionId('appointment');
  };

  return (
    <div className="magna-app">
      <Navbar onBookClick={() => scrollToSectionId('appointment')} />

      <main>
        <Hero
          onBookClick={() => scrollToSectionId('appointment')}
          onExploreClick={() => scrollToSectionId('configurations')}
        />

        <StatsStrip />

        <About onBookClick={() => scrollToSectionId('appointment')} />

        <Configurations
          onOpenLightbox={handleOpenLightbox}
          onBookClick={handleBookUnit}
        />

        <Amenities onBookClick={() => scrollToSectionId('appointment')} />

        <MasterPlanSection onOpenLightbox={handleOpenLightbox} />

        <Gallery onOpenLightbox={handleOpenLightbox} />

        <LocationSection onOpenLightbox={handleOpenLightbox} />

        <DeveloperSection />

        <FAQSection />

        <ContactSection selectedConfigFromPlan={selectedConfig} />
      </main>

      <Footer
        onScrollTo={(e, id) => {
          e.preventDefault();
          scrollToSectionId(id);
        }}
      />

      <FloatingActions onBookClick={() => scrollToSectionId('appointment')} />

      <LightboxModal
        isOpen={lightbox.isOpen}
        image={lightbox.image}
        title={lightbox.title}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
