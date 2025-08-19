import React, { useState } from 'react';
import { CheckCircle, Send, Star, TrendingUp, Shield, Award, Settings, Dna, Database, Cpu } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    servicio: '',
    desafio: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const benefits = [
    "Consultoría inicial gratuita",
    "Diagnóstico personalizado",
    "Propuesta de implementación por etapas",
    "Seguimiento post-implementación"
  ];

  const guarantees = [
    "Mayor productividad y eficiencia operativa",
    "Decisiones estratégicas respaldadas por datos",
    "Escalabilidad sin necesidad de crecer en estructura",
    "Visibilidad completa de punta a punta del negocio"
  ];

  return (
    <section id="contacto" className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-14 h-14 bg-white/8 rounded-full flex items-center justify-center animate-float-slow">
          <Settings className="w-7 h-7 text-white/50 animate-spin" style={{animationDuration: '12s'}} />
        </div>
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-secondary-300/15 rounded-xl flex items-center justify-center animate-drift" style={{animationDelay: '2s'}}>
          <Database className="w-6 h-6 text-secondary-200/70" />
        </div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-accent-300/10 rounded-full animate-wobble" style={{animationDelay: '4s'}}></div>
        <div className="absolute top-10 right-1/3 w-28 h-28 bg-primary-300/8 rounded-full animate-orbit" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/2 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center animate-float-fast" style={{animationDelay: '5s'}}>
          <Dna className="w-4 h-4 text-white/60" />
        </div>
        <div className="absolute top-3/4 left-10 w-6 h-6 bg-secondary-400/20 rounded-full flex items-center justify-center animate-drift" style={{animationDelay: '7s'}}>
          <Cpu className="w-3 h-3 text-secondary-100/70" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Contáctanos para una consultoría personalizada y descubre cómo podemos 
            optimizar tus procesos y potenciar tus resultados.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Benefits and Guarantees */}
          <div className="space-y-8">
            {/* Benefits */}
            <div className="glass-effect rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Star className="w-8 h-8 text-yellow-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">
                  Beneficios incluidos:
                </h3>
              </div>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
                    <span className="text-blue-100">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guarantees */}
            <div className="glass-effect rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-emerald-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">
                  ¿Qué garantizamos?
                </h3>
              </div>
              <div className="space-y-4">
                {guarantees.map((guarantee, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-accent-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    <span className="text-blue-100">{guarantee}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect rounded-xl p-6 text-center">
                <TrendingUp className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">200%</div>
                <div className="text-blue-200 text-sm">Eficiencia</div>
              </div>
              <div className="glass-effect rounded-xl p-6 text-center">
                <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">-80%</div>
                <div className="text-blue-200 text-sm">Tiempo manual</div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-primary-900 mb-6">
              Formulario de Contacto
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Tu nombre completo"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="tu@empresa.com"
                />
              </div>

              {/* Company */}
              <div>
                <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                  Empresa *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  required
                  value={formData.empresa}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Nombre de tu empresa"
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="servicio" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de servicio de interés
                </label>
                <select
                  id="servicio"
                  name="servicio"
                  value={formData.servicio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                >
                  <option value="">Seleccionar servicio</option>
                  <option value="digital-start">Digital Start - Optimización Básica</option>
                  <option value="process-boost">Process Boost - Escalabilidad Operativa</option>
                  <option value="scale-pro">Scale Pro - Transformación Integral</option>
                  <option value="consultoria">Consultoría personalizada</option>
                </select>
              </div>

              {/* Challenge */}
              <div>
                <label htmlFor="desafio" className="block text-sm font-medium text-gray-700 mb-2">
                  Describe tu desafío actual (opcional)
                </label>
                <textarea
                  id="desafio"
                  name="desafio"
                  rows={4}
                  value={formData.desafio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  placeholder="Cuéntanos sobre los principales desafíos que enfrenta tu empresa..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-accent-600 to-accent-500 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-accent-700 hover:to-accent-600 transition-all duration-300 hover:scale-105 flex items-center justify-center group"
              >
                Solicitar Consultoría Gratuita
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;