import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, BookOpen, Target, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react'
import './App.css'

// Importar imagens
import heroIllustration from './assets/studyai_hero_illustration.png'
import personalizedPlanIcon from './assets/studyai_personalized_plan_icon.png'
import adaptiveTestsIcon from './assets/studyai_adaptive_tests_icon.png'
import analyticsIcon from './assets/studyai_analytics_icon.png'
import howItWorksImage from './assets/studyai_how_it_works.png'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold text-blue-600">StudyAI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#como-funciona" className="text-gray-700 hover:text-blue-600 transition-colors">Como Funciona</a>
              <a href="#recursos" className="text-gray-700 hover:text-blue-600 transition-colors">Recursos</a>
              <a href="#depoimentos" className="text-gray-700 hover:text-blue-600 transition-colors">Depoimentos</a>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Login
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Comece a Estudar
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
              <a href="#como-funciona" className="block text-gray-700 hover:text-blue-600 transition-colors">Como Funciona</a>
              <a href="#recursos" className="block text-gray-700 hover:text-blue-600 transition-colors">Recursos</a>
              <a href="#depoimentos" className="block text-gray-700 hover:text-blue-600 transition-colors">Depoimentos</a>
              <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
                Login
              </Button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Comece a Estudar
              </Button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Alcance a aprovação com um{' '}
                <span className="text-blue-600">plano de estudos inteligente</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                A StudyAI cria um caminho de aprendizado personalizado para suas dificuldades e gera simulados para ENEM, vestibulares e concursos. Sua aprovação começa aqui.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 group">
                  Crie seu plano de estudos grátis
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <p className="text-sm text-gray-500">Não é necessário cartão de crédito.</p>
            </div>
            <div className="animate-fade-in-up animate-delay-200">
              <img 
                src={heroIllustration} 
                alt="Estudante usando a plataforma StudyAI" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Uma plataforma completa para a sua aprovação
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ferramentas inteligentes para otimizar seus estudos e maximizar seu desempenho.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow animate-fade-in-up">
              <div className="mb-6">
                <img src={personalizedPlanIcon} alt="Planos Personalizados" className="w-20 h-20" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Planos de Estudo Personalizados
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Nossa IA analisa suas dificuldades e cria um cronograma de estudos sob medida, focado nos tópicos que você mais precisa. Chega de estudar o que você já sabe.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow animate-fade-in-up animate-delay-200">
              <div className="mb-6">
                <img src={adaptiveTestsIcon} alt="Simulados Adaptativos" className="w-20 h-20" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Simulados Adaptativos
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Teste seus conhecimentos com simulados que se ajustam ao seu nível. As questões são selecionadas para desafiar e reforçar seu aprendizado, preparando você para o dia da prova.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow animate-fade-in-up animate-delay-400">
              <div className="mb-6">
                <img src={analyticsIcon} alt="Análise de Desempenho" className="w-20 h-20" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Análise de Desempenho
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Acompanhe seu progresso em tempo real com dashboards intuitivos. Entenda suas forças e fraquezas, e veja sua evolução a cada sessão de estudo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Seu caminho para a aprovação em 4 passos simples
            </h2>
          </div>

          <div className="mb-12">
            <img 
              src={howItWorksImage} 
              alt="Como funciona a StudyAI" 
              className="w-full max-w-4xl mx-auto h-auto rounded-xl shadow-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center animate-fade-in-up">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Diagnóstico Inteligente</h3>
              <p className="text-gray-600">
                Responda a algumas perguntas e faça um teste inicial para que nossa IA entenda seus objetivos e seu nível de conhecimento atual.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center animate-fade-in-up animate-delay-200">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Receba seu Plano Personalizado</h3>
              <p className="text-gray-600">
                Em instantes, a StudyAI monta um plano de estudos semanal, com metas diárias e os conteúdos que você precisa focar.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center animate-fade-in-up animate-delay-400">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Estude e Pratique com Simulados</h3>
              <p className="text-gray-600">
                Siga seu plano, assista às aulas recomendadas e pratique com simulados que reforçam o conteúdo estudado.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center animate-fade-in-up animate-delay-600">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Conquiste a Aprovação</h3>
              <p className="text-gray-600">
                Com um estudo focado e eficiente, você estará mais preparado e confiante para alcançar a tão sonhada vaga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O que nossos estudantes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg animate-fade-in-up">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">M</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">Mariana S.</h4>
                  <p className="text-sm text-blue-600">Aprovada em Medicina na USP</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                "A StudyAI foi essencial para minha aprovação em Medicina. O plano personalizado me ajudou a focar nas minhas maiores dificuldades e os simulados me deram a confiança que eu precisava."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg animate-fade-in-up animate-delay-200">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">J</span>
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">João P.</h4>
                  <p className="text-sm text-blue-600">Aprovado no Concurso do Banco do Brasil</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                "Passei no concurso do Banco do Brasil estudando com a StudyAI. A plataforma organizou minha rotina e me manteve motivado até o dia da prova. Recomendo demais!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 animate-fade-in-up">
            Pronto para transformar seus estudos?
          </h2>
          <p className="text-xl text-blue-100 mb-8 animate-fade-in-up animate-delay-200">
            Junte-se a milhares de estudantes que estão alcançando seus objetivos com a StudyAI.
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 group animate-fade-in-up animate-delay-400">
            Comece a estudar de graça
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-sm text-blue-100 mt-4 animate-fade-in-up animate-delay-600">
            Não é necessário cartão de crédito.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Logo and Tagline */}
            <div className="col-span-1">
              <div className="flex items-center mb-4">
                <BookOpen className="h-8 w-8 text-blue-500" />
                <span className="ml-2 text-2xl font-bold text-white">StudyAI</span>
              </div>
              <p className="text-sm text-gray-400">
                Estude de forma inteligente. Alcance seus sonhos.
              </p>
            </div>

            {/* Produto */}
            <div>
              <h3 className="text-white font-bold mb-4">Produto</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#como-funciona" className="hover:text-blue-400 transition-colors">Como Funciona</a></li>
                <li><a href="#recursos" className="hover:text-blue-400 transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Simulados</a></li>
              </ul>
            </div>

            {/* Empresa */}
            <div>
              <h3 className="text-white font-bold mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contato</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Termos de Serviço</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 StudyAI. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
