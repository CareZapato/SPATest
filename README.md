# Spa Landing Page

Landing page elegante y funcional para un SPA pequeño, con enfoque en bienestar estético y alivio corporal.

## 🌿 Concepto: "Funcional Sereno"

Una experiencia cálida, profesional, realista y cercana. Diseñada para transmitir calma, confianza, orden y facilidad para reservar.

## 🚀 Tecnologías

- **React** + **Vite**
- **TypeScript**
- **CSS Modules**
- **Framer Motion** para animaciones elegantes
- **LocalStorage** para persistencia de datos
- Arquitectura modular por componentes

## 📦 Instalación

```bash
npm install
```

## 🏃‍♂️ Ejecución

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
src/
├── assets/               # Imágenes y recursos estáticos
├── components/           # Componentes React
│   ├── Header/
│   ├── Hero/
│   ├── Services/
│   ├── NeedSelector/
│   ├── Benefits/
│   ├── Experience/
│   ├── OurSpace/
│   ├── VisualTour3D/
│   ├── Gallery/
│   ├── Booking/
│   ├── ContactForm/
│   ├── Location/
│   └── Footer/
├── data/                 # Data JSON mockeada
│   ├── services.json
│   ├── benefits.json
│   └── businessInfo.json
├── hooks/                # Custom hooks
│   └── useLocalStorage.ts
├── types/                # Tipos TypeScript
│   ├── service.ts
│   ├── booking.ts
│   ├── client.ts
│   ├── consultation.ts
│   ├── benefit.ts
│   └── businessInfo.ts
├── styles/               # Estilos globales
│   └── global.css
├── App.tsx
└── main.tsx
```

## 🎨 Paleta de Colores

- **Beige cálido:** `#EFE6DD`
- **Blanco cálido:** `#FAF8F4`
- **Verde tenue:** `#B7C9B2`
- **Azul grisáceo:** `#A9C5D3`
- **Marrón madera:** `#9B7A5A`
- **Texto principal:** `#2F3430`

## 📸 Imágenes

Las imágenes deben colocarse en la carpeta `public/assets/` con los siguientes nombres:

- `img1.jpg` - Bandeja con sales, velas, flor y accesorios
- `img2.jpg` - Aceite, toallas, piedras y vela
- `img3.jpg` - Camilla sencilla en habitación clara
- `img4.jpg` - Recepción con sillón azul
- `img6.jpg` - Sala cálida con camilla
- `img7.jpg` - Velas, difusor y toalla
- `img8.jpg` - Toallas, aceites y piedras
- `img9.jpg` - Persona recibiendo masaje
- `img11.jpg` - Aceites y elementos de masaje

## ✨ Funcionalidades

### ✅ Sistema de Reservas
- Selección de servicio
- Selección de fecha y hora
- Formulario de datos del cliente
- Guardado en LocalStorage
- Confirmación visual

### ✅ Formulario de Consultas
- Envío de preguntas y consultas
- Guardado en LocalStorage
- Mensaje de confirmación

### ✅ Experiencia Visual
- Animaciones suaves con Framer Motion
- Recorrido visual 3D con efecto parallax
- Transiciones elegantes entre secciones
- Efectos hover sutiles

### ✅ Responsive Design
- Totalmente adaptable a móviles y tablets
- Navegación optimizada

## 🗺️ Ubicación

La dirección configurada es:
**Av. Manuel Antonio Matta 0695, Quilicura, Santiago, Chile**

Puedes modificarla en: `src/data/businessInfo.json`

## 📝 Datos Mockeados

Todos los datos están en formato JSON y preparados para migración futura a API:

- **Servicios:** 6 tipos de masajes
- **Beneficios:** 4 promociones activas
- **Reservas:** Guardadas en LocalStorage
- **Consultas:** Guardadas en LocalStorage

## 🔧 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## 📱 Contacto

Para modificar la información de contacto, edita el archivo:
`src/data/businessInfo.json`

---

**Diseñado con calma y propósito** 🌿
