# Procesa Solutions - React Version

Una landing page moderna y interactiva construida con React, Vite, Tailwind CSS y Framer Motion.

## 🚀 Características

### ✨ Tecnologías Utilizadas
- **React 18** - Biblioteca de UI moderna
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Framework de CSS utility-first
- **Framer Motion** - Animaciones fluidas y profesionales
- **Lucide React** - Iconos modernos y consistentes

### 🎨 Características Visuales
- **Diseño Responsivo** - Optimizado para todos los dispositivos
- **Animaciones Avanzadas** - Transiciones suaves con Framer Motion
- **Carrusel 3D del Equipo** - Efecto 3D interactivo con hover flip
- **Dashboard Animado** - Datos en tiempo real con animaciones
- **Efectos de Parallax** - Elementos flotantes y partículas
- **Gradientes Modernos** - Paleta de colores profesional

### 🔧 Funcionalidades
- **Navegación Suave** - Scroll suave entre secciones
- **Auto-rotación Inteligente** - Pausa automática en hover
- **Formulario de Contacto** - Con validación y feedback
- **Efectos Interactivos** - Hover states y micro-interacciones
- **Optimización SEO** - Meta tags y estructura semántica

## 📦 Instalación

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Pasos de Instalación

1. **Navegar al directorio**
   ```bash
   cd opcion2
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción  
npm run build        # Construye para producción
npm run preview      # Previsualiza build de producción

# Servidor simple (alternativo)
npm run serve        # Servidor Python en puerto 3000
```

## 📁 Estructura del Proyecto

```
opcion2/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/        # Componentes React
│   │   ├── Navigation.jsx # Barra de navegación
│   │   ├── Hero.jsx      # Sección hero con dashboard
│   │   ├── Benefits.jsx  # Beneficios y ventajas
│   │   ├── Process.jsx   # Proceso de trabajo
│   │   ├── Services.jsx  # Portfolio de servicios
│   │   ├── Team.jsx      # Carrusel 3D del equipo
│   │   └── Contact.jsx   # Formulario de contacto
│   ├── hooks/            # Custom hooks (futuro)
│   ├── App.jsx           # Componente principal
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── index.html            # Template HTML
├── package.json          # Dependencias y scripts
├── tailwind.config.js    # Configuración Tailwind
├── vite.config.js        # Configuración Vite
└── README.md             # Este archivo
```

## 🎯 Componentes Principales

### Navigation
- Navegación responsive con menú móvil
- Efecto de transparencia en scroll
- Animaciones de entrada escalonadas

### Hero
- Dashboard animado con datos en tiempo real
- Efectos de partículas y red neuronal
- CTAs con micro-interacciones

### Team (Carrusel 3D)
- Carrusel circular con 3 miembros visibles
- Efecto flip en hover para mostrar detalles
- Auto-rotación con pausa inteligente
- Navegación por botones, teclado y touch

### Process
- Timeline interactiva con animaciones
- Layout alternado para mejor legibilidad
- Efectos de parallax en el fondo

## 🎨 Personalización

### Colores
Los colores se pueden modificar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#22c55e', // Verde principal
    600: '#16a34a', // Verde oscuro
    // ...
  }
}
```

### Animaciones
Las animaciones se controlan con Framer Motion:

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Contenido animado
</motion.div>
```

## 🚀 Despliegue

### Build de Producción
```bash
npm run build
```

### Despliegue en Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel --prod
```

### Despliegue en Netlify
1. Conectar repositorio en Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

## 📱 Responsive Design

- **Mobile First**: Diseñado primero para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Gestos táctiles en carrusel
- **Performance**: Optimizado para dispositivos móviles

## 🔧 Configuración Avanzada

### Variables de Entorno
Crear archivo `.env.local`:

```env
VITE_API_URL=https://api.procesasolutions.com
VITE_CONTACT_EMAIL=contacto@procesasolutions.com
```

### Configuración de Vite
Modificar `vite.config.js` para configuraciones específicas:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true // Para acceso desde red local
  }
})
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🆚 Comparación con Opción 1

| Característica | Opción 1 (HTML/CSS/JS) | Opción 2 (React) |
|----------------|-------------------------|-------------------|
| **Tecnología** | Vanilla JS + Tailwind | React + Framer Motion |
| **Mantenimiento** | Manual | Componentizado |
| **Animaciones** | CSS + JS básico | Framer Motion avanzado |
| **Escalabilidad** | Limitada | Alta |
| **Performance** | Muy rápida | Rápida |
| **Desarrollo** | Directo | Modular |
| **Bundle Size** | Mínimo | Moderado |

## 📞 Soporte

Para soporte técnico o consultas:
- Email: contacto@procesasolutions.com
- Documentación: [Docs](./docs/)
- Issues: [GitHub Issues](./issues/)

---

**Procesa Solutions** - Transformamos datos en decisiones 🚀
