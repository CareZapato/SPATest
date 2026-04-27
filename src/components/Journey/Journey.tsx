import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Journey.css';

interface Scene {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const Journey = () => {
  const [activeScene, setActiveScene] = useState(0);

  const scenes: Scene[] = [
    {
      id: 1,
      title: 'Bienvenida',
      description: 'Llegas a un espacio donde lo primero que sientes es calma. Respira hondo y deja todo afuera.',
      image: '/assets/journey/recepcion-bienvenida.jpg'
    },
    {
      id: 2,
      title: 'Preparación',
      description: 'Un momento para ti antes de comenzar. Aquí empieza tu pausa real.',
      image: '/assets/journey/velas-preparacion.jpg'
    },
    {
      id: 3,
      title: 'Tu sesión',
      description: 'La sala de masaje: luz suave, temperatura ideal, silencio cuidado. Tu espacio personal.',
      image: '/assets/journey/sala-sesion.jpg'
    },
    {
      id: 4,
      title: 'Bienestar completo',
      description: 'Cada detalle pensado para tu comodidad. Aceites naturales, aromas sutiles, atención profesional.',
      image: '/assets/journey/bienestar.jpg'
    }
  ];

  // Auto-rotación cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [scenes.length]);

  const nextScene = () => {
    setActiveScene((prev) => (prev + 1) % scenes.length);
  };

  const prevScene = () => {
    setActiveScene((prev) => (prev - 1 + scenes.length) % scenes.length);
  };

  return (
    <section className="journey">
      <div className="journey-banner-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene}
            className="banner-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <div className="banner-image">
              <img 
                src={scenes[activeScene].image} 
                alt={scenes[activeScene].title}
              />
              <div className="banner-overlay"></div>
            </div>

            <motion.div 
              className="banner-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{ transform: 'translate(-50%, -50%)' }}
            >
              <motion.span 
                className="banner-number"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                0{scenes[activeScene].id}
              </motion.span>
              <motion.h3 
                className="banner-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                {scenes[activeScene].title}
              </motion.h3>
              <motion.p 
                className="banner-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                {scenes[activeScene].description}
              </motion.p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Controles */}
        <button 
          className="banner-arrow prev" 
          onClick={prevScene}
          aria-label="Anterior"
        >
          ‹
        </button>

        <button 
          className="banner-arrow next" 
          onClick={nextScene}
          aria-label="Siguiente"
        >
          ›
        </button>

        {/* Indicadores */}
        <div className="banner-indicators">
          {scenes.map((_, index) => (
            <button
              key={index}
              className={`indicator-dot ${index === activeScene ? 'active' : ''}`}
              onClick={() => setActiveScene(index)}
              aria-label={`Ir a ${scenes[index].title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
