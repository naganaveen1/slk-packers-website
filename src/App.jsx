import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const SECTION_NAV_MAP = [
  { id: 'home', nav: 'home' },
  { id: 'services', nav: 'services' },
  { id: 'about', nav: 'about' },
  { id: 'why-choose-us', nav: 'about' },
  { id: 'process', nav: 'about' },
  { id: 'gallery', nav: 'gallery' },
  { id: 'contact', nav: 'contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 80) {
        setActiveSection('contact');
        return;
      }

      const triggerOffset = 150;
      let currentNav = 'home';

      for (const { id, nav } of SECTION_NAV_MAP) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          currentNav = nav;
        }
      }

      setActiveSection(currentNav);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#34415B]">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <Process />
        <Gallery />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
