import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { teacherInfo } from '../mock';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-orange-500">Español</span>
              <span className="text-2xl font-bold text-emerald-500">Pro</span>
            </div>
            <p className="text-gray-400 mb-4">
              Aulas particulares de espanhol com metodologia personalizada e foco em resultados.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('hero')} className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Sobre o Professor
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('benefits')} className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Benefícios
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('course')} className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Metodologia
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Depoimentos
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Serviços</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Aulas Particulares
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Preparação DELE
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Espanhol para Negócios
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Conversação
                </a>
              </li>
              <li>
                <a href={teacherInfo.superprof} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                  Perfil Superprof
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <a href={`mailto:${teacherInfo.email}`} className="text-gray-400 hover:text-orange-500 transition-colors break-all">
                  {teacherInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <a href={`tel:${teacherInfo.phone}`} className="text-gray-400 hover:text-orange-500 transition-colors">
                  {teacherInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-400">São Paulo, Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} EspañolPro. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">
                Termos de Serviço
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-200">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;