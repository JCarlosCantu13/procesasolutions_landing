import { motion } from 'framer-motion'
import { Rocket, Cog, Crown } from 'lucide-react'

const services = [
    {
        icon: Rocket,
        title: 'DIGITAL START',
        subtitle: 'Optimización Básica',
        features: [
            'Diagnóstico de procesos clave',
            'Herramientas básicas (CRM, Google Workspace)',
            'Automatización simple (hasta 3 flujos)',
            'Capacitación básica',
            'Manual de procesos inicial',
        ],
        theme: 'primary',
    },
    {
        icon: Cog,
        title: 'PROCESS BOOST',
        subtitle: 'Escalabilidad Operativa',
        features: [
            'Análisis detallado de procesos',
            'Automatización de flujos internos',
            'Dashboard de control (Power BI)',
            'Integración de sistemas',
            'Capacitación completa',
        ],
        theme: 'accent',
        popular: true,
    },
    {
        icon: Crown,
        title: 'SCALE PRO',
        subtitle: 'Transformación Integral',
        features: [
            'Arquitectura digital escalable',
            'Implementación de ERP',
            'Automatización avanzada (5+ procesos)',
            'Dashboards en tiempo real',
            'Soporte mensual incluido',
        ],
        theme: 'secondary',
    },
]

const Services = () => {
    const getThemeClasses = (theme: string) => {
        switch (theme) {
            case 'primary':
                return {
                    border: 'border-primary/20',
                    iconBg: 'bg-primary/10',
                    iconColor: 'text-primary',
                    buttonBg: 'bg-primary',
                    buttonHover: 'hover:bg-primary/90',
                    subtitleColor: 'text-primary'
                }
            case 'accent':
                return {
                    border: 'border-accent',
                    iconBg: 'bg-accent/10',
                    iconColor: 'text-accent',
                    buttonBg: 'bg-accent',
                    buttonHover: 'hover:bg-accent/90',
                    subtitleColor: 'text-accent'
                }
            case 'secondary':
                return {
                    border: 'border-secondary/20',
                    iconBg: 'bg-secondary/10',
                    iconColor: 'text-secondary',
                    buttonBg: 'bg-secondary',
                    buttonHover: 'hover:bg-secondary/90',
                    subtitleColor: 'text-secondary'
                }
            default:
                return {}
        }
    }

    return (
        <section id="services" className="py-20 bg-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-dark mb-4">Nuestros Servicios</h2>
                    <p className="text-xl text-gray-600">Soluciones diseñadas para cada etapa de crecimiento</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => {
                        const theme = getThemeClasses(service.theme)
                        return (
                            <motion.div 
                                key={index}
                                className={`bg-white rounded-2xl p-8 shadow-lg relative hover:shadow-xl transition-shadow border ${service.popular ? 'border-2' : ''} ${theme.border}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                {service.popular && (
                                     <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                                        Más Popular
                                    </div>
                                )}
                                <div className="text-center mb-6">
                                    <div className={`w-16 h-16 ${theme.iconBg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                        <service.icon className={theme.iconColor} size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-dark mb-2">{service.title}</h3>
                                    <p className={`font-semibold ${theme.subtitleColor}`}>{service.subtitle}</p>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <CheckIcon className="text-secondary mr-3 mt-1 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full ${theme.buttonBg} text-white py-3 rounded-lg font-semibold ${theme.buttonHover} transition-colors`}>
                                    Solicitar Información
                                </button>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

const CheckIcon = ({ className }: { className: string }) => (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
)


export default Services
