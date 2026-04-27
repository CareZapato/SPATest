# 📚 Índice de Documentación

Bienvenido a la documentación completa de tu landing page SPA.

## 📖 Documentos Principales

### 1. [README.md](README.md) - Inicio Rápido
**Comienza aquí** si es tu primera vez con el proyecto.
- Instalación
- Ejecución
- Estructura del proyecto
- Tecnologías utilizadas
- Build para producción

### 2. [IMAGENES.md](IMAGENES.md) - Guía de Imágenes
Todo sobre las imágenes del proyecto.
- Dónde guardar las imágenes
- Nombres de archivos correctos
- Mapeo de uso de cada imagen
- Solución de problemas
- Alternativas con placeholders

### 3. [PERSONALIZACION.md](PERSONALIZACION.md) - Personalizar tu Sitio
Cómo hacer el sitio tuyo.
- Cambiar información del negocio
- Modificar servicios y precios
- Actualizar beneficios
- Cambiar colores y tipografía
- Personalizar textos
- Tips avanzados

### 4. [CHECKLIST.md](CHECKLIST.md) - Lista de Verificación
Tu guía paso a paso para la configuración completa.
- Configuración inicial ✓
- Imágenes ✓
- Información del negocio ✓
- Pruebas de funcionalidad ✓
- Preparación para deploy ✓

## 🚀 Inicio Rápido (3 pasos)

```bash
# 1. Instalar dependencias
npm install

# 2. Colocar imágenes en public/assets/

# 3. Ejecutar
npm run dev
```

## 📂 Estructura del Proyecto

```
SPAWeb/
│
├── 📄 Documentación
│   ├── README.md              # Inicio rápido
│   ├── IMAGENES.md            # Guía de imágenes
│   ├── PERSONALIZACION.md     # Personalización
│   └── CHECKLIST.md           # Lista de verificación
│
├── 📁 public/
│   └── assets/                # ← Aquí van las imágenes
│
├── 📁 src/
│   ├── components/            # Componentes React
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── Services/
│   │   ├── NeedSelector/
│   │   ├── Benefits/
│   │   ├── Experience/
│   │   ├── OurSpace/
│   │   ├── VisualTour3D/     # Recorrido 3D suave
│   │   ├── Gallery/
│   │   ├── Booking/          # Sistema de reservas
│   │   ├── ContactForm/
│   │   ├── Location/         # Mapa
│   │   └── Footer/
│   │
│   ├── data/                  # Data JSON
│   │   ├── services.json     # ← Servicios del spa
│   │   ├── benefits.json     # ← Promociones
│   │   └── businessInfo.json # ← Info del negocio
│   │
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   │
│   ├── types/                 # TypeScript types
│   │
│   ├── styles/
│   │   └── global.css        # ← Colores y estilos
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🎯 Flujo de Trabajo Recomendado

### Para Primeros Pasos:
1. Lee [README.md](README.md)
2. Ejecuta `npm install`
3. Sigue [IMAGENES.md](IMAGENES.md) para las imágenes
4. Ejecuta `npm run dev`

### Para Personalizar:
1. Revisa [PERSONALIZACION.md](PERSONALIZACION.md)
2. Edita `src/data/businessInfo.json`
3. Edita `src/data/services.json`
4. Personaliza colores en `src/styles/global.css`

### Para Verificar:
1. Sigue [CHECKLIST.md](CHECKLIST.md)
2. Marca cada ítem completado
3. Prueba en diferentes dispositivos

### Para Deploy:
1. Completa el checklist
2. Ejecuta `npm run build`
3. Sube la carpeta `dist/` a tu hosting

## 🎨 Características Principales

### ✅ Diseño "Funcional Sereno"
- Paleta de colores cálida y profesional
- Tipografía elegante (serif + sans-serif)
- Espacios ordenados y limpios

### ✅ 13 Secciones Completas
1. Header fijo elegante
2. Hero con CTA principal
3. Servicios con cards animadas
4. Selector de necesidades
5. Beneficios y promociones
6. Experiencia sensorial
7. Nuestro espacio
8. Recorrido visual 3D suave ⭐
9. Galería de imágenes
10. Sistema de reservas completo ⭐
11. Formulario de consultas
12. Ubicación con mapa
13. Footer informativo

### ✅ Sistema de Reservas Funcional
- Selección de servicio
- Fecha y hora
- Datos del cliente
- Guardado en LocalStorage
- Confirmación visual

### ✅ Animaciones Elegantes
- Framer Motion integrado
- Fade-in suaves
- Parallax sutiles
- Efecto 3D en recorrido visual
- Hovers delicados

### ✅ Responsive Design
- Desktop
- Tablet
- Móvil
- Touch-friendly

## 🛠️ Tecnologías

- **React 18** - UI Library
- **Vite** - Build tool ultrarrápido
- **TypeScript** - Type safety
- **Framer Motion** - Animaciones
- **CSS Modules** - Estilos encapsulados
- **LocalStorage** - Persistencia de datos

## 📱 Navegación entre Documentos

- **¿Primera vez?** → [README.md](README.md)
- **¿Necesitas poner imágenes?** → [IMAGENES.md](IMAGENES.md)
- **¿Quieres personalizar?** → [PERSONALIZACION.md](PERSONALIZACION.md)
- **¿Listo para configurar?** → [CHECKLIST.md](CHECKLIST.md)

## 💡 Tips Rápidos

### Cambiar nombre del spa:
```
src/data/businessInfo.json → "nombre"
src/components/Header/Header.tsx → línea 28
src/components/Footer/Footer.tsx → línea 17
```

### Cambiar precios:
```
src/data/services.json → "precioEstimado"
```

### Cambiar colores:
```
src/styles/global.css → variables CSS
```

### Ver reservas guardadas:
```
F12 → Application → LocalStorage → spa_bookings
```

## 🆘 Soporte

### Problemas comunes:

**El sitio no carga:**
- Verifica que ejecutaste `npm install`
- Asegúrate de estar en la carpeta correcta
- Revisa la consola (F12) para errores

**Las imágenes no se ven:**
- Verifica que están en `public/assets/`
- Verifica los nombres de archivo
- Recarga con Ctrl+F5

**Los cambios no se reflejan:**
- Guarda el archivo
- El servidor debería recargar automáticamente
- Si no, detén y vuelve a ejecutar `npm run dev`

## 📞 Contacto del Proyecto

Este es un proyecto personalizado para tu spa.
Todos los archivos son editables y están comentados.

**Estructura modular**: Cada componente es independiente
**Data separada**: Fácil de actualizar sin tocar código
**TypeScript**: Detecta errores antes de ejecutar
**Documentación completa**: Todo está explicado

## 🎉 ¡Listo para Empezar!

```bash
npm run dev
```

Abre: **http://localhost:5173**

---

**Última actualización:** 26 de abril de 2026
**Versión:** 1.0.0
**Estado:** ✅ Completo y funcional

---

💚 Hecho con calma y propósito para tu spa 🌿
