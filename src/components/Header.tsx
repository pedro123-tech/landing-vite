import { useState } from 'react';
import logoImage from 'figma:asset/9ccde57aeef17ec6f54727158dc02805a92859a5.png';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-red-500 px-4 sm:px-6 lg:px-8 xl:px-12 py-3 sm:py-4 lg:py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex-shrink-0">
          <img 
            src={logoImage} 
            alt="Logo" 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 lg:space-x-8 xl:space-x-12">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-white hover:text-orange-200 transition-colors underline text-sm lg:text-base xl:text-lg ${
              currentPage === 'home' ? 'text-orange-200' : ''
            }`}
          >
            HOME
          </button>
          <button 
            onClick={() => onNavigate('casos')}
            className={`text-white hover:text-orange-200 transition-colors underline text-sm lg:text-base xl:text-lg ${
              currentPage === 'casos' ? 'text-orange-200' : ''
            }`}
          >
            CASOS DE ÉXITO
          </button>
          <button 
            onClick={() => onNavigate('disenos')}
            className={`text-white hover:text-orange-200 transition-colors underline text-sm lg:text-base xl:text-lg ${
              currentPage === 'disenos' ? 'text-orange-200' : ''
            }`}
          >
            DISEÑOS
          </button>
          <button 
            onClick={() => onNavigate('contacto')}
            className={`text-white hover:text-orange-200 transition-colors underline text-sm lg:text-base xl:text-lg ${
              currentPage === 'contacto' ? 'text-orange-200' : ''
            }`}
          >
            CONTACTO
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
          <button 
            onClick={() => handleNavigate('home')}
            className={`text-white hover:text-orange-200 transition-colors underline text-center ${
              currentPage === 'home' ? 'text-orange-200' : ''
            }`}
          >
            HOME
          </button>
          <button 
            onClick={() => handleNavigate('casos')}
            className={`text-white hover:text-orange-200 transition-colors underline text-center ${
              currentPage === 'casos' ? 'text-orange-200' : ''
            }`}
          >
            CASOS DE ÉXITO
          </button>
          <button 
            onClick={() => handleNavigate('disenos')}
            className={`text-white hover:text-orange-200 transition-colors underline text-center ${
              currentPage === 'disenos' ? 'text-orange-200' : ''
            }`}
          >
            DISEÑOS
          </button>
          <button 
            onClick={() => handleNavigate('contacto')}
            className={`text-white hover:text-orange-200 transition-colors underline text-center ${
              currentPage === 'contacto' ? 'text-orange-200' : ''
            }`}
          >
            CONTACTO
          </button>
        </nav>
      )}
    </header>
  );
}