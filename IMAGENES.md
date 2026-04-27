# 📸 Instrucciones para las Imágenes

Has adjuntado 11 imágenes que ya están disponibles. Sigue estos pasos para usarlas en el proyecto:

## Paso 1: Guardar las imágenes

Las imágenes adjuntas en la conversación deben guardarse en la carpeta:
```
G:\Proyectos\SPAWeb\public\assets\
```

Con los siguientes nombres:

1. **Imagen 1** (bandeja con sales y velas) → `img1.jpg`
2. **Imagen 2** (aceite, toallas, piedras) → `img2.jpg`
3. **Imagen 3** (camilla sencilla clara) → `img3.jpg`
4. **Imagen 4** (recepción con sillón azul) → `img4.jpg`
5. **Imagen 5** (camilla moderna oscura) → `img5.jpg` *(opcional, no se usa por ahora)*
6. **Imagen 6** (sala cálida con decoración) → `img6.jpg`
7. **Imagen 7** (velas y difusor) → `img7.jpg`
8. **Imagen 8** (toallas y aceites apilados) → `img8.jpg`
9. **Imagen 9** (persona recibiendo masaje) → `img9.jpg`
10. **Imagen 10** (persona con bata) → `img10.jpg` *(opcional, no se usa por ahora)*
11. **Imagen 11** (aceites y elementos) → `img11.jpg`

## Paso 2: Mapeo de uso

Cada imagen tiene un propósito específico en la landing page:

| Imagen | Componente | Uso |
|--------|-----------|-----|
| img1.jpg | Experience | Fondo de experiencia sensorial |
| img2.jpg | Benefits, Services | Card de masaje relajante |
| img3.jpg | Hero | Imagen principal del hero |
| img4.jpg | OurSpace | Nuestro espacio / recepción |
| img6.jpg | VisualTour3D | Escena de sala de masaje |
| img7.jpg | VisualTour3D, Gallery | Detalles sensoriales |
| img8.jpg | Gallery, VisualTour3D | Elementos del spa |
| img9.jpg | Services, Gallery | Sesión de masaje |
| img11.jpg | Services | Masaje focalizado |

## Paso 3: Verificar

Después de guardar las imágenes, ejecuta:

```bash
npm run dev
```

Y abre: `http://localhost:5173`

## Notas importantes

- Las imágenes se referencian desde `/assets/` gracias a que están en la carpeta `public/`
- Si cambias los nombres, debes actualizar las rutas en los componentes
- Las imágenes deben ser .jpg para consistencia
- Resolución recomendada: mínimo 1200px de ancho para mejor calidad

## Solución de problemas

Si las imágenes no aparecen:

1. Verifica que están en `G:\Proyectos\SPAWeb\public\assets\`
2. Verifica que los nombres coinciden exactamente (img1.jpg, img2.jpg, etc.)
3. Recarga el navegador con Ctrl+F5
4. Revisa la consola del navegador (F12) para ver errores

## Alternativa: Imágenes de placeholder

Si no tienes las imágenes listas, puedes usar servicios como:
- https://picsum.photos/1200/800 (imágenes aleatorias)
- https://placeholder.com/1200x800 (placeholders con dimensiones)

Reemplaza temporalmente las rutas en los componentes con estas URLs.
