# Procesa Solutions Landing Page v3

## Descripción
Landing page moderna para Procesa Solutions construida con React + TypeScript + Vite, inspirada en el diseño de Astronomer.io con animaciones fluidas y efectos visuales atractivos.

## Características

### 🎨 Diseño
- Diseño responsivo inspirado en Astronomer.io
- Paleta de colores corporativa (azul marino a azul claro, rojo vino a claro)
- Efectos visuales modernos con animaciones suaves
- Componentes con hover effects y transiciones

### 🚀 Tecnologías
- **React 18** - Framework de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de CSS
- **Lucide React** - Iconos modernos
- **Framer Motion** - Animaciones (pendiente de implementar)

### 📱 Secciones
1. **Header** - Navegación fija con efecto de scroll
2. **Hero** - Sección principal con propuestas de valor y dashboard mockup
3. **Services** - Tres niveles de servicio con cards interactivas
4. **Products** - Productos ZKALO, KREXKO y DATIXK con visualizaciones
5. **Team** - Perfiles del equipo con especializaciones
6. **Contact** - Formulario de contacto con beneficios y garantías
7. **Footer** - Links organizados y información adicional

### 🎯 Efectos Especiales
- Elementos flotantes animados en el background
- Cards con hover effects y transformaciones
- Gradientes dinámicos y glass effects
- Animaciones de entrada progresivas
- Scroll suave entre secciones

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Header.tsx      # Navegación principal
│   ├── Hero.tsx        # Sección hero con animaciones
│   ├── Services.tsx    # Servicios con cards interactivas
│   ├── Products.tsx    # Productos con mockups
│   ├── Team.tsx        # Equipo con perfiles
│   ├── Contact.tsx     # Formulario de contacto
│   └── Footer.tsx      # Footer completo
├── App.tsx             # Componente principal
├── main.tsx           # Punto de entrada
└── index.css          # Estilos globales y Tailwind
```

## Paleta de Colores

```css
/* Primarios */
primary-900: #1e3a8a  /* Azul marino */
primary-500: #3b82f6  /* Azul medio */

/* Secundarios */
secondary-500: #0ea5e9 /* Celeste */

/* Acentos */
accent-600: #dc2626   /* Rojo vino */
accent-400: #f87171   /* Rojo claro */
```

## Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview del build
- `npm run lint` - Linting del código

## Contenido Base
Todo el contenido está basado en el archivo `procesa-solutions-content.md` sin agregar información adicional, manteniendo fidelidad al brief original.

---

**Desarrollado con ❤️ para Procesa Solutions**