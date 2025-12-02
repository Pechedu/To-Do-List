import React from 'react';
import { Button } from './ui/button';
import { GraduationCap, Award, BookOpen, ExternalLink, Mail, Phone } from 'lucide-react';
import { teacherInfo } from '../mock';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Conheça o Professor Pedro
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Graduado em Administração pela Mackenzie e Letras, com paixão por ensinar
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1508642207-7048c482ba7e"
                alt="Professor de Espanhol"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <Award className="text-orange-600" size={24} />
                    <span className="font-bold text-gray-900">Certificado DELE</span>
                  </div>
                  <p className="text-sm text-gray-600">Certificação internacional em espanhol</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                  <GraduationCap className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Formação Acadêmica</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Graduado em <strong>Administração pela Universidade Mackenzie</strong> e 
                    segunda graduação em <strong>Letras</strong>, combinando expertise em 
                    comunicação e pedagogia.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                  <BookOpen className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Metodologia</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Foco em <strong>conversação desde a primeira aula</strong>, com materiais 
                    personalizados e situações reais. Adaptação completa ao seu nível, objetivo 
                    e estilo de aprendizado.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                  <Award className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Experiência</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Mais de <strong>100 alunos</strong> atendidos com sucesso, do nível básico 
                    ao avançado. Preparação para certificações internacionais (DELE) e 
                    espanhol para negócios.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 space-y-3">
              <h4 className="font-bold text-gray-900 mb-4">Entre em Contato</h4>
              <div className="flex items-center space-x-3 text-gray-700">
                <Phone className="text-orange-600 flex-shrink-0" size={20} />
                <a href={`tel:${teacherInfo.phone}`} className="hover:text-orange-600 transition-colors">
                  {teacherInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Mail className="text-orange-600 flex-shrink-0" size={20} />
                <a href={`mailto:${teacherInfo.email}`} className="hover:text-orange-600 transition-colors break-all">
                  {teacherInfo.email}
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              onClick={() => window.open(teacherInfo.superprof, '_blank')}
              size="lg"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Agendar Aula Experimental Grátis
              <ExternalLink className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
