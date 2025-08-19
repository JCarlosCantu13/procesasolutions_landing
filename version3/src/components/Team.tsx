import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Settings, Dna, Cpu } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Team: React.FC = () => {
  const [currentMember, setCurrentMember] = useState(0);
  const [showSpecialization, setShowSpecialization] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { isGreenTheme } = useTheme();

  const teamMembers = [
    {
      name: "Maria Elena Recalde",
      role: "CEO",
      color: "from-primary-600 to-secondary-500",
      photo: "/team/maria-elena.jpg",
      specialization: "Diagnóstico de necesidades y problemáticas empresariales. Liderazgo en desarrollo de casos de uso, diseño de soluciones end-to-end y acompañamiento en procesos de migración e implementación."
    },
    {
      name: "Agustina Ivanna Ruston",
      role: "CPO",
      color: "from-secondary-600 to-primary-500",
      photo: "/team/agustina-ivanna.jpg",
      specialization: "Experta en diseño de producto y soluciones técnicas end-to-end. Coordinación de implementaciones, testeos de usuario y detección de dependencias para asegurar el éxito de los proyectos."
    },
    {
      name: "Juan Carlos Cantú",
      role: "CTO",
      color: "from-accent-600 to-accent-400",
      photo: "/team/juan-carlos.jpg",
      specialization: "Especialista en análisis de viabilidad de soluciones técnicas. Liderazgo en testeos de desarrollo, manuales técnicos y migración de procesos para asegurar implementaciones exitosas."
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!isPaused && !isTransitioning) {
      const autoPlayTimer = setInterval(() => {
        if (!isTransitioning) {
          setIsTransitioning(true);
          setCurrentMember((prev) => (prev + 1) % teamMembers.length);
          setTimeout(() => {
            setIsTransitioning(false);
          }, 1000); // Match transition duration
        }
      }, 5000); // Change member every 5 seconds

      return () => clearInterval(autoPlayTimer);
    }
  }, [currentMember, isPaused, isTransitioning, teamMembers.length]);

  const nextMember = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentMember((prev) => (prev + 1) % teamMembers.length);
    setIsPaused(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000); // Match transition duration
    setTimeout(() => setIsPaused(false), 10000); // Resume auto-play after 10 seconds
  };

  const prevMember = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentMember((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
    setIsPaused(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000); // Match transition duration
    setTimeout(() => setIsPaused(false), 10000); // Resume auto-play after 10 seconds
  };

  const goToMember = (index: number) => {
    if (isTransitioning || index === currentMember) return;
    setIsTransitioning(true);
    setCurrentMember(index);
    setIsPaused(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000); // Match transition duration
    setTimeout(() => setIsPaused(false), 10000); // Resume auto-play after 10 seconds
  };

  const member = teamMembers[currentMember];

  // Definir esquemas de colores de forma más clara
  const greenScheme = {
    background: "bg-gradient-to-br from-green-400 via-green-600 to-green-800",
    circles: {
      accent: "bg-emerald-300/20",
      primary: "bg-green-300/15", 
      secondary: "bg-green-200/10"
    },
    text: {
      specialization: "from-green-50 to-emerald-50"
    }
  };

  const redScheme = {
    background: "bg-gradient-to-br from-red-500 via-red-600 to-accent-600",
    circles: {
      accent: "bg-accent-300/20",
      primary: "bg-red-300/15",
      secondary: "bg-red-200/10"
    },
    text: {
      specialization: "from-primary-50 to-secondary-50"
    }
  };

  const colorScheme = isGreenTheme ? greenScheme : redScheme;

  const sectionStyle = {
    background: isGreenTheme
      ? 'linear-gradient(to bottom right, #166534, #16a34a, #4ade80)'
      : 'linear-gradient(to bottom right, #ef4444, #dc2626, #b91c1c)'
  };

  return (
    <section id="equipo" className="py-20 relative overflow-hidden" style={sectionStyle}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Engranajes */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-float-slow">
          <Settings className="w-8 h-8 text-white/60 animate-spin" style={{animationDuration: '8s'}} />
        </div>
        <div className={`absolute bottom-20 right-10 w-12 h-12 ${colorScheme.circles.primary} rounded-full flex items-center justify-center animate-drift`} style={{animationDelay: '2s'}}>
          <Cpu className={`w-6 h-6 ${isGreenTheme ? 'text-green-200/80' : 'text-red-200/80'}`} />
        </div>
        
        {/* Círculos simples */}
        <div className={`absolute top-1/2 left-1/4 w-24 h-24 ${colorScheme.circles.accent} rounded-full animate-wobble`} style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-28 h-28 bg-white/6 rounded-full animate-float-fast" style={{animationDelay: '1s'}}></div>
        
        {/* ADN */}
        <div className={`absolute top-10 right-1/4 w-10 h-10 ${colorScheme.circles.secondary} rounded-full flex items-center justify-center animate-orbit`} style={{animationDelay: '3s'}}>
          <Dna className={`w-5 h-5 ${isGreenTheme ? 'text-green-100/60' : 'text-red-100/60'}`} />
        </div>
        <div className={`absolute bottom-10 left-20 w-36 h-36 ${isGreenTheme ? 'bg-emerald-400/8' : 'bg-accent-400/8'} rounded-full animate-float`} style={{animationDelay: '5s'}}></div>
        
        {/* Engranaje adicional */}
        <div className="absolute top-3/4 right-20 w-8 h-8 bg-white/15 rounded-full flex items-center justify-center animate-drift" style={{animationDelay: '7s'}}>
          <Settings className="w-4 h-4 text-white/70 animate-spin" style={{animationDuration: '12s', animationDirection: 'reverse'}} />
        </div>
      </div>

      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestro Equipo
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Profesionales especializados en transformación digital
          </p>
        </div>

        {/* Modern Carousel - All Cards Visible */}
        <div 
          className="relative w-full -mt-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
                           {/* Desktop and Mobile Carousel Layout */}
                 <div className="relative flex flex-col lg:flex-row items-center justify-center min-h-[800px]">
            {/* Navigation Arrows - Responsive positioning */}
            <button
              onClick={prevMember}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white lg:left-2 hidden"
            >
              <ChevronLeft className="w-5 h-5 chevron-color" />
            </button>
            
            <button
              onClick={nextMember}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/90 rounded-full p-3 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white lg:left-[calc(40%-20px)] lg:right-auto hidden"
            >
              <ChevronRight className="w-5 h-5 chevron-color" />
            </button>

            {/* Mobile Layout - Single Card */}
            <div className="lg:hidden w-full px-8">
              <div className="flex justify-center">
                {teamMembers.map((memberData, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 transform ${
                      index === currentMember
                        ? 'opacity-100 scale-100 translate-x-0'
                        : 'opacity-0 scale-95 absolute translate-x-full'
                    } ${isTransitioning && index === currentMember ? 'scale-105' : ''}`}
                  >
                    <div className="bg-white/30 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/20 max-w-sm mx-auto">
                      {/* Background decoration */}
                      <div className={`absolute top-0 right-0 w-20 h-20 ${isGreenTheme ? 'bg-gradient-to-br from-green-200/20 to-green-200/20' : 'bg-gradient-to-br from-red-200/20 to-accent-200/20'} rounded-full -translate-y-10 translate-x-10`}></div>
                      <div className={`absolute bottom-0 left-0 w-16 h-16 ${isGreenTheme ? 'bg-gradient-to-br from-green-200/20 to-green-300/20' : 'bg-gradient-to-br from-accent-200/20 to-red-300/20'} rounded-full translate-y-8 -translate-x-8`}></div>
    
                      <div className="relative z-10 text-center">
                        {/* Photo Container - Larger for mobile */}
                        <div className="relative mb-6">
              
                                 <div className="w-40 h-40 mx-auto rounded-2xl bg-gray-200 overflow-hidden relative">
                                  
                                    <img
                                      src={memberData.photo} 
                                      alt={memberData.name} 
                                      className="w-full h-full object-cover"
                                      onError={(e) => {
                                        // Fallback to placeholder if image fails to load
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                        target.nextElementSibling?.classList.remove('hidden');
                                      }}
                                      />
                                  
                                   {/* Fallback placeholder */}
                                   <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 hidden">
                                   </div>
                                 </div>
                        </div>

                                                       {/* Name only - Larger text */}
                               <h3 className="text-2xl font-bold text-primary-900 mb-6">
                                 {memberData.name}
                               </h3>

                        {/* Specialization for mobile - Always visible */}
                        <div className={`transition-all duration-700 ${
                          showSpecialization 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-4'
                        }`}>
                          <div className={`bg-gradient-to-br ${colorScheme.text.specialization} rounded-xl p-4`}>
                            <h4 className="text-base font-bold text-primary-900 mb-3 flex items-center justify-center">
                              <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                              Especialización
                            </h4>
                            <p className="text-gray-700 leading-relaxed text-sm">
                              {memberData.specialization}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Layout - Three Cards with Circular Rotation */}
            <div className="hidden lg:block w-1/2 px-6 py-32 relative overflow-hidden">
              <div className={`flex items-center justify-center transition-all duration-700 ease-in-out ${isTransitioning ? 'transform scale-105' : ''}`} style={{ width: '150%', marginLeft: '-25%' }}>
                {/* Show all 3 cards with circular arrangement */}
                {Array.from({ length: 3 }, (_, displayIndex) => {
                  // Calculate which team member should be shown at each position
                  // This creates a circular rotation effect where cards move left
                  let memberIndex;
                  if (displayIndex === 0) {
                    // Left position: previous member (with wrap-around)
                    memberIndex = (currentMember - 1 + teamMembers.length) % teamMembers.length;
                  } else if (displayIndex === 1) {
                    // Center position: current member (active)
                    memberIndex = currentMember;
                  } else {
                    // Right position: next member (with wrap-around)
                    memberIndex = (currentMember + 1) % teamMembers.length;
                  }
                  
                  const memberData = teamMembers[memberIndex];
                  const isActive = displayIndex === 1; // Center card is always active
                  
                  return (
                    <div
                      key={`${memberIndex}-${displayIndex}`}
                      onClick={() => goToMember(memberIndex)}
                      className={`w-1/3 flex-shrink-0 px-2 relative ${isActive ? 'z-20' : 'z-10'}`}
                    >
                      <div className={`cursor-pointer transition-all duration-700 transform ${
                        isActive
                          ? 'scale-150 opacity-100'
                          : 'scale-100 opacity-65 hover:opacity-85 hover:scale-105'
                      } ${
                        isTransitioning
                          ? ''
                          : ''
                      }`}>
                        <div className={`rounded-3xl relative overflow-hidden transition-all duration-500 ${
                          isActive
                            ? 'p-6 min-h-[420px] flex flex-col justify-center bg-white/30 backdrop-blur-md border border-white/20 shadow-lg'
                            : 'p-5 min-h-[180px] flex flex-col justify-center bg-white/10 backdrop-blur-sm border border-white/10'
                        }`}>
                          {/* Background decoration - adjusted for better positioning */}
                          <div className={`absolute top-0 right-0 ${isGreenTheme ? 'bg-gradient-to-br from-green-200/20 to-green-200/20' : 'bg-gradient-to-br from-red-200/20 to-accent-200/20'} rounded-full ${
                            isActive ? 'w-20 h-20 -translate-y-10 translate-x-10' : 'w-12 h-12 -translate-y-6 translate-x-6'
                          }`}></div>
                          <div className={`absolute bottom-0 left-0 ${isGreenTheme ? 'bg-gradient-to-br from-green-200/20 to-green-300/20' : 'bg-gradient-to-br from-accent-200/20 to-red-300/20'} rounded-full ${
                            isActive ? 'w-16 h-16 translate-y-8 -translate-x-8' : 'w-8 h-8 translate-y-4 -translate-x-4'
                          }`}></div>
    
                          <div className="relative z-10 text-center flex flex-col items-center justify-center h-full"> 
                            {/* Photo Container */}
                            <div className={`relative ${isActive ? 'mb-6' : 'mb-2'}`}>
                              <div className={`mx-auto rounded-3xl bg-gray-200/50 overflow-hidden relative transition-all duration-500 ${
                                isActive ? 'w-56 h-56' : 'w-28 h-28'
                              }`}>
                                                                  {/* Team member photo */}
                                     <img 
                                       src={memberData.photo} 
                                       alt={memberData.name} 
                                       className="w-full h-full object-cover"
                                       onLoad={() => console.log(`✅ Desktop photo loaded: ${memberData.photo} for ${memberData.name}`)}
                                       onError={(e) => {
                                         console.log(`❌ Desktop photo failed: ${memberData.photo} for ${memberData.name}`);
                                         // Fallback to placeholder if image fails to load
                                         const target = e.target as HTMLImageElement;
                                         target.style.display = 'none';
                                         target.nextElementSibling?.classList.remove('hidden');
                                       }}
                                     />
                                {/* Fallback placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 hidden">
                                </div>
                              </div>
                              
                            </div>
                            {/* Name only */}
                            <h3 className={`font-bold text-white transition-all duration-500 text-center drop-shadow-lg ${
                              isActive ? 'text-2xl leading-tight' : 'text-lg leading-tight'
                            }`}>
                              {memberData.name}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side - Fixed Specialization Panel (Desktop Only) */}
            <div className="hidden lg:flex w-1/2 ml-6 items-center">
              <div className={`transition-all duration-700 w-full ${
                showSpecialization 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              } ${
                isTransitioning ? 'scale-105 translate-y-1' : ''
              }`}>
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${teamMembers[currentMember].color} flex items-center justify-center mr-4`}>
                      <span className="text-white font-bold text-xl">
                        {teamMembers[currentMember].name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-primary-900">
                        {teamMembers[currentMember].name}
                      </h4>
                      <p className="text-lg text-gray-600 font-medium">
                        {teamMembers[currentMember].role}
                      </p>
                    </div>
                  </div>
                  
                  <div className="border-l-4 border-primary-600 pl-4">
                    <h5 className="text-lg font-semibold text-primary-900 mb-3">
                      Especialización:
                    </h5>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      {teamMembers[currentMember].specialization}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots indicator with progress */}
          <div className="flex justify-center mt-8 space-x-3">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => goToMember(index)}
                className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentMember 
                    ? 'bg-white scale-125 shadow-lg' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
              >
                {/* Progress ring for active dot */}
                {index === currentMember && !isPaused && (
                  <div className="absolute inset-0 rounded-full border-2 border-white/30">
                    <div 
                      className="absolute inset-0 rounded-full border-2 border-white border-t-transparent animate-spin"
                      style={{
                        animationDuration: '5s',
                        animationIterationCount: 'infinite',
                        animationTimingFunction: 'linear'
                      }}
                    ></div>
                  </div>
                )}
              </button>
            ))}
          </div>
          
          {/* Auto-play status indicator */}
          <div className="text-center mt-4">
            <span className={`text-xs transition-opacity duration-300 ${
              isPaused ? 'text-white/70' : 'text-white/50'
            }`}>
              {isPaused ? '⏸️ Pausado' : '▶️ Reproducción automática'}
            </span>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 lg:p-8 shadow-lg max-w-6xl mx-auto border border-white/25">
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-6">
              Un equipo comprometido con tu éxito
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              <div className="text-center">
                <div className="w-16 h-16 stat-circle-1 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl text-white font-bold">10+</span>
                </div>
                <h4 className="font-semibold text-white mb-2">
                  Años de Experiencia
                </h4>
                <p style={{ color: 'var(--stat-text-color)' }}>
                  En transformación digital empresarial
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 stat-circle-2 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl text-white font-bold">50+</span>
                </div>
                <h4 className="font-semibold text-white mb-2">
                  Proyectos Exitosos
                </h4>
                <p style={{ color: 'var(--stat-text-color)' }}>
                  Implementaciones completadas
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 stat-circle-3 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl text-white font-bold">24/7</span>
                </div>
                <h4 className="font-semibold text-white mb-2">
                  Soporte Continuo
                </h4>
                <p style={{ color: 'var(--stat-text-color)' }}>
                  Acompañamiento post-implementación
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;