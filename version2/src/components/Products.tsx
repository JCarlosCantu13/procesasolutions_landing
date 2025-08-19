import { motion } from 'framer-motion'
import { ArrowRight, BarChart, BrainCircuit } from 'lucide-react'

const products = [
    {
        icon: BrainCircuit,
        title: 'ZKALO.COM',
        subtitle: 'Automatización y Escalabilidad',
        features: [
            'Optimización de tareas repetitivas',
            'Gestión integrada de sistemas',
            'Gestión de proyectos con IA',
            'Automatización de marketing',
            'Plataformas colaborativas',
        ],
        theme: 'primary',
    },
    {
        icon: BarChart,
        title: 'KREXKO.COM',
        subtitle: 'Analytics y Data Quality',
        features: [
            'Análisis de datos y visualización',
            'Dashboards complejos (Power BI)',
            'Reportes programados',
            'Alertas inteligentes',
            'Recomendaciones automáticas',
        ],
        theme: 'accent',
    },
    {
        icon: ArrowRight, // Using a generic icon as a placeholder
        title: 'DATIXK.COM',
        subtitle: 'Trazabilidad y Datos',
        features: [
            'Limpieza y depuración de datos',
            'Arquitectura de datos',
            'Base de datos centralizada',
            'Gobierno de datos',
            'Mantenimiento y backups',
        ],
        theme: 'secondary',
    },
]

const Products = () => {
    const getThemeClasses = (theme: string) => {
        switch (theme) {
            case 'primary': return { bg: 'from-primary/5 to-primary/10', border: 'border-primary/20', icon: 'bg-primary', title: 'text-primary', arrow: 'text-primary' };
            case 'accent': return { bg: 'from-accent/5 to-accent/10', border: 'border-accent/20', icon: 'bg-accent', title: 'text-accent', arrow: 'text-accent' };
            case 'secondary': return { bg: 'from-secondary/5 to-secondary/10', border: 'border-secondary/20', icon: 'bg-secondary', title: 'text-secondary', arrow: 'text-secondary' };
            default: return {};
        }
    }

    return (
        <section id="products" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-dark mb-4">Nuestros Productos</h2>
                    <p className="text-xl text-gray-600">Plataformas especializadas para cada necesidad</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product, index) => {
                        const theme = getThemeClasses(product.theme)
                        return (
                            <motion.div 
                                key={index}
                                className={`bg-gradient-to-br ${theme.bg} rounded-2xl p-8 border ${theme.border}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="text-center mb-6">
                                    <div className={`w-20 h-20 ${theme.icon} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                                        <span className="text-white font-bold text-2xl">{product.title.charAt(0)}</span>
                                    </div>
                                    <h3 className={`text-2xl font-bold ${theme.title} mb-2`}>{product.title}</h3>
                                    <p className="text-gray-600">{product.subtitle}</p>
                                </div>
                                <ul className="space-y-3">
                                    {product.features.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <ArrowRight className={`${theme.arrow} mr-3 mt-1 w-4 h-4 flex-shrink-0`} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Products
