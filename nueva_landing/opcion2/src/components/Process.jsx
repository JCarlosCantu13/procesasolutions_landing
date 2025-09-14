import React from 'react'
import { motion } from 'framer-motion'
import { Search, Lightbulb, Code, TestTube, Rocket } from 'lucide-react'

const Process = () => {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Diagnosticamos',
      description: 'Analizamos tu operación actual para identificar oportunidades de mejora y optimización.'
    },
    {
      icon: Lightbulb,
      number: '02',
      title: 'Proponemos',
      description: 'Diseñamos soluciones personalizadas que se adapten perfectamente a tus necesidades específicas.'
    },
    {
      icon: Code,
      number: '03',
      title: 'Desarrollamos',
      description: 'Implementamos las soluciones utilizando las mejores prácticas y tecnologías de vanguardia.'
    },
    {
      icon: TestTube,
      number: '04',
      title: 'Testeamos',
      description: 'Realizamos pruebas exhaustivas para garantizar la calidad y funcionamiento óptimo.'
    },
    {
      icon: Rocket,
      number: '05',
      title: 'Implementamos',
      description: 'Desplegamos la solución y te acompañamos en el proceso de adopción y optimización.'
    }
  ]

  return (
    <section id="proceso" className="py-20 gradient-bg relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-40"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight 
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Cómo <span className="text-green-400">Trabajamos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nuestro proceso end-to-end garantiza resultados excepcionales en cada proyecto.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Progress Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-600/30 rounded-full">
            <motion.div
              className="w-full bg-gradient-to-b from-green-500 to-green-600 rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          {/* Progress Line - Mobile */}
          <div className="md:hidden absolute left-8 top-0 w-1 h-full bg-green-600/30 rounded-full">
            <motion.div
              className="w-full bg-gradient-to-b from-green-500 to-green-600 rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-8 md:space-y-16">
            {steps.map((step, index) => {
              const IconComponent = step.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`flex items-center ${
                    // Mobile: always left-aligned, Desktop: alternating
                    'md:' + (isEven ? 'flex-row' : 'flex-row-reverse')
                  }`}
                >
                  {/* Content */}
                  <div className={`
                    w-full pl-20 md:w-5/12 md:pl-0 
                    ${isEven ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}
                  `}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20"
                    >
                      <div className={`flex items-center mb-4 ${
                        isEven ? 'justify-start md:justify-end' : 'justify-start'
                      }`}>
                        <span className="text-green-400 text-sm font-bold mr-3">{step.number}</span>
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center">
                          <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white" />
                        </div>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-gray-300 leading-relaxed text-sm md:text-base">{step.description}</p>
                    </motion.div>
                  </div>

                  {/* Center Circle - Desktop only */}
                  <div className="hidden md:block w-2/12 flex justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                      className="w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg"
                    />
                  </div>

                  {/* Timeline Circle - Mobile */}
                  <div className="md:hidden absolute left-6 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg z-10">
                  </div>

                  {/* Empty space for alternating layout - Desktop only */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process
