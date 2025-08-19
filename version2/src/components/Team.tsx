import { motion } from 'framer-motion'
import { Linkedin, Mail, Github, Clock, Eye, BarChart, Check, Repeat } from 'lucide-react'

const teamMembers = [
    {
        initials: 'MR',
        name: 'Maria Elena Recalde',
        role: 'CEO',
        bio: 'Especialista en diagnóstico de necesidades y problemáticas empresariales. Liderazgo en desarrollo de casos de uso, diseño de soluciones end-to-end y acompañamiento en procesos de migración e implementación.',
        social: [
            { icon: Linkedin, href: '#' },
            { icon: Mail, href: '#' },
        ],
        theme: 'primary'
    },
    {
        initials: 'AR',
        name: 'Agustina Ivanna Ruston',
        role: 'CPO',
        bio: 'Experta en diseño de producto y soluciones técnicas end-to-end. Coordinación de implementaciones, testeos de usuario y detección de dependencias para asegurar el éxito de los proyectos.',
        social: [
            { icon: Linkedin, href: '#' },
            { icon: Mail, href: '#' },
        ],
        theme: 'accent'
    },
    {
        initials: 'JC',
        name: 'Juan Carlos Cantú',
        role: 'CTO',
        bio: 'Especialista en análisis de viabilidad de soluciones técnicas. Liderazgo en testeos de desarrollo, manuales técnicos y migración de procesos para asegurar implementaciones exitosas.',
        social: [
            { icon: Linkedin, href: '#' },
            { icon: Github, href: '#' },
            { icon: Mail, href: '#' },
        ],
        theme: 'secondary'
    },
]

const focusAreas = [
    { icon: Clock, title: 'Procesos lentos y desorganizados', description: 'Transformamos procesos manuales en flujos digitales eficientes', theme: 'primary' },
    { icon: Eye, title: 'Falta de visibilidad', description: 'Proporcionamos control total sobre las operaciones diarias', theme: 'secondary' },
    { icon: BarChart, title: 'Decisiones basadas en datos', description: 'Aseguramos que cada decisión esté respaldada por datos reales', theme: 'accent' },
    { icon: Repeat, title: 'Tareas repetitivas', description: 'Automatizamos para rentabilizar el tiempo perdido', theme: 'primary' },
]

const Team = () => {
    const getThemeClasses = (theme: string) => {
        switch (theme) {
            case 'primary': return { cardBg: 'from-blue-50 to-primary/10', border: 'border-primary/20', role: 'text-primary', avatar: 'gradient-blue', socialBg: 'bg-primary', socialHover: 'hover:bg-primary/80', iconBg: 'bg-primary/10', iconColor: 'text-primary' };
            case 'accent': return { cardBg: 'from-red-50 to-accent/10', border: 'border-accent/20', role: 'text-accent', avatar: 'gradient-red', socialBg: 'bg-accent', socialHover: 'hover:bg-accent/80', iconBg: 'bg-accent/10', iconColor: 'text-accent' };
            case 'secondary': return { cardBg: 'from-sky-50 to-secondary/10', border: 'border-secondary/20', role: 'text-secondary', avatar: 'gradient-blue', socialBg: 'bg-secondary', socialHover: 'hover:bg-secondary/80', iconBg: 'bg-secondary/10', iconColor: 'text-secondary' };
            default: return {};
        }
    }

    return (
        <section id="team" className="py-20 bg-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-dark mb-4">Nuestro Equipo</h2>
                    <p className="text-xl text-gray-600">Profesionales especializados en transformación digital</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => {
                        const theme = getThemeClasses(member.theme)
                        return (
                            <motion.div
                                key={index}
                                className={`team-card bg-gradient-to-br ${theme.cardBg} rounded-2xl p-8 text-center shadow-lg border ${theme.border}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="relative mb-6">
                                    <div className={`w-32 h-32 mx-auto rounded-full ${theme.avatar} flex items-center justify-center text-white text-4xl font-bold shadow-lg`}>
                                        {member.initials}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-secondary rounded-full border-4 border-light animate-pulse"></div>
                                </div>
                                <h3 className="text-2xl font-bold text-dark mb-2">{member.name}</h3>
                                <p className={`font-semibold mb-4 ${theme.role}`}>{member.role}</p>
                                <p className="text-gray-600 mb-6 leading-relaxed text-sm">{member.bio}</p>
                                <div className="flex justify-center space-x-4">
                                    {member.social.map((socialLink, i) => (
                                         <a key={i} href={socialLink.href} className={`social-icon w-10 h-10 ${theme.socialBg} text-white rounded-full flex items-center justify-center ${theme.socialHover}`}>
                                            <socialLink.icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
                
                <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
                    <h3 className="text-2xl font-bold text-center text-dark mb-8">¿En qué nos enfocamos?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {focusAreas.map((area, index) => {
                            const theme = getThemeClasses(area.theme)
                            return (
                                <div key={index} className="flex items-start space-x-4">
                                    <div className={`w-8 h-8 ${theme.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
                                        <area.icon className={theme.iconColor} size={16} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-dark mb-2">{area.title}</h4>
                                        <p className="text-gray-600 text-sm">{area.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Team
