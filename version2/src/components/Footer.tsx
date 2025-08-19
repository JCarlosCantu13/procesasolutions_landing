const Footer = () => {
    return (
        <footer className="bg-dark text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img 
                                src="/logotipo.jpeg" 
                                alt="Procesa Solutions Logo" 
                                className="h-10 w-auto object-contain filter brightness-0 invert"
                            />
                            <h3 className="text-xl font-bold text-white">
                                Procesa Solutions
                            </h3>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Transformamos procesos, potenciamos resultados. Soluciones inteligentes para empresas en crecimiento.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-secondary">Servicios</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#services" className="hover:text-white transition-colors">Digital Start</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Process Boost</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Scale Pro</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Consultoría</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-secondary">Productos</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#products" className="hover:text-white transition-colors">ZKALO.COM</a></li>
                            <li><a href="#products" className="hover:text-white transition-colors">KREXKO.COM</a></li>
                            <li><a href="#products" className="hover:text-white transition-colors">DATIXK.COM</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-secondary">Empresa</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#team" className="hover:text-white transition-colors">Equipo</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contacto</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Casos de éxito</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Procesa Solutions. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
