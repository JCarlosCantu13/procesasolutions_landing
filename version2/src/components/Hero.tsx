import { motion } from 'framer-motion'
import { BarChart, Zap, Target, TrendingUp } from 'lucide-react'

const Hero = () => {
    const valueProps = [
        { icon: Zap, text: 'Automatización de procesos' },
        { icon: BarChart, text: 'Análisis de datos' },
        { icon: Target, text: 'Trazabilidad operativa' },
        { icon: TrendingUp, text: 'Escalabilidad' },
    ]

    const chartBars = [
        { color: 'blue', height: 'h-16' },
        { color: 'red', height: 'h-20' },
        { color: 'blue', height: 'h-12' },
        { color: 'red', height: 'h-24' },
        { color: 'blue', height: 'h-18' },
    ]

    return (
        <section id="home" className="gradient-bg text-white pt-20 pb-16 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="space-y-8">
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            <span className="gradient-text">Transformamos procesos,</span><br />
                            potenciamos resultados
                        </h1>
                        <p className="text-xl text-white/90 leading-relaxed">
                            Acompañamos a empresas y pymes en crecimiento a escalar sus procesos mediante 
                            soluciones inteligentes, accesibles y diseñadas a medida.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8">
                            {valueProps.map((prop, index) => (
                                <motion.div 
                                    key={index}
                                    className="glass-effect rounded-lg p-4 flex items-center gap-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                >
                                    <prop.icon className="text-accent-light" size={24} />
                                    <span className="text-sm text-white/90">{prop.text}</span>
                                </motion.div>
                            ))}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="#contact" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center">
                                Solicitar Consultoría
                            </a>
                            <a href="#services" className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors text-center">
                                Conocer Servicios
                            </a>
                        </div>
                    </div>
                    
                    <motion.div 
                        className="glass-effect rounded-2xl p-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div className="bg-white/10 rounded-lg p-4 mb-4">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                                <div className="w-3 h-3 bg-accent-light rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                                <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                            </div>
                            <div className="grid grid-cols-5 gap-2 h-24 items-end">
                                {chartBars.map((bar, index) => (
                                     <motion.div 
                                        key={index}
                                        className={`chart-bar-${bar.color} rounded ${bar.height}`}
                                        initial={{ scaleY: 0, opacity: 0 }}
                                        animate={{ scaleY: 1, opacity: 1 }}
                                        transition={{ duration: 0.8, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                                        style={{ transformOrigin: 'bottom' }}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 rounded-lg p-4 text-center">
                                <div className="text-2xl font-bold text-accent-light">+200%</div>
                                <div className="text-sm text-white/80">Eficiencia</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-4 text-center">
                                <div className="text-2xl font-bold text-accent-light">-80%</div>
                                <div className="text-sm text-white/80">Tiempo manual</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
