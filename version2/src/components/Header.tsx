import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navLinks = [
        { href: '#home', label: 'Inicio' },
        { href: '#services', label: 'Servicios' },
        { href: '#products', label: 'Productos' },
        { href: '#team', label: 'Equipo' },
    ]

    return (
        <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-3">
                        <img 
                            src="/logotipo.jpeg" 
                            alt="Procesa Solutions Logo" 
                            className="h-10 w-auto object-contain"
                        />
                        <h2 className="text-xl font-bold text-primary">
                            Procesa Solutions
                        </h2>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="text-gray-700 hover:text-primary transition-colors">
                                {link.label}
                            </a>
                        ))}
                        <a href="#contact" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                            Contacto
                        </a>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-primary">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>
            
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                             <a 
                                key={link.href} 
                                href={link.href} 
                                className="block px-3 py-2 text-gray-700 hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a 
                            href="#contact" 
                            className="block px-3 py-2 text-primary font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Contacto
                        </a>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header
