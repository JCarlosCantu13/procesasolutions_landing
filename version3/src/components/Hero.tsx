import React from 'react';
import { Zap, BarChart3, Target, TrendingUp, ArrowRight, Settings, Dna, Cpu, Database } from 'lucide-react';

const Hero: React.FC = () => {
  const valueProps = [
    { icon: Zap, text: "Automatización de procesos" },
    { icon: BarChart3, text: "Análisis de datos" },
    { icon: Target, text: "Trazabilidad operativa" },
    { icon: TrendingUp, text: "Escalabilidad" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-float-slow">
          <Settings className="w-8 h-8 text-white/60 animate-spin" style={{animationDuration: '10s'}} />
        </div>
        <div className="absolute top-40 right-20 w-14 h-14 bg-secondary-300/20 rounded-xl flex items-center justify-center animate-drift" style={{animationDelay: '2s'}}>
          <Database className="w-7 h-7 text-secondary-100/70" />
        </div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-accent-300/20 rounded-full animate-wobble" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-white/5 rounded-full animate-float-fast" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-10 right-10 w-10 h-10 bg-secondary-200/15 rounded-full flex items-center justify-center animate-orbit" style={{animationDelay: '3s'}}>
          <Dna className="w-5 h-5 text-secondary-100/70" />
        </div>
        <div className="absolute bottom-10 left-40 w-26 h-26 bg-accent-200/12 rounded-full animate-float" style={{animationDelay: '6s'}}></div>
        <div className="absolute top-1/2 right-40 w-8 h-8 bg-white/12 rounded-full flex items-center justify-center animate-drift" style={{animationDelay: '8s'}}>
          <Cpu className="w-4 h-4 text-white/70" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="block">Transformamos</span>
              <span className="block text-secondary-300">procesos,</span>
              <span className="block">potenciamos</span>
              <span className="block text-accent-300">resultados</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Acompañamos a empresas y pymes en crecimiento a escalar sus procesos 
              mediante soluciones inteligentes, accesibles y diseñadas a medida.
            </p>

            {/* Value Props */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {valueProps.map((prop, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 text-white/90 animate-fade-in"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <prop.icon className="w-6 h-6 text-secondary-300" />
                  <span className="font-medium">{prop.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contacto"
                className="bg-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-700 transition-all duration-300 hover:scale-105 flex items-center justify-center group"
              >
                Solicitar Consultoría
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#servicios"
                className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Conocer Servicios
              </a>
            </div>
          </div>

          {/* Right Column - Dashboard Mockup */}
          <div className="relative animate-slide-up" style={{animationDelay: '0.5s'}}>
            <div className="relative">
              {/* Dashboard Cards */}
              <div className="glass-effect rounded-2xl p-6 mb-4 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Eficiencia</h3>
                  <TrendingUp className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">+200%</div>
                <div className="text-blue-200 text-sm">Incremento promedio</div>
              </div>

              <div className="glass-effect rounded-2xl p-6 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Tiempo manual</h3>
                  <Target className="w-6 h-6 text-accent-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">-80%</div>
                <div className="text-blue-200 text-sm">Reducción de tiempo</div>
              </div>

              {/* Floating Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-secondary-400 rounded-full flex items-center justify-center animate-bounce-slow">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-accent-400 rounded-full flex items-center justify-center animate-pulse-slow">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;