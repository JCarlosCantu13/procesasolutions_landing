import React from 'react';
import { ArrowRight, Zap, BarChart3, Database, Settings, Brain, Shield, TrendingUp } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Products: React.FC = () => {
  const { isDarkMode } = useTheme();

  const products = [
    {
      name: "ZKALO.COM",
      title: "Automatización y Escalabilidad",
      description: "Plataforma especializada en optimización de procesos y automatización inteligente",
      icon: Zap,
      color: "from-primary-600 to-secondary-500",
      features: [
        "Optimización de tareas repetitivas",
        "Gestión integrada de sistemas",
        "Gestión de proyectos con IA",
        "Automatización de marketing",
        "Plataformas colaborativas"
      ]
    },
    {
      name: "KREXKO.COM",
      title: "Analytics y Data Quality",
      description: "Soluciones avanzadas de análisis de datos y visualización empresarial",
      icon: BarChart3,
      color: "from-secondary-600 to-primary-500",
      features: [
        "Análisis de datos y visualización",
        "Dashboards complejos (Power BI)",
        "Reportes programados",
        "Alertas inteligentes",
        "Recomendaciones automáticas"
      ]
    },
    {
      name: "DATIXK.COM",
      title: "Trazabilidad y Datos",
      description: "Gestión integral de datos con enfoque en calidad y trazabilidad",
      icon: Database,
      color: "from-accent-600 to-accent-400",
      features: [
        "Limpieza y depuración de datos",
        "Arquitectura de datos",
        "Base de datos centralizada",
        "Gobierno de datos",
        "Mantenimiento y backups"
      ]
    }
  ];

  return (
    <section id="productos" className={`py-20 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
            Nuestros Productos
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Plataformas especializadas para cada necesidad
          </p>
        </div>

        {/* Products Grid */}
        <div className="space-y-12">
          {products.map((product, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${product.color} flex items-center justify-center mr-4`}>
                    <product.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-primary-900'}`}>
                      {product.name}
                    </h3>
                    <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {product.title}
                    </p>
                  </div>
                </div>

                <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                  {product.description}
                </p>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <ArrowRight className="w-5 h-5 text-secondary-500 mr-3 flex-shrink-0" />
                      <span className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className={`bg-gradient-to-r ${product.color} text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center group`}>
                  Conocer más
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Visual */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="relative">
                  {/* Main Card */}
                  <div className={`bg-gradient-to-br ${product.color} rounded-2xl p-8 text-white transform hover:scale-105 transition-transform duration-300`}>
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-2xl font-bold">{product.name}</h4>
                      <product.icon className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-4">
                      {/* Mock dashboard elements */}
                      <div className="bg-white/20 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm opacity-80">Performance</span>
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div className="text-2xl font-bold">98.5%</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/20 rounded-lg p-3">
                          <Settings className="w-6 h-6 mb-2" />
                          <div className="text-sm">Automatización</div>
                        </div>
                        <div className="bg-white/20 rounded-lg p-3">
                          <Brain className="w-6 h-6 mb-2" />
                          <div className="text-sm">IA Integrada</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-float-fast">
                    <Shield className="w-6 h-6 text-primary-600" />
                  </div>
                  
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary-100 rounded-full shadow-lg flex items-center justify-center animate-wobble">
                    <Database className="w-6 h-6 text-secondary-600" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              ¿Listo para escalar tu negocio?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Descubre cómo nuestras plataformas pueden transformar tu empresa
            </p>
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 flex items-center mx-auto group">
              Solicitar Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;