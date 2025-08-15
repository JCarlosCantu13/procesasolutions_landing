import React, { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'

const DashboardMockup: React.FC = () => {
  const controls = useAnimation()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
      controls.start('visible')
    }, 1000)

    return () => clearTimeout(timer)
  }, [controls])

  const chartData = [
    { height: 64, color: 'bg-gradient-to-t from-primary to-secondary', delay: 0.2 },
    { height: 80, color: 'bg-gradient-to-t from-accent to-accent-light', delay: 0.4 },
    { height: 48, color: 'bg-gradient-to-t from-primary to-secondary', delay: 0.6 },
    { height: 96, color: 'bg-gradient-to-t from-accent to-accent-light', delay: 0.8 },
    { height: 72, color: 'bg-gradient-to-t from-primary to-secondary', delay: 1.0 }
  ]

  const pulsingDots = [
    { color: 'bg-accent', delay: 0 },
    { color: 'bg-accent-light', delay: 0.5 },
    { color: 'bg-secondary', delay: 1.0 }
  ]

  return (
    <motion.div
      className="glass-effect rounded-2xl p-6 max-w-md mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header */}
      <motion.div
        className="bg-white/10 rounded-lg p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <div className="flex items-center space-x-2 mb-4">
          {pulsingDots.map((dot, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 ${dot.color} rounded-full`}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: dot.delay,
                ease: "easeInOut"
              }}
            />
          ))}
          <motion.div
            className="flex-1 h-2 bg-white/20 rounded ml-4"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-secondary to-accent rounded"
              initial={{ width: '0%' }}
              animate={{ width: '75%' }}
              transition={{ delay: 1.2, duration: 1.5 }}
            />
          </motion.div>
        </div>

        {/* Animated Chart */}
        <div className="flex items-end justify-between h-24 space-x-2">
          {chartData.map((bar, index) => (
            <motion.div
              key={index}
              className={`flex-1 rounded-t ${bar.color} origin-bottom shadow-lg`}
              style={{ height: `${bar.height}px` }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={isVisible ? { scaleY: 1, opacity: 1 } : {}}
              transition={{
                duration: 0.8,
                delay: bar.delay,
                ease: [0.6, -0.05, 0.01, 0.99]
              }}
              whileHover={{
                scaleY: 1.1,
                transition: { duration: 0.2 }
              }}
            >
              {/* Glow effect */}
              <motion.div
                className="w-full h-full rounded-t"
                animate={{
                  boxShadow: [
                    '0 0 0 rgba(59, 130, 246, 0)',
                    '0 0 20px rgba(59, 130, 246, 0.5)',
                    '0 0 0 rgba(59, 130, 246, 0)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: bar.delay
                }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          whileHover={{
            scale: 1.05,
            backgroundColor: "rgba(255, 255, 255, 0.15)"
          }}
        >
          <motion.div
            className="text-2xl font-bold text-accent-light mb-1"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 2
            }}
          >
            +200%
          </motion.div>
          <div className="text-sm text-white/80">Eficiencia</div>
          
          {/* Animated percentage bar */}
          <motion.div
            className="w-full h-1 bg-white/20 rounded mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            <motion.div
              className="h-full bg-accent-light rounded"
              initial={{ width: '0%' }}
              animate={{ width: '85%' }}
              transition={{ delay: 2.4, duration: 1.5, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="bg-white/10 rounded-lg p-4 text-center backdrop-blur-sm"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
          whileHover={{
            scale: 1.05,
            backgroundColor: "rgba(255, 255, 255, 0.15)"
          }}
        >
          <motion.div
            className="text-2xl font-bold text-accent-light mb-1"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 2.3
            }}
          >
            -80%
          </motion.div>
          <div className="text-sm text-white/80">Tiempo manual</div>
          
          {/* Animated percentage bar */}
          <motion.div
            className="w-full h-1 bg-white/20 rounded mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            <motion.div
              className="h-full bg-secondary rounded"
              initial={{ width: '0%' }}
              animate={{ width: '70%' }}
              transition={{ delay: 2.7, duration: 1.5, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Data Points */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/40 rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + Math.sin(i) * 20}%`
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.4, 1, 0.4],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3
          }}
        />
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.path
          d="M 50 80 Q 150 40 250 100"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 3, duration: 2 }}
        />
        <motion.path
          d="M 80 120 Q 180 80 280 140"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 3.5, duration: 2 }}
        />
      </svg>
    </motion.div>
  )
}

export default DashboardMockup
