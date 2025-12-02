import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-orange-600">Español</span>
            <span className="text-2xl font-bold text-emerald-600">Pro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Sobre o Professor
            </button>
            <button onClick={() => scrollToSection('benefits')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('course')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Metodologia
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Depoimentos
            </button>
            <Button onClick={() => window.open('https://www.superprof.com.br/ola-sou-pedro-seu-futuro-professor-espanhol-graduado-administracao-pela-mackenzie-segunda-graduacao-letras-pelo.html', '_blank')} className="bg-orange-600 hover:bg-orange-700 text-white">
              Agendar Aula
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-3 border-t pt-4">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
              Início
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
              Sobre o Professor
            </button>
            <button onClick={() => scrollToSection('benefits')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('course')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
              Metodologia
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium text-left">
              Depoimentos
            </button>
            <Button onClick={() => window.open('https://www.superprof.com.br/ola-sou-pedro-seu-futuro-professor-espanhol-graduado-administracao-pela-mackenzie-segunda-graduacao-letras-pelo.html', '_blank')} className="bg-orange-600 hover:bg-orange-700 text-white w-full">
              Agendar Aula
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;