import React from 'react';
import { Check } from 'lucide-react';
import { courseLevels } from '../mock';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const Course = () => {
  return (
    <section id="course" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Metodologia de Ensino
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Todos os níveis do QCER, do iniciante ao avançado
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {courseLevels.map((level, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-gray-900">{level.level}</h3>
                      <p className="text-sm text-gray-600 mt-1">{level.description}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3">Conteúdo Programático:</h4>
                    <ul className="space-y-2">
                      {level.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start space-x-2">
                          <Check className="text-emerald-600 flex-shrink-0 mt-1" size={18} />
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-8 lg:p-12 shadow-2xl text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Pronto para Começar?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Agende sua primeira aula experimental gratuita e descubra como posso ajudá-lo
          </p>
          <button
            onClick={() => window.open('https://www.superprof.com.br/ola-sou-pedro-seu-futuro-professor-espanhol-graduado-administracao-pela-mackenzie-segunda-graduacao-letras-pelo.html', '_blank')}
            className="bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-xl font-bold text-lg shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Agendar Aula Grátis
          </button>
        </div>
      </div>
    </section>
  );
};

export default Course;