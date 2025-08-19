import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold text-dark mb-6">¿Listo para transformar tu negocio?</h2>
                        <p className="text-xl text-gray-600 mb-8">
                            Contáctanos para una consultoría personalizada y descubre cómo podemos 
                            optimizar tus procesos y potenciar tus resultados.
                        </p>
                        
                        <div className="space-y-6">
                            {[
                                'Consultoría inicial gratuita',
                                'Diagnóstico personalizado',
                                'Propuesta de implementación por etapas',
                                'Seguimiento post-implementación'
                            ].map((item, index) => (
                                <div key={index} className="flex items-center">
                                    <CheckCircle className="text-secondary mr-4 text-xl flex-shrink-0" />
                                    <span className="text-lg">{item}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-8 p-6 gradient-blue rounded-lg text-white">
                            <h3 className="font-bold mb-2">¿Qué garantizamos?</h3>
                            <ul className="space-y-2 text-sm">
                                <li>• Mayor productividad y eficiencia operativa</li>
                                <li>• Decisiones estratégicas respaldadas por datos</li>
                                <li>• Escalabilidad sin necesidad de crecer en estructura</li>
                                <li>• Visibilidad completa de punta a punta del negocio</li>
                            </ul>
                        </div>
                    </motion.div>
                    
                    <motion.div
                        className="bg-light rounded-2xl p-8 shadow-lg border border-gray-200"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nombre completo</label>
                                <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Empresa</label>
                                <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de servicio de interés</label>
                                <select required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                                    <option value="">Selecciona un servicio</option>
                                    <option value="digital-start">Digital Start - Optimización Básica</option>
                                    <option value="process-boost">Process Boost - Escalabilidad Operativa</option>
                                    <option value="scale-pro">Scale Pro - Transformación Integral</option>
                                    <option value="consultoria">Consultoría personalizada</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Describe tu desafío actual</label>
                                <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Cuéntanos sobre los procesos que necesitas optimizar..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                                Solicitar Consultoría Gratuita
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
