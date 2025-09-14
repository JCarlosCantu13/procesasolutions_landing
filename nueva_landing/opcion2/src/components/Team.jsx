import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Lightbulb, Code, Linkedin, Mail } from 'lucide-react'

const Team = () => {
  const [currentMember, setCurrentMember] = useState(0)
  const [isAutoRotating, setIsAutoRotating] = useState(true)

  const teamMembers = [
    {
      id: 0,
      name: 'María Elena Recalde',
      role: 'Chief Executive Officer',
      description: 'Líder ejecutiva especializada en estrategia de datos y transformación digital. Con amplia experiencia en la implementación de soluciones de analytics y calidad de datos a nivel empresarial.',
      skills: ['Estrategia de Datos', 'Transformación Digital', 'Liderazgo'],
      icon: Crown,
      gradient: 'from-green-500 to-emerald-600',
      image: '../images/team/maria-elena.jpg'
    },
    {
      id: 1,
      name: 'Agustina Ivanna Ruston',
      role: 'Chief Product Officer',
      description: 'Especialista en desarrollo de productos de analytics y experiencia de usuario. Experta en diseñar soluciones de monitoreo y trazabilidad que maximizan la adopción y el valor para los usuarios.',
      skills: ['Desarrollo de Productos', 'UX/UI Design', 'Analytics'],
      icon: Lightbulb,
      gradient: 'from-purple-500 to-pink-600',
      image: '../images/team/agustina-ivanna.jpg'
    },
    {
      id: 2,
      name: 'Juan Carlos Cantu',
      role: 'Chief Technology Officer',
      description: 'Arquitecto tecnológico especializado en infraestructura de datos, sistemas de monitoreo y analytics. Experto en implementar soluciones escalables de calidad de datos y trazabilidad empresarial.',
      skills: ['Software Engineer', 'Estrategia Técnica', 'Agentic AI Enthusiast'],
      icon: Code,
      gradient: 'from-blue-500 to-cyan-600',
      image: '../images/team/juan-carlos.jpg'
    }
  ]

  // Initialize positions and auto rotation
  useEffect(() => {
    // Initialize positions immediately
    const cards = document.querySelectorAll('.team-card-3d');
    updateTeam3DPositions(cards, currentMember);
  }, [])

  // Auto rotation with flip timing
  useEffect(() => {
    if (!isAutoRotating) return

    let flipTimeout, nextMemberTimeout;

    const startCycle = () => {
      // After 2 seconds, flip the current card
      flipTimeout = setTimeout(() => {
        const activeCard = document.querySelector('.team-card-3d.active');
        if (activeCard) {
          activeCard.classList.add('flipped');
        }
        
        // After 5 more seconds (total 7), move to next member and remove flip
        nextMemberTimeout = setTimeout(() => {
          const activeCard = document.querySelector('.team-card-3d.active');
          if (activeCard) {
            activeCard.classList.remove('flipped');
          }
          setCurrentMember(prev => (prev + 1) % teamMembers.length);
        }, 5000);
      }, 2000);
    };

    startCycle();
    const cycleInterval = setInterval(startCycle, 7000); // Total cycle: 2s + 5s = 7s

    return () => {
      clearTimeout(flipTimeout);
      clearTimeout(nextMemberTimeout);
      clearInterval(cycleInterval);
    };
  }, [isAutoRotating, teamMembers.length, currentMember])

  // Update positions when currentMember changes
  useEffect(() => {
    const cards = document.querySelectorAll('.team-card-3d');
    updateTeam3DPositions(cards, currentMember);
  }, [currentMember])

  const updateTeam3DPositions = (cards, currentTeamMember) => {
    const isMobile = window.innerWidth < 768;
    
    cards.forEach((card, index) => {
      // Calculate circular positions exactly like HTML
      let position = (index - currentTeamMember + teamMembers.length) % teamMembers.length;
      
      let translateX, rotateY, scale, zIndex, opacity;
      
      // Position 0: Center (active) - Más grande
      if (position === 0) {
        translateX = 0;
        rotateY = 0;
        scale = isMobile ? 1.1 : 1.15; // Menos escala en móvil
        zIndex = 10;
        opacity = 1;
        card.classList.add('active');
      }
      // Position 1: Right
      else if (position === 1) {
        translateX = isMobile ? 110 : 130; // Menos separación en móvil
        rotateY = isMobile ? -30 : -45; // Menos rotación en móvil
        scale = isMobile ? 0.75 : 0.8;
        zIndex = 8;
        opacity = 0.7;
        card.classList.remove('active');
      }
      // Position 2: Left (wraps around)
      else if (position === 2) {
        translateX = isMobile ? -110 : -130; // Menos separación en móvil
        rotateY = isMobile ? 30 : 45; // Menos rotación en móvil
        scale = isMobile ? 0.75 : 0.8;
        zIndex = 8;
        opacity = 0.7;
        card.classList.remove('active');
      }
      
      // Apply transforms with smooth transition and staggered timing
      const delay = index * 50; // 50ms delay between cards for smoother effect
      
      setTimeout(() => {
        requestAnimationFrame(() => {
          card.style.transform = `translateX(${translateX}%) rotateY(${rotateY}deg) scale(${scale})`;
          card.style.zIndex = zIndex;
          card.style.opacity = opacity;
        });
      }, delay);
    });
  }


  const FloatingOrbs = () => {
    // Generate random positions for auroras
    const generateRandomAurora = (index) => {
      const positions = [
        { top: Math.random() * 20 + 10, left: Math.random() * 30 + 5 }, // Top-left area
        { top: Math.random() * 25 + 15, right: Math.random() * 25 + 5 }, // Top-right area
        { top: Math.random() * 20 + 40, left: Math.random() * 40 + 30 }, // Middle area
        { bottom: Math.random() * 25 + 15, left: Math.random() * 30 + 10 }, // Bottom-left area
        { bottom: Math.random() * 20 + 20, right: Math.random() * 35 + 5 }, // Bottom-right area
      ];
      return positions[index % positions.length];
    };

    const generateRandomSize = () => ({
      width: Math.random() * 200 + 250, // 250-450px
      height: Math.random() * 80 + 60,  // 60-140px
      mdWidth: Math.random() * 300 + 400, // 400-700px
      mdHeight: Math.random() * 120 + 100  // 100-220px
    });

    return (
      <>
        {/* Aurora Boreal Effects */}
        {[...Array(5)].map((_, i) => {
          const position = generateRandomAurora(i);
          const size = generateRandomSize();
          const gradientAngle = Math.random() * 180 - 90; // -90 to 90 degrees
          const borderRadius = `${Math.random() * 30 + 40}% ${Math.random() * 40 + 20}% ${Math.random() * 50 + 30}% ${Math.random() * 35 + 25}%`;
          
          return (
            <motion.div
              key={`aurora-${i}`}
              className="absolute opacity-30 md:opacity-50"
              style={{
                ...position,
                width: `${size.width}px`,
                height: `${size.height}px`,
                background: `linear-gradient(${gradientAngle}deg, 
                  rgba(34, 197, 94, ${0.2 + Math.random() * 0.2}) 0%, 
                  rgba(16, 185, 129, ${0.3 + Math.random() * 0.2}) 30%, 
                  rgba(5, 150, 105, ${0.2 + Math.random() * 0.2}) 60%, 
                  rgba(34, 197, 94, ${0.1 + Math.random() * 0.2}) 100%)`,
                filter: `blur(${15 + Math.random() * 10}px)`,
                borderRadius: borderRadius
              }}
              animate={{
                rotate: [0, 360],
                scaleX: [1, 1.2 + Math.random() * 0.3, 0.8 + Math.random() * 0.2, 1],
                scaleY: [1, 0.8 + Math.random() * 0.2, 1.2 + Math.random() * 0.3, 1],
                opacity: [0.2, 0.5 + Math.random() * 0.2, 0.3 + Math.random() * 0.2, 0.2]
              }}
              transition={{
                duration: 12 + Math.random() * 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5
              }}
            />
          );
        })}
        
        {/* Aurora Shimmer Effects */}
        {[...Array(4)].map((_, i) => {
          const isHorizontal = Math.random() > 0.5;
          const position = generateRandomAurora(i);
          const shimmerSize = {
            width: isHorizontal ? Math.random() * 150 + 200 : Math.random() * 50 + 30,
            height: isHorizontal ? Math.random() * 30 + 20 : Math.random() * 100 + 80
          };
          
          return (
            <motion.div
              key={`shimmer-${i}`}
              className="absolute opacity-15 md:opacity-25"
              style={{
                ...position,
                width: `${shimmerSize.width}px`,
                height: `${shimmerSize.height}px`,
                background: isHorizontal
                  ? `linear-gradient(${Math.random() * 180}deg, transparent 0%, rgba(34, 197, 94, ${0.3 + Math.random() * 0.2}) 20%, rgba(16, 185, 129, ${0.4 + Math.random() * 0.3}) 50%, rgba(34, 197, 94, ${0.3 + Math.random() * 0.2}) 80%, transparent 100%)`
                  : `linear-gradient(${Math.random() * 180}deg, transparent 0%, rgba(16, 185, 129, ${0.3 + Math.random() * 0.2}) 30%, rgba(5, 150, 105, ${0.4 + Math.random() * 0.2}) 60%, rgba(16, 185, 129, ${0.2 + Math.random() * 0.2}) 90%, transparent 100%)`,
                filter: `blur(${10 + Math.random() * 8}px)`,
                borderRadius: isHorizontal ? '100px' : '50px'
              }}
              animate={{
                x: [0, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, 0],
                y: [0, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20, 0],
                opacity: [0.15, 0.4 + Math.random() * 0.2, 0.2 + Math.random() * 0.2, 0.15],
                scaleX: [1, 1.2 + Math.random() * 0.3, 0.9 + Math.random() * 0.2, 1],
                scaleY: [1, 0.9 + Math.random() * 0.2, 1.1 + Math.random() * 0.3, 1]
              }}
              transition={{
                duration: 10 + Math.random() * 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 4
              }}
            />
          );
        })}
        
        {/* Floating Aurora Particles */}
        {[...Array(8)].map((_, i) => {
          const particleSize = Math.random() * 4 + 2; // 2-6px
          const position = {
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 90 + 5}%`
          };
          
          return (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full opacity-40 md:opacity-60"
              style={{
                width: `${particleSize}px`,
                height: `${particleSize}px`,
                ...position,
                background: `radial-gradient(circle, rgba(34, 197, 94, ${0.6 + Math.random() * 0.3}) 0%, rgba(16, 185, 129, ${0.3 + Math.random() * 0.2}) 70%, transparent 100%)`,
                filter: `blur(${Math.random() * 2 + 1}px)`
              }}
              animate={{
                y: [0, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 30, 0],
                x: [0, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20, 0],
                opacity: [0.3, 0.7 + Math.random() * 0.2, 0.4 + Math.random() * 0.2, 0.3],
                scale: [1, 1.3 + Math.random() * 0.5, 0.8 + Math.random() * 0.3, 1]
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3
              }}
            />
          );
        })}
      </>
    );
  };

  const TeamCard = ({ member, index }) => {
    const IconComponent = member.icon

    return (
      <div
        className={`team-card-3d absolute cursor-pointer ${index === currentMember ? 'active' : ''}`}
        data-member={index}
        style={{ 
          width: window.innerWidth < 768 ? '250px' : '300px',
          height: window.innerWidth < 768 ? '320px' : '400px',
          transformStyle: 'preserve-3d',
          transition: 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)'
        }}
        onClick={() => {
          if (index !== currentMember) {
            // Remove flip from current active card before switching
            const activeCard = document.querySelector('.team-card-3d.active');
            if (activeCard) {
              activeCard.classList.remove('flipped');
            }
            setCurrentMember(index)
          }
        }}
      >
        {/* Team Card Inner - para el efecto flip */}
        <div className="team-card-inner relative w-full h-full">
        {/* Front Face */}
        <div
          className={`team-card-front absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br ${member.gradient} shadow-2xl`}
        >
          <img 
            src={member.image} 
            alt={member.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Floating Data Points */}
          <div className="absolute top-4 right-4 space-y-2">
            <motion.div 
              className="w-2 h-2 bg-white rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div 
              className="w-2 h-2 bg-green-300 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
            />
            <motion.div 
              className="w-2 h-2 bg-blue-300 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, delay: 1, repeat: Infinity }}
            />
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
            <div className="flex items-center mb-2 md:mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mr-2 md:mr-3">
                <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-bold truncate">{member.name}</h3>
                <p className="text-green-200 text-xs md:text-sm truncate">{member.role}</p>
              </div>
            </div>
            <div className="text-xs text-white/80 mb-2 md:mb-3">Haz clic para ver más detalles</div>
            <div className="flex space-x-1">
              <div className={`h-1 rounded-full flex-1 ${index === currentMember ? 'bg-white/60' : 'bg-white/30'}`} />
              <div className={`h-1 rounded-full flex-1 ${index === (currentMember + 1) % 3 ? 'bg-white/60' : 'bg-white/30'}`} />
              <div className={`h-1 rounded-full flex-1 ${index === (currentMember + 2) % 3 ? 'bg-white/60' : 'bg-white/30'}`} />
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="team-card-back absolute inset-0 rounded-2xl bg-white p-4 md:p-6 flex flex-col justify-center shadow-2xl"
        >
          <div className="text-center mb-4 md:mb-6">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
              <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
            </div>
            <h3 className="text-lg md:text-2xl font-bold text-gray-900 mb-1 md:mb-2 leading-tight">{member.name}</h3>
            <p className="text-green-600 font-semibold mb-3 md:mb-4 text-sm md:text-base leading-tight">{member.role}</p>
          </div>

          <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 px-1">
            {member.description}
          </p>

          {/* Skills */}
          <div className="mb-4 md:mb-6">
            <div className="flex flex-wrap gap-1 md:gap-2 justify-center">
              {member.skills.map((skill, skillIndex) => (
                <span 
                  key={skillIndex}
                  className="px-2 py-1 md:px-3 bg-green-100 text-green-700 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-2 md:space-x-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-green-600 hover:text-white transition-colors"
            >
              <Linkedin className="w-3 h-3 md:w-4 md:h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-green-600 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 md:w-4 md:h-4" />
            </motion.button>
          </div>
        </div>
        </div>
      </div>
    )
  }

  return (
    <section id="equipo" className="pt-32 md:pt-36 pb-20 gradient-bg relative z-10">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <FloatingOrbs />
        
        {/* Neural Network Background */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1200 800">
          {/* Network Nodes */}
          {[
            { cx: 200, cy: 150, delay: 0 },
            { cx: 400, cy: 200, delay: 0.5 },
            { cx: 600, cy: 180, delay: 1 },
            { cx: 800, cy: 220, delay: 1.5 }
          ].map((node, i) => (
            <motion.circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="3"
              fill="#10b981"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, delay: node.delay, repeat: Infinity }}
            />
          ))}
          
          {/* Connecting Lines */}
          {[
            { x1: 200, y1: 150, x2: 400, y2: 200 },
            { x1: 400, y1: 200, x2: 600, y2: 180 },
            { x1: 600, y1: 180, x2: 800, y2: 220 }
          ].map((line, i) => (
            <motion.line
              key={i}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#10b981"
              strokeWidth="1"
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-0 md:pt-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4 md:mb-6 relative z-30"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nuestro <span className="text-green-400">Equipo</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-3 md:mb-4">
            Un equipo de expertos apasionados por los datos y comprometidos con la excelencia en cada proyecto.
          </p>
          <br />
        </motion.div>

        {/* 3D Team Cards Container */}
        <div className="relative h-[450px] sm:h-[500px] md:h-[550px] pb-16 md:pb-20 flex items-center justify-center z-30 mt-8 md:mt-12" style={{ perspective: '1000px' }}>
          {teamMembers.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}

          {/* Navigation Controls */}
          <div className="absolute bottom-[-50px] md:bottom-[-60px] left-1/2 transform -translate-x-1/2 flex space-x-3 md:space-x-4">
            {teamMembers.map((member, index) => {
              const IconComponent = member.icon
              return (
                <motion.button
                  key={member.id}
                  onClick={() => setCurrentMember(index)}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 ${
                    index === currentMember 
                      ? 'bg-green-600 scale-110' 
                      : 'bg-gray-600 hover:bg-green-500'
                  }`}
                  whileHover={{ scale: index === currentMember ? 1.1 : 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconComponent className="w-4 h-4 md:w-5 md:h-5" />
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Team
