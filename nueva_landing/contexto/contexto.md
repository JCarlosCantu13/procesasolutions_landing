# Contexto para Landing Page - Empresa de Datos

## Objetivo Principal
Crear una landing page moderna, innovadora y visualmente impactante para una empresa especializada en datos, utilizando las mejores prácticas de desarrollo web y diseño UX/UI.

## Especificaciones Técnicas
- **Framework CSS:** Tailwind CSS
- **Lenguaje de marcado:** HTML5 semántico
- **Enfoque:** Responsive design (mobile-first)
- **Efectos:** Animaciones modernas y micro-interacciones
- **Performance:** Optimización para carga rápida y SEO

## Perfil del Desarrollador Requerido
Desarrollador de élite nivel top tech con experiencia en:
- Desarrollo frontend avanzado
- Diseño de experiencias de usuario excepcionales
- Implementación de efectos visuales modernos
- Optimización de performance web
- Mejores prácticas de accesibilidad

## Características de Diseño Requeridas

### Estilo Visual
- **Tema:** Futurista y tecnológico, relacionado con datos y analytics
- **Paleta de colores:** 
  - **Primario:** Azul marino (navy blue) - para elementos principales y fondos oscuros
  - **Secundario:** Verde claro suave (no chillante) - para acentos y elementos destacados
  - **Texto:** Negro sobre fondos blancos/claros, blanco sobre fondos oscuros
  - **Fondos:** Combinación de blanco, azul marino y tonos neutros
- **Tipografía:** Limpia, legible y profesional con alto contraste
- **Elementos visuales:** Gráficos relacionados con datos, dashboards, visualizaciones

### Efectos y Animaciones
- Animaciones de entrada suaves (fade-in, slide-in)
- Efectos de hover interactivos
- Parallax scrolling sutil
- Animaciones de contadores para métricas
- Efectos de partículas o elementos flotantes relacionados con datos
- Transiciones fluidas entre secciones
- Loading animations elegantes

## Estructura de la Landing Page

### 1. Header/Navigation
- Logo de la empresa
- Menú de navegación sticky
- CTA principal destacado
- Hamburger menu para mobile

### 2. Hero Section
- Headline impactante sobre servicios de datos
- Subtítulo explicativo
- CTA primario prominente
- Elemento visual llamativo (animación, gráfico de datos)
- Indicador de scroll down

### 3. Sección de Valor/Beneficios
- Título de sección
- 3-4 beneficios clave con iconos
- Breve descripción de cada beneficio
- Animaciones al hacer scroll

### 4. Servicios/Productos
- Grid de servicios principales
- Cards interactivas con hover effects
- Iconografía relacionada con datos y analytics
- CTAs secundarios

### 5. Casos de Éxito/Métricas
- Contadores animados con números impactantes
- Testimonios o logos de clientes
- Gráficos de resultados
- Elementos visuales de datos

### 6. Equipo
- Fotos del equipo (usar las imágenes disponibles en /images/team/)
- **María Elena Recalde** - CEO (Chief Executive Officer) - `maria-elena.jpg`
- **Agustina Ivanna Ruston** - CPO (Chief Product Officer) - `agustina-ivanna.jpg`
- **Juan Carlos Cantu** - CTO (Chief Technology Officer) - `juan-carlos.jpg`
- Breve descripción de experiencia y expertise de cada rol
- Cards del equipo con hover effects

### 7. Tecnologías/Stack
- Logos de tecnologías utilizadas
- Animaciones de aparición
- Tooltips informativos

### 8. Call to Action Final
- Sección destacada con fondo diferenciado
- Formulario de contacto o demo
- Múltiples opciones de contacto

### 9. Footer
- Información de contacto
- Links importantes
- Redes sociales
- Copyright

## Recursos Disponibles

### Documentos de Referencia
**IMPORTANTE:** Revisar y extraer información de los siguientes PDFs ubicados en `/doc/`:
- `PPT.pdf` (2.7 MB) - Contiene información de la presentación principal
- `PPT_Comercial.pdf` (100 MB) - Documento comercial extenso con detalles del negocio

### Imágenes del Equipo
Disponibles en `/images/team/`:
- `maria-elena.jpg` - **María Elena Recalde, CEO** - Liderazgo ejecutivo y visión estratégica
- `agustina-ivanna.jpg` - **Agustina Ivanna Ruston, CPO** - Desarrollo de productos y experiencia de usuario
- `juan-carlos.jpg` - **Juan Carlos Cantu, CTO** - Arquitectura tecnológica y desarrollo técnico

#### Estructura sugerida para la sección de equipo:
- Grid de 3 columnas (responsive a 1 columna en mobile)
- Cards circulares o cuadradas con las fotos
- Nombres prominentes con roles debajo
- Breve descripción del área de expertise
- Efectos hover que revelen más información
- Iconos de LinkedIn o redes profesionales (opcional)

## Instrucciones Específicas para el Desarrollador

### 1. Análisis Inicial
- Revisar completamente ambos PDFs para extraer:
  - Información de la empresa y servicios
  - Propuesta de valor
  - Casos de uso específicos
  - Métricas y resultados
  - Información del equipo
  - Tecnologías utilizadas

### 2. Implementación Técnica
- Utilizar Tailwind CSS para todos los estilos
- Implementar HTML5 semántico con estructura accesible
- Crear componentes reutilizables
- Optimizar imágenes y recursos
- Implementar lazy loading para mejor performance

#### Paleta de Colores en Tailwind CSS
- **Azul marino:** `bg-slate-800`, `bg-slate-900`, `bg-blue-900`, `bg-navy-900` (personalizado)
- **Verde claro suave:** `bg-emerald-100`, `bg-green-100`, `bg-teal-100`, `text-emerald-600`
- **Texto sobre fondo claro:** `text-gray-900`, `text-black`
- **Texto sobre fondo oscuro:** `text-white`, `text-gray-100`
- **Acentos y botones:** Combinaciones de azul marino y verde claro
- **Hover states:** Variaciones más claras u oscuras de los colores principales

### 3. Efectos y Animaciones
- Utilizar CSS transforms y transitions
- Implementar Intersection Observer para animaciones on-scroll
- Crear micro-interacciones que mejoren la UX
- Asegurar que las animaciones no afecten la performance

### 4. Responsive Design
- Diseño mobile-first
- Breakpoints estándar de Tailwind
- Optimización para tablets y desktop
- Testing en múltiples dispositivos

### 5. Optimización
- Minimizar CSS y JavaScript
- Optimizar imágenes (WebP cuando sea posible)
- Implementar meta tags para SEO
- Asegurar accesibilidad (WCAG guidelines)

## Entregables Esperados
1. Archivo HTML principal (`index.html`)
2. Archivos CSS compilados (si es necesario)
3. JavaScript para interactividad
4. Imágenes optimizadas
5. README con instrucciones de setup
6. Documentación de componentes utilizados

## Criterios de Éxito
- Diseño visualmente impactante y profesional
- Experiencia de usuario fluida e intuitiva
- Performance óptimo (PageSpeed > 90)
- Completamente responsive
- Accesible y semánticamente correcto
- Efectos que agreguen valor sin distraer del contenido

---

**Nota:** Este prompt debe ser utilizado por un desarrollador frontend experimentado que pueda interpretar los requisitos técnicos y de diseño para crear una landing page de nivel profesional que represente adecuadamente una empresa de datos moderna e innovadora.
