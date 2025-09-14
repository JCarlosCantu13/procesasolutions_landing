# Procesa - Landing Page

Una landing page moderna y profesional para Procesa, empresa líder en soluciones de datos y analytics.

## 🚀 Características

- **Diseño Moderno**: Interfaz futurista y tecnológica con efectos visuales avanzados
- **Responsive**: Completamente adaptable a todos los dispositivos (mobile-first)
- **Animaciones**: Efectos suaves de entrada, hover effects y contadores animados
- **Performance**: Optimizado para carga rápida y SEO
- **Accesibilidad**: Cumple con estándares WCAG para accesibilidad web

## 🎨 Paleta de Colores

- **Azul Marino**: `#0f172a` (navy-900), `#1e293b` (navy-800) - Fondos principales
- **Verde Claro**: `#16a34a` (data-green-600), `#dcfce7` (data-green-100) - Acentos y CTAs
- **Texto**: Negro sobre fondos claros, blanco sobre fondos oscuros
- **Fondos**: Combinación de blanco, azul marino y tonos neutros

## 📱 Secciones Incluidas

1. **Header/Navigation** - Menú sticky con logo y navegación
2. **Hero Section** - Sección principal con CTA y dashboard animado
3. **Beneficios** - 4 beneficios clave con iconos y animaciones
4. **Servicios** - 6 servicios principales en cards interactivas
5. **Métricas** - Contadores animados y testimonios de clientes
6. **Equipo** - Perfiles del equipo directivo con fotos
7. **Tecnologías** - Stack tecnológico con iconos
8. **Contacto** - Formulario y información de contacto
9. **Footer** - Links importantes y redes sociales

## 👥 Equipo

- **María Elena Recalde** - CEO (Chief Executive Officer)
- **Agustina Ivanna Ruston** - CPO (Chief Product Officer)
- **Juan Carlos Cantu** - CTO (Chief Technology Officer)

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **Tailwind CSS** - Framework CSS utility-first
- **JavaScript Vanilla** - Interactividad y animaciones
- **Font Awesome** - Iconografía
- **CSS Grid & Flexbox** - Layout responsive

## 📦 Instalación y Uso

### Opción 1: Abrir directamente
```bash
# Simplemente abre el archivo index.html en tu navegador
open index.html
```

### Opción 2: Servidor local (recomendado)
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
npx http-server

# Con PHP
php -S localhost:8000
```

Luego visita `http://localhost:8000` en tu navegador.

## 🎯 Funcionalidades JavaScript

### Navegación
- Menú móvil responsive
- Scroll suave entre secciones
- Navbar con efecto blur al hacer scroll

### Animaciones
- Contadores animados en la sección de métricas
- Efectos de entrada con Intersection Observer
- Partículas flotantes en el hero
- Hover effects en cards y botones

### Interactividad
- Formulario de contacto funcional
- Efectos de hover en elementos
- Transiciones suaves

## 📊 Métricas y Resultados

La página incluye métricas impactantes:
- **250%** - Incremento promedio en ROI
- **150+** - Proyectos completados
- **99.9%** - Precisión en modelos
- **24/7** - Soporte especializado

## 🎨 Efectos Visuales

### Animaciones CSS
- `fade-in`: Entrada suave de elementos
- `slide-up`: Deslizamiento desde abajo
- `float`: Movimiento flotante para partículas
- `counter`: Animación de contadores
- `pulse-slow`: Pulso lento para elementos destacados

### Efectos Interactivos
- Cards con elevación al hover
- Botones con transformación de escala
- Logos tecnológicos con filtros
- Overlays en fotos del equipo

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Adaptaciones Móviles
- Menú hamburguesa
- Grid de 1 columna para servicios
- Tamaños de fuente escalables
- Espaciado optimizado

## 🔧 Personalización

### Cambiar Colores
Modifica las variables de color en la configuración de Tailwind:
```javascript
colors: {
    'navy': {
        800: '#1e293b',
        900: '#0f172a'
    },
    'data-green': {
        100: '#dcfce7',
        600: '#16a34a'
    }
}
```

### Agregar Nuevas Secciones
1. Crea el HTML con estructura semántica
2. Aplica clases de Tailwind para estilos
3. Agrega animaciones con CSS o JavaScript
4. Incluye en la navegación si es necesario

### Modificar Contenido
- **Textos**: Edita directamente en el HTML
- **Imágenes**: Reemplaza en la carpeta `../images/team/`
- **Métricas**: Cambia los valores en `data-target`
- **Servicios**: Modifica las cards en la sección correspondiente

## 🖼️ Imágenes del Equipo

Las imágenes del equipo se cargan desde `../images/team/`:
- `maria-elena.jpg` - María Elena Recalde (CEO)
- `agustina-ivanna.jpg` - Agustina Ivanna Ruston (CPO)
- `juan-carlos.jpg` - Juan Carlos Cantu (CTO)

Si las imágenes no están disponibles, se muestra un placeholder SVG automáticamente.

## 🚀 Optimizaciones

### Performance
- Lazy loading de imágenes
- CSS y JavaScript minificados en producción
- Uso de CDN para librerías externas
- Optimización de imágenes (WebP recomendado)

### SEO
- Meta tags optimizados
- Estructura semántica HTML5
- Alt text en imágenes
- Schema markup (recomendado para producción)

## 📞 Contacto

Para soporte o consultas sobre esta landing page:
- **Email**: contacto@procesa.com
- **Teléfono**: +1 (555) 123-4567
- **Ubicación**: Ciudad de México, México

## 📄 Licencia

Este proyecto está desarrollado para Procesa. Todos los derechos reservados.

---

**Desarrollado con ❤️ para Procesa - Transformando datos en decisiones inteligentes**
