import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { testQuestions, saveTestResult, sendResultEmail } from '../mock';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const ProficiencyTest = () => {
  const [step, setStep] = useState('intro'); // intro, user-info, test, result
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // Select 3 questions from each level (18 total)
  const selectTestQuestions = () => {
    const selected = [];
    Object.keys(testQuestions).forEach(level => {
      const levelQuestions = testQuestions[level];
      // Randomly select 3 questions from each level
      const shuffled = [...levelQuestions].sort(() => 0.5 - Math.random());
      selected.push(...shuffled.slice(0, 3));
    });
    return selected;
  };

  const startTest = () => {
    if (!userInfo.name || !userInfo.email) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }
    if (!userInfo.email.includes('@')) {
      toast.error('Por favor, insira um email válido');
      return;
    }
    const questions = selectTestQuestions();
    setSelectedQuestions(questions);
    setStep('test');
  };

  const handleAnswer = (optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    // Auto advance to next question
    if (currentQuestion < selectedQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    }
  };

  const calculateLevel = () => {
    let correctByLevel = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 };
    
    selectedQuestions.forEach((question, index) => {
      // Find which level this question belongs to
      for (let level in testQuestions) {
        if (testQuestions[level].some(q => q.id === question.id)) {
          if (answers[index] === question.correct) {
            correctByLevel[level]++;
          }
          break;
        }
      }
    });

    // Determine level based on performance
    // User needs at least 2/3 correct to pass a level
    let finalLevel = 'A1';
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    
    for (let i = levels.length - 1; i >= 0; i--) {
      if (correctByLevel[levels[i]] >= 2) {
        finalLevel = levels[i];
        break;
      }
    }

    return finalLevel;
  };

  const submitTest = async () => {
    setIsSubmitting(true);
    
    try {
      const level = calculateLevel();
      
      // Save to database (mock)
      await saveTestResult(userInfo.email, userInfo.name, answers, level);
      
      // Send email (mock)
      await sendResultEmail(userInfo.email, level);
      
      setResult(level);
      setStep('result');
      toast.success('Teste concluído! Confira seu email.');
    } catch (error) {
      toast.error('Erro ao enviar teste. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getLevelDescription = (level) => {
    const descriptions = {
      A1: 'Iniciante - Você está começando sua jornada no espanhol!',
      A2: 'Elementar - Você já tem uma base sólida!',
      B1: 'Intermediário - Você consegue se comunicar com confiança!',
      B2: 'Intermediário Superior - Você domina situações complexas!',
      C1: 'Avançado - Você tem fluência quase nativa!',
      C2: 'Proficiente - Você domina completamente o idioma!'
    };
    return descriptions[level] || '';
  };

  const progress = selectedQuestions.length > 0 ? ((currentQuestion + 1) / selectedQuestions.length) * 100 : 0;

  return (
    <section id="test" className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4">
        {/* Intro */}
        {step === 'intro' && (
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Descubra Seu Nível de Espanhol
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Faça nosso teste de nivelamento gratuito e descubra seu nível atual no Quadro Comum Europeu de Referência (QCER)
              </p>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-8">
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-indigo-600 mb-1">18</div>
                    <div className="text-sm text-gray-600">Questões</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-indigo-600 mb-1">~5</div>
                    <div className="text-sm text-gray-600">Minutos</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-indigo-600 mb-1">6</div>
                    <div className="text-sm text-gray-600">Níveis (A1-C2)</div>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setStep('user-info')}
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-12 py-6 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Iniciar Teste Gratuito
              </Button>
            </div>
          </div>
        )}

        {/* User Info */}
        {step === 'user-info' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Antes de Começar</h3>
              <p className="text-gray-600 mb-8">Precisamos de algumas informações para enviar seus resultados</p>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-base font-semibold mb-2 block">Nome Completo</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Digite seu nome"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                    className="h-12 text-base"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-base font-semibold mb-2 block">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={userInfo.email}
                    onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                    className="h-12 text-base"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <Button
                  onClick={() => setStep('intro')}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button
                  onClick={startTest}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                >
                  Começar Teste
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Test */}
        {step === 'test' && selectedQuestions.length > 0 && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Questão {currentQuestion + 1} de {selectedQuestions.length}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {/* Question */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {selectedQuestions[currentQuestion].question}
                </h3>

                <div className="space-y-3">
                  {selectedQuestions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                        answers[currentQuestion] === index
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                          answers[currentQuestion] === index
                            ? 'border-indigo-600 bg-indigo-600'
                            : 'border-gray-300'
                        }`}>
                          {answers[currentQuestion] === index && (
                            <CheckCircle2 size={16} className="text-white" />
                          )}
                        </div>
                        <span className="text-lg">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <Button
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  variant="outline"
                  className="flex-1"
                >
                  Anterior
                </Button>
                {currentQuestion === selectedQuestions.length - 1 ? (
                  <Button
                    onClick={submitTest}
                    disabled={answers.length !== selectedQuestions.length || isSubmitting}
                    className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 animate-spin" size={20} />
                        Enviando...
                      </>
                    ) : (
                      'Finalizar Teste'
                    )}
                  </Button>
                ) : (
                  <Button
                    onClick={() => setCurrentQuestion(Math.min(selectedQuestions.length - 1, currentQuestion + 1))}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                  >
                    Próxima
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Result */}
        {step === 'result' && result && (
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
              <div className="mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full mx-auto flex items-center justify-center mb-4">
                  <CheckCircle2 className="text-emerald-600" size={48} />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">
                  Parabéns, {userInfo.name}!
                </h3>
                <p className="text-xl text-gray-600">Seu teste foi concluído com sucesso</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-8 mb-8">
                <div className="text-sm text-gray-600 mb-2">Seu Nível</div>
                <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-3">
                  {result}
                </div>
                <div className="text-lg text-gray-700">
                  {getLevelDescription(result)}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
                <p className="text-gray-700">
                  📧 Enviamos um email detalhado para <strong>{userInfo.email}</strong> com seus resultados e recomendações personalizadas de estudo.
                </p>
              </div>

              <Button
                onClick={() => {
                  setStep('intro');
                  setCurrentQuestion(0);
                  setAnswers([]);
                  setSelectedQuestions([]);
                  setUserInfo({ name: '', email: '' });
                  setResult(null);
                }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4"
              >
                Fazer Outro Teste
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProficiencyTest;