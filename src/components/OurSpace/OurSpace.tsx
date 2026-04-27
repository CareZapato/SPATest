import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './OurSpace.css';

export const OurSpace = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const spaceImages = [
    { src: '/assets/ourspace/spa-ambiente-1.jpg', alt: 'Recepción acogedora del spa' },
    { src: '/assets/ourspace/spa-ambiente-2.jpg', alt: 'Sala de espera relajante' },
    { src: '/assets/ourspace/spa-ambiente-3.jpg', alt: 'Área de tratamientos' },
    { src: '/assets/ourspace/spa-ambiente-4.jpg', alt: 'Detalles del espacio' }
  ];

  // Auto-rotate cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % spaceImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [spaceImages.length]);

  return (
    <section className="our-space" id="espacio">
      <div className="container">
        <motion.div 
          className="space-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2>Nuestro Espacio</h2>
          <p>Un lugar pensado para que te sientas cómodo desde que llegas</p>
        </motion.div>

        <div className="space-content">
          <div className="space-image-carousel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImageIndex}
                className="space-image"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
              >
                <img src={spaceImages[activeImageIndex].src} alt={spaceImages[activeImageIndex].alt} />
              </motion.div>
            </AnimatePresence>

            {/* Indicadores de carousel */}
            <div className="carousel-indicators">
              {spaceImages.map((_, index) => (
                <button
                  key={index}
                  className={`indicator-dot ${activeImageIndex === index ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Ver imagen ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <motion.div 
            className="space-description"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-feature">
              <h3>Ambiente tranquilo</h3>
              <p>
                Espacios limpios, ordenados y diseñados para facilitar la desconexión. 
                Nada ostentoso, solo lo necesario para que te sientas bien.
              </p>
            </div>

            <div className="space-feature">
              <h3>Privacidad y respeto</h3>
              <p>
                Cada sala está pensada para que tengas tu propio espacio. Sin ruidos externos, 
                sin interrupciones. Solo tú y el momento que necesitas.
              </p>
            </div>

            <div className="space-feature">
              <h3>Profesionales capacitados</h3>
              <p>
                Nuestro equipo cuenta con formación certificada en técnicas de masoterapia. 
                Saben escuchar tu cuerpo y adaptar cada sesión a lo que realmente necesitas.
              </p>
            </div>

            <div className="space-feature">
              <h3>Fácil de llegar</h3>
              <p>
                Ubicados en Quilicura, con estacionamiento disponible y buena conexión 
                de transporte público. Porque cuidarte no debería ser complicado.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
