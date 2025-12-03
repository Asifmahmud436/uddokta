import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { ValueProps } from './components/ValueProps';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white selection:bg-primary-100 selection:text-primary-900 ">
      
      {/* Minimal Header */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-30 border-b border-slate-100 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-slate-900 tracking-tight">
            উদ্যোক্তা
          </div>
          <button 
            onClick={openModal}
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            Get Started
          </button>
        </div>
      </header>

      <main>
        <Hero onCtaClick={openModal} />
        <TrustSection />
        <ValueProps />
        <Features />
        <Pricing onCtaClick={openModal} />
      </main>

      <Footer onCtaClick={openModal} />
      
      <LeadModal isOpen={isModalOpen} onClose={closeModal} />
      {/* <FloatingWhatsApp /> */}
    </div>
  );
};

export default App;