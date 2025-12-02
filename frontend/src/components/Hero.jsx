import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Play, ExternalLink } from 'lucide-react';
import { teacherInfo } from '../mock';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-emerald-50 opacity-80"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
                🎓 Aulas Particulares de Espanhol
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-900">Aprenda Espanhol</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                com Aulas Personalizadas
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Metodologia focada em conversação, adaptada ao seu ritmo. Professor graduado com experiência comprovada.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => window.open(teacherInfo.superprof, '_blank')}
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Agendar Primeira Aula Grátis
                <ExternalLink className="ml-2" size={20} />
              </Button>
              <Button
                onClick={scrollToAbout}
                size="lg"
                variant="outline"
                className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 px-8 py-6 text-lg font-semibold"
              >
                Conhecer o Professor
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-orange-600">100+</div>
                <div className="text-sm text-gray-600">Alunos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600">5★</div>
                <div className="text-sm text-gray-600">Avaliação</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600">A1-C2</div>
                <div className="text-sm text-gray-600">Todos Níveis</div>
              </div>
            </div>
          </div>

          {/* Right Content - Video Placeholder */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1508642207-7048c482ba7e"
                alt="Aprender Espanhol"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <button className="bg-white/90 hover:bg-white text-orange-600 rounded-full p-6 shadow-xl transform hover:scale-110 transition-all duration-200">
                  <Play size={40} fill="currentColor" />
                </button>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 rounded-full p-3">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Certificação Internacional</div>
                  <div className="text-sm text-gray-600">Padrão QCER</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;