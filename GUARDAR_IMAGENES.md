# 💾 Instrucciones para Guardar las Imágenes Adjuntas

Has adjuntado 11 imágenes en este chat. Aquí te explico cómo guardarlas correctamente.

## 📥 Paso a Paso

### 1. Ubicar la carpeta destino

Abre la carpeta del proyecto:
```
G:\Proyectos\SPAWeb\public\assets\
```

Si no existe la carpeta `assets`, créala.

### 2. Guardar cada imagen

En este chat, verás las imágenes adjuntas. Para cada una:

1. **Haz clic derecho** sobre la imagen
2. Selecciona **"Guardar imagen como..."**
3. Navega a: `G:\Proyectos\SPAWeb\public\assets\`
4. Guarda con el nombre correspondiente según la tabla abajo

### 3. Tabla de Nombres

| Orden | Descripción | Guardar como |
|-------|-------------|--------------|
| 1️⃣ | Bandeja con sales, velas y flor | `img1.jpg` |
| 2️⃣ | Aceite, toallas, piedras y vela | `img2.jpg` |
| 3️⃣ | Camilla sencilla en habitación clara | `img3.jpg` |
| 4️⃣ | Recepción con sillón azul | `img4.jpg` |
| 5️⃣ | Camilla moderna oscura | `img5.jpg` |
| 6️⃣ | Sala cálida con camilla | `img6.jpg` |
| 7️⃣ | Velas, difusor y toalla | `img7.jpg` |
| 8️⃣ | Toallas, aceites y piedras | `img8.jpg` |
| 9️⃣ | Persona recibiendo masaje | `img9.jpg` |
| 🔟 | Persona con bata | `img10.jpg` |
| 1️⃣1️⃣ | Aceites y elementos de masaje | `img11.jpg` |

### 4. Verificación

Después de guardar todas las imágenes, la carpeta debería verse así:

```
public/
└── assets/
    ├── img1.jpg  ✓
    ├── img2.jpg  ✓
    ├── img3.jpg  ✓
    ├── img4.jpg  ✓
    ├── img5.jpg  ✓
    ├── img6.jpg  ✓
    ├── img7.jpg  ✓
    ├── img8.jpg  ✓
    ├── img9.jpg  ✓
    ├── img10.jpg ✓
    ├── img11.jpg ✓
    └── README.md
```

## 🔍 Dónde se Usan las Imágenes

Una vez guardadas, las imágenes aparecerán automáticamente en:

- **img1.jpg** → Sección Experience (fondo)
- **img2.jpg** → Benefits y Services (masaje relajante)
- **img3.jpg** → Hero principal (imagen destacada)
- **img4.jpg** → Sección OurSpace (recepción)
- **img6.jpg** → VisualTour3D (sala de masaje)
- **img7.jpg** → VisualTour3D y Gallery (detalles)
- **img8.jpg** → Gallery (elementos spa)
- **img9.jpg** → Services y Gallery (sesión de masaje)
- **img11.jpg** → Services (masaje focalizado)

**Nota:** img5.jpg e img10.jpg están guardadas pero no se usan actualmente en el diseño.

## ⚡ Método Alternativo (Arrastrar y Soltar)

1. Abre la carpeta `G:\Proyectos\SPAWeb\public\assets\` en el Explorador de Archivos
2. Descarga todas las imágenes del chat a una carpeta temporal
3. Renómbralas según la tabla anterior
4. Arrástralas todas a la carpeta `assets/`

## 🚨 Importante

- **Los nombres deben ser exactos**: `img1.jpg`, NO `imagen1.jpg` o `img1.png`
- **Extensión .jpg**: Todas deben ser .jpg (no .jpeg ni .png)
- **Minúsculas**: Usa minúsculas en todo el nombre
- **Sin espacios**: No uses espacios ni caracteres especiales

## ✅ Probar que Funcionan

Después de guardar las imágenes:

1. Abre una terminal en `G:\Proyectos\SPAWeb`
2. Ejecuta:
   ```bash
   npm run dev
   ```
3. Abre: http://localhost:5173
4. Todas las imágenes deberían verse correctamente

Si alguna imagen no aparece:
- Verifica el nombre del archivo
- Verifica que está en la carpeta correcta
- Recarga el navegador con Ctrl+F5

## 🎨 Optimización Opcional

Si las imágenes son muy pesadas (> 1 MB), considera:

1. **Comprimirlas** con herramientas como:
   - TinyPNG (https://tinypng.com)
   - Squoosh (https://squoosh.app)
   - ImageOptim (para Mac)

2. **Objetivo**: Mantener cada imagen bajo 500 KB sin perder calidad visual

## 📝 Checklist de Guardado

Marca cada imagen que guardes:

- [ ] img1.jpg guardada
- [ ] img2.jpg guardada
- [ ] img3.jpg guardada
- [ ] img4.jpg guardada
- [ ] img5.jpg guardada
- [ ] img6.jpg guardada
- [ ] img7.jpg guardada
- [ ] img8.jpg guardada
- [ ] img9.jpg guardada
- [ ] img10.jpg guardada
- [ ] img11.jpg guardada
- [ ] Todas verificadas en la carpeta assets/
- [ ] Proyecto ejecutado con `npm run dev`
- [ ] Imágenes visibles en el sitio

## 💡 Tip

Si prefieres usar tus propias fotos del spa en lugar de estas, simplemente:
1. Toma fotos profesionales de tu spa
2. Edítalas/recortalas si es necesario
3. Guárdalas con los mismos nombres (img1.jpg, img2.jpg, etc.)
4. Las nuevas fotos reemplazarán las actuales automáticamente

---

**¿Problemas?** Consulta [IMAGENES.md](IMAGENES.md) para más detalles y solución de problemas.

**¿Listo?** Continúa con [CHECKLIST.md](CHECKLIST.md) para configurar el resto del sitio.

---

💾 Guardar las imágenes es el primer paso para que tu landing page cobre vida ✨
