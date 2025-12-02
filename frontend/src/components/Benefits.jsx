import React from 'react';
import { User, Calendar, MessageCircle, Target } from 'lucide-react';
import { benefits } from '../mock';

const iconMap = {
  User: User,
  Calendar: Calendar,
  MessageCircle: MessageCircle,
  Target: Target
};

const Benefits = () => {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Por Que Escolher Nosso Curso?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma experiência de aprendizado única com metodologia comprovada
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-orange-600" size={32} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Feature Image */}
        <div className="mt-20 relative rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1589395937658-0557e7d89fad"
            alt="Aprendizado em grupo"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-transparent flex items-center">
            <div className="px-12 max-w-2xl">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Aprenda com os Melhores Professores
              </h3>
              <p className="text-xl text-white/90">
                Nossa equipe de professores nativos traz experiência real e cultural autêntica para cada aula
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;