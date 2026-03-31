import React from 'react';
import { Scissors, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onOpenAuth: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentSection, onNavigate, onOpenAuth }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'agendar', label: 'Agendar tu cita' },
    { id: 'trabajadores', label: 'Trabajadores' },
    { id: 'info', label: 'Info' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-orange-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <Scissors className="h-8 w-8 text-orange-400 group-hover:text-orange-300 transition-colors duration-300" />
            </div>
            <span className="text-xl font-bold text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
              bartur
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-orange-400 relative group ${
                  currentSection === item.id ? 'text-orange-400' : 'text-gray-300'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-orange-400 transition-all duration-300 ${
                  currentSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
            <button
              onClick={onOpenAuth}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              Crear Cuenta
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-300 hover:text-orange-400 transition-colors duration-300"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-orange-900/20">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-sm font-medium transition-colors duration-300 hover:text-orange-400 ${
                    currentSection === item.id ? 'text-orange-400' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onOpenAuth();
                  setIsMenuOpen(false);
                }}
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 text-left"
              >
                Crear Cuenta
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;