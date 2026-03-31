import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Booking from './components/Booking';
import Workers from './components/Workers';
import Info from './components/Info';
import AuthModal from './components/AuthModal';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <Hero />;
      case 'servicios':
        return <Services />;
      case 'agendar':
        return <Booking />;
      case 'trabajadores':
        return <Workers />;
      case 'info':
        return <Info />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header
        currentSection={currentSection}
        onNavigate={handleNavigate}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />
      
      <main className="pt-16">
        {renderCurrentSection()}
      </main>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-black border-t border-orange-900/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 Bartur - Corte & Exfoliación. Todos los derechos reservados.
            </p>
            <p className="text-orange-400 mt-2">
              www.bartur.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;