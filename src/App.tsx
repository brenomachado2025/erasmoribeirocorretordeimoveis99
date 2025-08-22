import React from 'react';
import { ArrowRight, CheckCircle, MapPin, Phone, Mail, Instagram, Linkedin, Home, Users, TrendingUp, Shield, MessageCircle } from 'lucide-react';

function App() {
  const handleCTAClick = () => {
    window.open('https://contate.me/5512996833575', '_blank');
  };

  const values = [
    {
      icon: <Shield className="w-8 h-8 text-blue-900" />,
      emoji: "🤝",
      title: "Transparência",
      description: "Negociações claras e seguras"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-900" />,
      emoji: "📊",
      title: "Experiência",
      description: "Visão estratégica construída com anos de atuação"
    },
    {
      icon: <Home className="w-8 h-8 text-blue-900" />,
      emoji: "🏠",
      title: "Conexão",
      description: "Encontrar o imóvel ideal para cada cliente"
    },
    {
      icon: <MapPin className="w-8 h-8 text-blue-900" />,
      emoji: "🌍",
      title: "Atuação",
      description: "Especialista em São Paulo e região"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">CRECI/SP 221922</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                ERASMO RIBEIRO
                <span className="block text-2xl lg:text-3xl font-medium text-blue-200 mt-2">
                  CORRETOR DE IMÓVEIS
                </span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
                Especialista em negociações seguras e transparentes, com foco em encontrar o imóvel ideal para você.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/20 backdrop-blur-sm rounded-full"></div>
                <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white/30">
                  <img 
                    src="/369563117_1020515645774404_8589262971834842121_n.jpg" 
                    alt="Corretor de Imóveis Profissional" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center mt-8">
                  <button 
                    onClick={handleCTAClick}
                    className="group bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Saiba Mais
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Quem sou eu</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
          </div>
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl">
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Sou <strong className="text-blue-900">Corretor de Imóveis – CRECI/SP 221922</strong>, com sólida experiência no mercado imobiliário e foco em oferecer negociações seguras, transparentes e personalizadas.
            </p>
            <br />
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Formado em <strong className="text-blue-900">Engenharia Industrial Química</strong> e atuante como <strong className="text-blue-900">Engenheiro de Qualidade</strong>, desenvolvi ao longo da carreira habilidades analíticas e estratégicas que hoje aplico no setor imobiliário, garantindo aos meus clientes um atendimento diferenciado, pautado em <strong className="text-blue-900">credibilidade, confiança e resultados</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Missão e Valores</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  <div className="text-4xl mb-2">{value.emoji}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Seu próximo imóvel começa aqui.
          </h2>
          <p className="text-xl mb-10 text-blue-100">
            Entre em contato e descubra como posso ajudar você a encontrar o imóvel dos seus sonhos.
          </p>
          <button 
            onClick={handleCTAClick}
            className="group bg-white text-blue-900 px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center"
          >
            Entre em contato e agende uma visita
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-6 text-blue-400">Contato</h3>
              <div className="space-y-4">
                <a 
                  href="https://contate.me/5512996833575" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center md:justify-start text-gray-300 hover:text-white transition-colors group"
                >
                  <Phone className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                  <span>(12) 99683-3575</span>
                </a>
                <div className="flex items-center justify-center md:justify-start text-gray-300">
                  <Mail className="w-5 h-5 mr-3" />
                  <span>erasmoribeiro2@gmail.com</span>
                </div>
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-6 text-blue-400">Localização</h3>
              <div className="flex items-center justify-center md:justify-start text-gray-300">
                <MapPin className="w-5 h-5 mr-3" />
                <span>Lorena, São Paulo e região</span>
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-6 text-blue-400">Redes Sociais</h3>
              <div className="flex space-x-4 justify-center md:justify-start">
                <a 
                  href="https://instagram.com/oerasmoribeiro" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-pink-400 transition-colors transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="text-gray-300 hover:text-blue-400 transition-colors transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Corretor de Imóveis - CRECI/SP 221922. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;