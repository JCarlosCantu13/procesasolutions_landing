// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background change on scroll
let lastScrollY = window.scrollY;
const header = document.querySelector('header');

function handleScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        header.classList.add('bg-white/98');
        header.classList.remove('bg-white/95');
    } else {
        header.classList.add('bg-white/95');
        header.classList.remove('bg-white/98');
    }
    
    lastScrollY = currentScrollY;
}

// Debounced scroll handler
let ticking = false;
function onScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', onScroll);

// Contact form handling
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simple validation
    if (!data.nombre || !data.email || !data.empresa) {
        alert('Por favor, completa todos los campos requeridos.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Por favor, ingresa un email válido.');
        return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('¡Gracias por tu interés! Te contactaremos pronto para agendar tu consultoría gratuita.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add fade-in animation class
const style = document.createElement('style');
style.textContent = `
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .pulse-animation {
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(1.1);
            opacity: 0.8;
        }
    }
`;
document.head.appendChild(style);

// Service card hover effects
const serviceCards = document.querySelectorAll('.bg-white.rounded-2xl');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Team card interactions
const teamCards = document.querySelectorAll('.team-card');
teamCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const avatar = this.querySelector('.gradient-blue, .gradient-red');
        if (avatar) {
            avatar.style.transform = 'scale(1.05)';
            avatar.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const avatar = this.querySelector('.gradient-blue, .gradient-red');
        if (avatar) {
            avatar.style.transform = 'scale(1)';
        }
    });
});

// Add loading animation for logo
const logoImage = document.querySelector('.logo-image');
if (logoImage) {
    logoImage.addEventListener('load', function() {
        this.style.opacity = '1';
        this.style.transition = 'opacity 0.3s ease';
    });
    
    logoImage.addEventListener('error', function() {
        console.log('Logo image failed to load');
        // Fallback: hide the image if it fails to load
        this.style.display = 'none';
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Add initial fade-in to hero section
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        heroSection.classList.add('animate-fade-in');
    }
    
    // Stagger animation for service cards
    const cards = document.querySelectorAll('.bg-white.rounded-2xl');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
        
        // Initially hide cards
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
    });
});

// Add interactive hover effects to buttons
const buttons = document.querySelectorAll('button, .bg-primary, .bg-accent, .bg-secondary');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add click ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Add ripple effect to all buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', createRipple);
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
});

console.log('Procesa Solutions website loaded successfully!');

// Chart animations with Intersection Observer
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const chartContainer = entry.target;
            
            // Animate chart bars
            const chartBars = chartContainer.querySelectorAll('.chart-bar-blue, .chart-bar-red');
            chartBars.forEach((bar, index) => {
                // Remove animate class first
                bar.classList.remove('animate');
                
                // Add animate class with delay
                setTimeout(() => {
                    bar.classList.add('animate');
                    bar.style.animationDelay = `${index * 0.2}s`;
                }, index * 100);
            });
            
            // Animate pulse dots
            const pulseDots = chartContainer.querySelectorAll('.pulse-animation');
            pulseDots.forEach((dot, index) => {
                dot.style.animation = 'none';
                dot.offsetHeight; // Trigger reflow
                setTimeout(() => {
                    dot.style.animation = 'pulse 2s infinite';
                    dot.style.animationDelay = `${index * 0.5}s`;
                }, 200);
            });
            
            // Animate stats cards
            const statsCards = chartContainer.querySelectorAll('.stats-card');
            statsCards.forEach((card, index) => {
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                setTimeout(() => {
                    card.style.animation = 'slideInRight 1.8s ease-out forwards';
                    card.style.animationDelay = `${index * 0.3}s`;
                }, 300);
            });
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

// Observe chart containers
document.addEventListener('DOMContentLoaded', function() {
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
        chartObserver.observe(container);
    });
    
    // Also observe the hero section for initial chart animation
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        chartObserver.observe(heroSection);
    }
});

// Enhanced chart bar animation function
function resetAndAnimateCharts() {
    const chartBars = document.querySelectorAll('.chart-bar-blue, .chart-bar-red');
    
    chartBars.forEach((bar, index) => {
        // Reset animation
        bar.classList.remove('animate');
        
        // Add animate class with delay
        setTimeout(() => {
            bar.classList.add('animate');
            bar.style.animationDelay = `${index * 0.2}s`;
        }, index * 150);
    });
}

// Add manual trigger for chart animations (useful for testing)
window.triggerChartAnimations = function() {
    console.log('Triggering chart animations...');
    resetAndAnimateCharts();
    
    // Also trigger pulse animations
    const pulseDots = document.querySelectorAll('.pulse-animation');
    pulseDots.forEach((dot, index) => {
        dot.style.animation = 'none';
        dot.offsetHeight; // Trigger reflow
        setTimeout(() => {
            dot.style.animation = 'pulse 2s infinite';
            dot.style.animationDelay = `${index * 0.5}s`;
        }, 100);
    });
};

// Auto-trigger chart animations on page load
setTimeout(() => {
    window.triggerChartAnimations();
}, 1000);

// Also trigger when window is fully loaded
window.addEventListener('load', () => {
    setTimeout(() => {
        window.triggerChartAnimations();
    }, 500);
});

// Add a button to manually trigger animations (for testing)
document.addEventListener('DOMContentLoaded', function() {
    // Create a debug button (only in development)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const debugBtn = document.createElement('button');
        debugBtn.textContent = 'Trigger Animations';
        debugBtn.style.position = 'fixed';
        debugBtn.style.bottom = '20px';
        debugBtn.style.right = '20px';
        debugBtn.style.zIndex = '9999';
        debugBtn.style.padding = '10px';
        debugBtn.style.backgroundColor = '#1e3a8a';
        debugBtn.style.color = 'white';
        debugBtn.style.border = 'none';
        debugBtn.style.borderRadius = '5px';
        debugBtn.style.cursor = 'pointer';
        debugBtn.onclick = () => window.triggerChartAnimations();
        document.body.appendChild(debugBtn);
    }
});