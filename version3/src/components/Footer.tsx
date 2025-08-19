import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: "Servicios",
      links: [
        "Digital Start",
        "Process Boost",
        "Scale Pro",
        "Consultoría"
      ]
    },
    {
      title: "Productos",
      links: [
        "ZKALO.COM",
        "KREXKO.COM",
        "DATIXK.COM"
      ]
    },
    {
      title: "Empresa",
      links: [
        "Equipo",
        "Contacto",
        "Casos de éxito"
      ]
    }
  ];

  return (
    <footer className="bg-primary-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold">Procesa Solutions</span>
            </div>
            <p className="text-blue-200 mb-6 leading-relaxed">
              Transformamos procesos, potenciamos resultados. Soluciones inteligentes 
              para empresas en crecimiento.
            </p>
            
            {/* Social Media or Contact Info could go here */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-secondary-600 rounded-full flex items-center justify-center hover:bg-secondary-500 transition-colors cursor-pointer">
                <span className="text-sm font-bold">L</span>
              </div>
              <div className="w-10 h-10 bg-secondary-600 rounded-full flex items-center justify-center hover:bg-secondary-500 transition-colors cursor-pointer">
                <span className="text-sm font-bold">@</span>
              </div>
              <div className="w-10 h-10 bg-secondary-600 rounded-full flex items-center justify-center hover:bg-secondary-500 transition-colors cursor-pointer">
                <span className="text-sm font-bold">T</span>
              </div>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-blue-200 mb-4 md:mb-0">
            © 2024 Procesa Solutions. Todos los derechos reservados.
          </div>
          
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="bg-secondary-600 hover:bg-secondary-500 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 group"
            aria-label="Volver arriba"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-blue-800">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h4 className="font-semibold text-white mb-2">Contacto Directo</h4>
              <p className="text-blue-200 text-sm">
                Consultoría personalizada para tu empresa
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Soporte 24/7</h4>
              <p className="text-blue-200 text-sm">
                Acompañamiento continuo post-implementación
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Garantía</h4>
              <p className="text-blue-200 text-sm">
                Resultados medibles en 30 días
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;