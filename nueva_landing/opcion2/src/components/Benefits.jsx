import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Target, Brain, TrendingUp, Users } from 'lucide-react'

const Benefits = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Escalabilidad Operativa',
      description: 'Transformamos procesos en operaciones escalables para que tu empresa pueda crecer sin colapsar.'
    },
    {
      icon: Shield,
      title: 'Calidad y Trazabilidad',
      description: 'Garantizamos la calidad de tus datos y trazamos el recorrido de cada información para total transparencia.'
    },
    {
      icon: Brain,
      title: 'IA Agéntica y Control',
      description: 'Convertimos datos sueltos en decisiones inteligentes con IA Agéntica, visión completa y control automatizado de tu negocio.'
    },
    {
      icon: Users,
      title: 'Enfoque Empresarial',
      description: 'Equipo técnico con visión de negocio, experiencia multisectorial y soluciones modulares escalables.'
    }
  ]

  return (
    <section id="beneficios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            ¿Por qué nos <span className="text-green-600">eligen?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestro equipo combina experiencia en analytics, procesos, IA Agéntica y tecnología 
            aplicada al negocio. Enfoque empresarial con implementación ágil y soluciones escalables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Benefits
