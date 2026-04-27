# 🎯 Guía de Personalización

Este documento te ayudará a personalizar la landing page del SPA según tus necesidades.

## 📝 Cambiar Información del Negocio

Edita el archivo: `src/data/businessInfo.json`

```json
{
  "nombre": "Spa Sereno",  // ← Cambia el nombre de tu spa
  "direccion": "Tu dirección completa aquí",  // ← Tu dirección
  "telefono": "+56 9 XXXX XXXX",  // ← Tu teléfono
  "email": "tu@email.com",  // ← Tu email
  "horarios": {
    "Lunes a Viernes": "10:00 - 20:00 hrs",  // ← Tus horarios
    "Sábado": "10:00 - 17:00 hrs",
    "Domingo": "Cerrado"
  },
  "coordenadas": {
    "lat": -33.3607,  // ← Coordenadas de tu ubicación
    "lng": -70.7344
  }
}
```

## 💆 Modificar Servicios

Edita el archivo: `src/data/services.json`

Cada servicio tiene esta estructura:

```json
{
  "id": "masaje-relajante",  // ID único
  "nombre": "Masaje Relajante",  // Nombre del servicio
  "descripcion": "Descripción detallada...",
  "duracion": "60 minutos",
  "precioEstimado": "$35.000",  // ← Cambia el precio
  "beneficios": [
    "Beneficio 1",
    "Beneficio 2"
  ],
  "intensidad": "suave",  // suave | medio | profundo
  "recomendadoPara": ["Perfil 1", "Perfil 2"],
  "imagen": "/assets/img2.jpg",  // Ruta a la imagen
  "cta": "Reservar sesión"
}
```

## 🎁 Modificar Beneficios y Promociones

Edita el archivo: `src/data/benefits.json`

```json
{
  "id": "benefit-primera-reserva",
  "nombre": "Primera Reserva con Descuento",
  "descripcion": "15% de descuento en tu primera sesión",
  "tipo": "descuento",  // descuento | pack | referido | frecuente
  "porcentajeDescuento": 15,  // ← Cambia el porcentaje
  "activo": true  // true o false
}
```

## 🎨 Cambiar Colores

Edita el archivo: `src/styles/global.css`

```css
:root {
  --color-beige: #EFE6DD;      /* ← Beige cálido */
  --color-white-warm: #FAF8F4;  /* ← Blanco cálido */
  --color-green: #B7C9B2;       /* ← Verde tenue */
  --color-blue-gray: #A9C5D3;   /* ← Azul grisáceo */
  --color-brown: #9B7A5A;       /* ← Marrón madera */
  --color-text: #2F3430;        /* ← Texto principal */
}
```

## ✍️ Cambiar Textos Principales

### Hero (Sección principal)

Edita: `src/components/Hero/Hero.tsx`

```tsx
<h1>Relajación con propósito.<br />Bienestar real para tu cuerpo.</h1>
<p className="hero-subtitle">
  Sesiones de masaje pensadas para aliviar tensiones...
</p>
```

### Nombre del Negocio en Header

Edita: `src/components/Header/Header.tsx`

```tsx
<div className="logo">
  <h3>Spa Sereno</h3>  {/* ← Cambia aquí */}
</div>
```

### Footer

Edita: `src/components/Footer/Footer.tsx`

```tsx
<h3>Spa Sereno</h3>  {/* ← Nombre del spa */}
<p>Relajación con propósito. Bienestar real para tu cuerpo.</p>
```

## 🖼️ Cambiar Imágenes

Las imágenes se encuentran en: `public/assets/`

Para cambiar una imagen:
1. Reemplaza el archivo en `public/assets/`
2. Mantén el mismo nombre O actualiza la ruta en el componente

Ejemplo en `Hero.tsx`:
```tsx
<img src="/assets/img3.jpg" alt="..." />
```

## 🗺️ Actualizar Mapa

El mapa usa las coordenadas de `businessInfo.json`

Para obtener tus coordenadas:
1. Ve a Google Maps
2. Haz clic derecho en tu ubicación
3. Copia las coordenadas
4. Actualiza en `businessInfo.json`

## ⚙️ Funcionalidades Avanzadas

### Cambiar horarios disponibles para reservas

Edita: `src/components/Booking/Booking.tsx`

```tsx
const availableHours = [
  '10:00', '11:00', '12:00', '13:00', '14:00',  // ← Modifica aquí
  '15:00', '16:00', '17:00', '18:00', '19:00'
];
```

### Modificar motivos de consulta

Edita: `src/components/ContactForm/ContactForm.tsx`

```tsx
<select name="motivo" ...>
  <option value="">Selecciona una opción</option>
  <option value="informacion">Información sobre servicios</option>
  <option value="precios">Consulta de precios</option>
  {/* Agrega más opciones aquí */}
</select>
```

## 📱 Redes Sociales

Edita `businessInfo.json`:

```json
"redesSociales": {
  "instagram": "@tuspa",  // ← Tu Instagram
  "facebook": "TuSpaPage"  // ← Tu Facebook
}
```

Y en `Footer.tsx`:
```tsx
<div className="footer-social">
  <span>@tuspa</span>  {/* ← Actualiza aquí también */}
</div>
```

## 🔧 Tips de Personalización

### 1. Mantén la coherencia visual
- Usa la misma familia de colores
- Mantén el espaciado consistente
- No mezcles demasiados estilos tipográficos

### 2. Optimiza las imágenes
- Usa formato WebP cuando sea posible
- Comprime las imágenes antes de subirlas
- Mantén un tamaño razonable (< 500KB por imagen)

### 3. Prueba en diferentes dispositivos
```bash
npm run dev
```
Luego abre el navegador y prueba con:
- Desktop (F12 → Toggle device toolbar)
- Tablet
- Móvil

### 4. Actualiza el título y meta tags

Edita: `index.html`

```html
<title>Tu Spa | Relajación y Bienestar</title>
```

## 🚀 Deploy a Producción

1. Construye el proyecto:
```bash
npm run build
```

2. Los archivos estarán en la carpeta `dist/`

3. Puedes subirlos a:
   - Netlify
   - Vercel
   - GitHub Pages
   - Tu servidor propio

## ❓ Preguntas Frecuentes

**P: ¿Puedo agregar más servicios?**  
R: Sí, solo agrega un nuevo objeto en `services.json`

**P: ¿Cómo cambio las fuentes?**  
R: Edita el `<link>` en `index.html` y las variables en `global.css`

**P: ¿Puedo agregar un blog?**  
R: Sí, necesitarás crear nuevos componentes y rutas con React Router

**P: ¿Los datos se guardan en base de datos?**  
R: Por ahora se guardan en LocalStorage. Para producción, necesitarás un backend

## 📞 Soporte

Si tienes dudas sobre la personalización, revisa:
- README.md - Documentación general
- IMAGENES.md - Guía de imágenes
- Este archivo - Personalización

---

**¡Disfruta tu nueva landing page!** 🌿✨
