import React from 'react'
import { motion } from 'framer-motion'
import { Database, BarChart3, Shield, Brain } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Database,
      title: 'ZKALO',
      subtitle: 'Calidad de Datos',
      description: 'Plataforma integral de calidad de datos con IA Agéntica que automatiza la detección, corrección y prevención de inconsistencias en tiempo real.',
      features: ['Validación automática', 'Limpieza inteligente', 'Monitoreo continuo', 'Reportes detallados']
    },
    {
      icon: BarChart3,
      title: 'KREXKO',
      subtitle: 'Analytics Avanzado',
      description: 'Suite de analytics empresarial potenciada por IA Agéntica que transforma datos complejos en insights accionables y decisiones estratégicas.',
      features: ['Dashboards interactivos', 'Análisis predictivo', 'Alertas inteligentes', 'Visualizaciones avanzadas']
    },
    {
      icon: Shield,
      title: 'DATIXK',
      subtitle: 'Trazabilidad Total',
      description: 'Sistema de trazabilidad end-to-end con IA Agéntica que garantiza la transparencia y control total de procesos empresariales críticos.',
      features: ['Seguimiento en tiempo real', 'Auditoría completa', 'Compliance automático', 'Integración total']
    },
    {
      icon: Brain,
      title: 'STRATIXK',
      subtitle: 'Inteligencia Estratégica',
      description: 'Plataforma de inteligencia empresarial con IA Agéntica que optimiza la toma de decisiones estratégicas basadas en datos.',
      features: ['Análisis estratégico', 'Predicciones avanzadas', 'Optimización automática', 'Insights accionables']
    }
  ]

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Portfolio de <span className="text-green-600">Soluciones</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones especializadas potenciadas por IA Agéntica que transforman la gestión de datos 
            y optimizan procesos empresariales de manera inteligente y automatizada.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    <p className="text-green-600 font-semibold">{service.subtitle}</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                      className="flex items-center"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                >
                  Conocer más
                </motion.button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
