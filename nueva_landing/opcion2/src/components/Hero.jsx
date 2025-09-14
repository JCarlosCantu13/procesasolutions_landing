import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Database, Activity } from 'lucide-react'

const Hero = () => {
  const [dashboardData, setDashboardData] = useState({
    roi: 247,
    precision: 98.5,
    registros: 15420,
    calidad: 94,
    eventos: 1247
  })

  const [activityLog, setActivityLog] = useState([
    { id: 1, text: 'Nuevo registro procesado', time: 2, color: 'text-green-400' },
    { id: 2, text: 'Validación completada', time: 5, color: 'text-blue-400' },
    { id: 3, text: 'Análisis en progreso', time: 8, color: 'text-yellow-400' }
  ])

  // Animate dashboard values
  useEffect(() => {
    const interval = setInterval(() => {
      setDashboardData(prev => ({
        roi: prev.roi + Math.floor(Math.random() * 10 - 5),
        precision: Math.max(95, Math.min(99.9, prev.precision + (Math.random() * 0.4 - 0.2))),
        registros: prev.registros + Math.floor(Math.random() * 50),
        calidad: Math.max(90, Math.min(99, prev.calidad + Math.floor(Math.random() * 3 - 1))),
        eventos: prev.eventos + Math.floor(Math.random() * 20)
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Animate activity log
  useEffect(() => {
    const activities = [
      'Nuevo registro procesado',
      'Validación completada', 
      'Análisis en progreso',
      'Reporte generado',
      'Datos sincronizados',
      'Calidad verificada'
    ]
    
    const colors = ['text-green-400', 'text-blue-400', 'text-yellow-400', 'text-purple-400']
    
    const interval = setInterval(() => {
      const newActivity = {
        id: Date.now(),
        text: activities[Math.floor(Math.random() * activities.length)],
        time: Math.floor(Math.random() * 10) + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      }
      
      setActivityLog(prev => [newActivity, ...prev.slice(0, 2)])
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const chartBars = [
    { height: 85, delay: 0.2 },
    { height: 92, delay: 0.4 },
    { height: 78, delay: 0.6 },
    { height: 95, delay: 0.8 },
    { height: 88, delay: 1.0 },
    { height: 90, delay: 1.2 }
  ]

  return (
    <section id="inicio" className="relative min-h-screen gradient-bg overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary-400 rounded-full opacity-30"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight 
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}

        {/* Network connections */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0" />
              <stop offset="50%" stopColor="#22c55e" stopOpacity="1" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[...Array(8)].map((_, i) => (
            <motion.line
              key={i}
              x1={Math.random() * 100 + "%"}
              y1={Math.random() * 100 + "%"}
              x2={Math.random() * 100 + "%"}
              y2={Math.random() * 100 + "%"}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-12">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6"
            >
              <Database className="w-4 h-4 mr-2" />
              Transformamos datos en decisiones
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Transformamos procesos,{' '}
              <span className="text-gradient">potenciamos resultados</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Ayudamos a empresas a crecer ordenando su operación con soluciones de 
              análisis de datos, calidad de datos y trazabilidad empresarial.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-600 transition-colors flex items-center justify-center"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Comenzar ahora
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
              >
                Ver demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="grid grid-cols-3 gap-8 mt-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">+500</div>
                <div className="text-gray-400 text-sm">Proyectos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">98%</div>
                <div className="text-gray-400 text-sm">Satisfacción</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-400">24/7</div>
                <div className="text-gray-400 text-sm">Soporte</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white text-xl font-semibold">Analytics Dashboard</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm">En vivo</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">ROI</span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <motion.div
                    key={dashboardData.roi}
                    initial={{ scale: 1.2, color: '#22c55e' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-2xl font-bold text-white mt-2"
                  >
                    {dashboardData.roi}%
                  </motion.div>
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">Precisión</span>
                    <BarChart3 className="w-4 h-4 text-blue-400" />
                  </div>
                  <motion.div
                    key={dashboardData.precision}
                    initial={{ scale: 1.2, color: '#3b82f6' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-2xl font-bold text-white mt-2"
                  >
                    {dashboardData.precision.toFixed(1)}%
                  </motion.div>
                </div>
              </div>

              {/* Chart */}
              <div className="mb-6">
                <h4 className="text-white text-sm font-medium mb-3">Rendimiento</h4>
                <div className="flex items-end space-x-2 h-24">
                  {chartBars.map((bar, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.height}%` }}
                      transition={{ delay: bar.delay, duration: 0.5 }}
                      className="bg-gradient-to-t from-primary-600 to-primary-400 rounded-t flex-1 min-w-0"
                    />
                  ))}
                </div>
              </div>

              {/* Counters */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <motion.div
                    key={dashboardData.registros}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-lg font-bold text-white"
                  >
                    {dashboardData.registros.toLocaleString()}
                  </motion.div>
                  <div className="text-xs text-gray-400">Registros</div>
                </div>
                <div className="text-center">
                  <motion.div
                    key={dashboardData.calidad}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-lg font-bold text-white"
                  >
                    {dashboardData.calidad}%
                  </motion.div>
                  <div className="text-xs text-gray-400">Calidad</div>
                </div>
                <div className="text-center">
                  <motion.div
                    key={dashboardData.eventos}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-lg font-bold text-white"
                  >
                    {dashboardData.eventos}
                  </motion.div>
                  <div className="text-xs text-gray-400">Eventos</div>
                </div>
              </div>

              {/* Activity Log */}
              <div>
                <h4 className="text-white text-sm font-medium mb-3 flex items-center">
                  <Activity className="w-4 h-4 mr-2" />
                  Actividad Reciente
                </h4>
                <div className="space-y-2">
                  {activityLog.map((activity) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className={activity.color}>{activity.text}</span>
                      <span className="text-gray-400">hace {activity.time}s</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
