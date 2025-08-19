import React from 'react';
import { CheckCircle, Star, Zap, TrendingUp } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Services: React.FC = () => {
  const { isDarkMode } = useTheme();

  const services = [
    {
      title: "DIGITAL START",
      subtitle: "Optimización Básica",
      popular: false,
      icon: Zap,
      features: [
        "Diagnóstico de procesos clave",
        "Herramientas básicas (CRM, Google Workspace)",
        "Automatización simple (hasta 3 flujos)",
        "Capacitación básica",
        "Manual de procesos inicial"
      ]
    },
    {
      title: "PROCESS BOOST",
      subtitle: "Escalabilidad Operativa",
      popular: true,
      icon: TrendingUp,
      features: [
        "Análisis detallado de procesos",
        "Automatización de flujos internos",
        "Dashboard de control (Power BI)",
        "Integración de sistemas",
        "Capacitación completa"
      ]
    },
    {
      title: "SCALE PRO",
      subtitle: "Transformación Integral",
      popular: false,
      icon: Star,
      features: [
        "Arquitectura digital escalable",
        "Implementación de ERP",
        "Automatización avanzada (5+ procesos)",
        "Dashboards en tiempo real",
        "Soporte mensual incluido"
      ]
    }
  ];

  return (
    <section id="servicios" className={`py-20 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
            Nuestros Servicios
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Soluciones diseñadas para cada etapa de crecimiento
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 shadow-lg card-hover transition-colors duration-300 ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              } ${
                service.popular 
                  ? 'ring-2 ring-accent-500 transform scale-105' 
                  : ''
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Más Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                service.popular 
                  ? 'gradient-accent' 
                  : 'gradient-bg'
              }`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                {service.title}
              </h3>
              <p className={`text-lg mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {service.subtitle}
              </p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                service.popular
                  ? 'bg-accent-600 text-white hover:bg-accent-700 hover:scale-105'
                  : 'bg-primary-600 text-white hover:bg-primary-700 hover:scale-105'
              }`}>
                Solicitar Información
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className={`rounded-2xl p-8 shadow-lg max-w-4xl mx-auto transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
              ¿En qué nos enfocamos?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🕐</span>
                </div>
                <div className="text-left">
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                    Procesos lentos y desorganizados
                  </h4>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Transformamos procesos manuales en flujos digitales eficientes
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">👁️</span>
                </div>
                <div className="text-left">
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                    Falta de visibilidad
                  </h4>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Proporcionamos control total sobre las operaciones diarias
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📊</span>
                </div>
                <div className="text-left">
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                    Decisiones basadas en datos
                  </h4>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Aseguramos que cada decisión esté respaldada por datos reales
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🔄</span>
                </div>
                <div className="text-left">
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                    Tareas repetitivas
                  </h4>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Automatizamos para rentabilizar el tiempo perdido
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;