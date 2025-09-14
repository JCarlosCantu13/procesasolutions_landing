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
      <div className="absolute inset-0 w-full h-full">
        {/* Subtle grid overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            filter: 'blur(0.5px)'
          }}
        />
        
        {/* Animated grid lines */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px', '0px 0px']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        {/* Floating particles distributed across section */}
        {[...Array(40)].map((_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const baseX = (col * 12.5) + Math.random() * 10;
          const baseY = (row * 20) + Math.random() * 15;
          
          return (
            <motion.div
              key={i}
              className={`absolute rounded-full ${
                i % 4 === 0 ? 'w-2 h-2 bg-green-300 opacity-50' :
                i % 4 === 1 ? 'w-1.5 h-1.5 bg-green-400 opacity-40' :
                i % 4 === 2 ? 'w-1 h-1 bg-green-500 opacity-30' :
                'w-0.5 h-0.5 bg-green-200 opacity-60'
              }`}
              style={{
                left: `${baseX}%`,
                top: `${baseY}%`
              }}
              animate={{
                x: ['-20px', '20px', '-20px'],
                y: ['-15px', '15px', '-15px'],
                scale: [0.5, 1, 0.5],
                rotate: [0, 360],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: Math.random() * 8 + 12,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          );
        })}
        
        {/* Vertical floating particles along the sides */}
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={`side-${i}`}
            className="absolute w-1 h-1 bg-green-400/40 rounded-full"
            style={{
              left: i % 2 === 0 ? `${5 + Math.random() * 10}%` : `${85 + Math.random() * 10}%`,
              top: `${(i * 6) + Math.random() * 5}%`
            }}
            animate={{
              y: ['-30px', '30px', '-30px'],
              x: ['-10px', '10px', '-10px'],
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: Math.random() * 6 + 8,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {/* Center area particles around timeline */}
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={`center-${i}`}
            className="absolute w-1.5 h-1.5 bg-green-300/30 rounded-full blur-sm"
            style={{
              left: `${40 + Math.random() * 20}%`,
              top: `${(i * 4) + Math.random() * 3}%`
            }}
            animate={{
              x: ['-25px', '25px', '-25px'],
              y: ['-20px', '20px', '-20px'],
              scale: [0.5, 1.2, 0.5],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "linear"
            }}
          />
        ))}
        
        {/* Fast twinkling micro particles spread across */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`twinkle-${i}`}
            className="absolute w-px h-px bg-green-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 3, 0]
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Meteor particles with explosion effect */}
        {[...Array(3)].map((_, i) => {
          // Posiciones que cubren toda la pantalla
          const meteorPaths = [
            { startX: '0%', startY: '10%', endX: '100%', endY: '80%' },
            { startX: '100%', startY: '20%', endX: '0%', endY: '90%' },
            { startX: '20%', startY: '0%', endX: '80%', endY: '100%' }
          ];
          
          const path = meteorPaths[i];
          
          return (
            <motion.div key={`meteor-${i}`} className="absolute inset-0">
              {/* Meteor body */}
              <motion.div
                className="absolute w-2 h-2 bg-green-400 rounded-full z-20"
                style={{
                  boxShadow: '0 0 4px rgba(34, 197, 94, 0.4)'
                }}
                animate={{
                  left: [path.startX, path.endX],
                  top: [path.startY, path.endY],
                  scale: [0.5, 1.2, 0.8, 0],
                  opacity: [0, 0.8, 0.8, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 5 + 2,
                  ease: "easeInOut"
                }}
              />
              
              {/* Meteor trail - improved */}
              <motion.div
                className="absolute w-0.5 bg-green-400 rounded-full z-10"
                style={{
                  height: '12px',
                  background: 'linear-gradient(to top, rgba(34, 197, 94, 0.5), rgba(34, 197, 94, 0.2), transparent)',
                  transformOrigin: 'bottom center',
                  filter: 'blur(0.5px)'
                }}
                animate={{
                  left: [path.startX, path.endX],
                  top: [path.startY, path.endY],
                  scaleY: [0, 1, 0.8, 0],
                  opacity: [0, 0.5, 0.3, 0],
                  rotate: i === 0 ? [0, 25] : i === 1 ? [0, -25] : [0, 15]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 5 + 2,
                  ease: "easeInOut"
                }}
              />
              
            </motion.div>
          );
        })}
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
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-600/30 rounded-full z-0">
            <motion.div
              className="w-full bg-gradient-to-b from-green-500 to-green-600 rounded-full z-0 relative overflow-hidden"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              {/* Animated light pulse moving up and down */}
              <motion.div
                className="absolute w-full h-8 bg-gradient-to-b from-transparent via-green-300 to-transparent opacity-70"
                animate={{
                  y: ['-100%', '100%', '-100%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Glowing particles along the line */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute rounded-full left-1/2 transform -translate-x-1/2 ${
                    i % 3 === 0 ? 'w-3 h-3 bg-green-200' : 
                    i % 3 === 1 ? 'w-2 h-2 bg-green-300' : 
                    'w-1.5 h-1.5 bg-green-400'
                  }`}
                  initial={{ y: '100%', opacity: 0, scale: 0 }}
                  animate={{
                    y: ['-10%', '110%'],
                    opacity: [0, 0.8, 1, 0.8, 0],
                    scale: [0, 1, 1.2, 1, 0]
                  }}
                  transition={{
                    duration: i % 2 === 0 ? 3.5 : 5,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeInOut"
                  }}
                />
              ))}
              
              {/* Additional floating particles */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`float-${i}`}
                  className="absolute w-1 h-1 bg-green-300 rounded-full opacity-60"
                  style={{
                    left: `${45 + (i % 3) * 5}%`,
                  }}
                  animate={{
                    y: ['-5%', '105%'],
                    x: ['-10px', '10px', '-10px'],
                    opacity: [0, 0.6, 0.8, 0.6, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: i * 0.7,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </motion.div>
            
            {/* Glow effect around the line */}
            <div className="absolute inset-0 w-3 h-full bg-green-500/20 rounded-full blur-sm left-1/2 transform -translate-x-1/2 animate-pulse" />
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
                    isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  {/* Content */}
                  <div className={`
                    w-full pl-20 md:w-5/12 md:pl-0 
                    ${isEven ? 'md:text-left md:pl-8' : 'md:text-right md:pr-8'}
                  `}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20"
                    >
                      <div className={`flex items-center mb-4 ${
                        isEven ? 'justify-start md:justify-start' : 'justify-start md:justify-end'
                      }`}>
                        <span className={`text-green-400 text-sm font-bold ${
                          isEven ? 'mr-3' : 'mr-3 md:ml-4 md:mr-0 md:order-2'
                        }`}>{step.number}</span>
                        <div className={`w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center ${
                          isEven ? '' : 'md:order-1'
                        }`}>
                          <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white" />
                        </div>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-gray-300 leading-relaxed text-sm md:text-base">{step.description}</p>
                    </motion.div>
                  </div>

                  {/* Empty space for layout - Desktop only */}
                  <div className="hidden md:block w-2/12" />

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
