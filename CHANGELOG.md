# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-01-24

### Agregado
- Landing page completa para SPA con 12 componentes principales
- **Header**: Navegación fija con scroll suave a secciones
- **Hero**: Banner principal de bienvenida
- **Services**: Catálogo de servicios con imágenes
- **NeedSelector**: Selector interactivo de necesidades
- **Benefits**: Sección de beneficios del spa
- **Experience**: Carrusel de experiencias sensoriales (Vista, Olfato, Tacto, Oído)
  - Navegación entre sentidos con transiciones animadas
  - Panel informativo con descripciones detalladas
  - Diseño optimizado sin scroll vertical (100vh)
- **OurSpace**: Presentación de las instalaciones
- **Journey**: Banner rotativo automático mostrando el recorrido del cliente
  - Auto-rotación cada 5 segundos
  - Texto centrado horizontal y verticalmente
- **Booking**: Formulario de reserva de sesiones con selector de fecha/hora
- **ContactForm**: Formulario de contacto para consultas
- **Location**: Mapa y datos de ubicación
- **Footer**: Pie de página con información de contacto
- Sistema de persistencia local con `useLocalStorage` hook
- Diseño responsive optimizado para móviles (breakpoints: 968px, 768px, 480px)
- Animaciones con Framer Motion (transiciones optimizadas 50% más rápidas)
- Paleta de colores personalizada con variables CSS
  - Beige (#EFE6DD), Verde (#B7C9D3), Azul grisáceo (#A9C5D3), Marrón (#9B7A5A)
- Tipografías: Cormorant Garamond (títulos) e Inter (cuerpo)
- Organización de imágenes en carpetas estructuradas (/public/assets/)
- Tooltip con versión del programa en el título de la aplicación

### Técnico
- React 18.2.0 con TypeScript 5.2.2
- Vite 5.0.8 como bundler y servidor de desarrollo
- Framer Motion 10.16.16 para animaciones
- CSS puro con custom properties
- Interfaces TypeScript para tipado seguro
- Configuración estricta de TypeScript
