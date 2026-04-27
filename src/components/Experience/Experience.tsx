import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Experience.css';

interface Sense {
  sense: string;
  title: string;
  description: string;
  details: string;
  image: string;
}

export const Experience = () => {
  const [activeSenseIndex, setActiveSenseIndex] = useState(0);

  const senses: Sense[] = [
    {
      sense: 'Vista',
      title: 'Calma visual',
      description: 'Espacios diseñados para desconectar del ruido exterior. Luz suave, tonos cálidos y una atmósfera ordenada que invita al descanso desde que cruzas la puerta.',
      details: 'Cada rincón está pensado para que tu mente encuentre calma: colores neutros, iluminación tenue y detalles minimalistas que no compiten por tu atención.',
      image: '/assets/experience/vista.jpg'
    },
    {
      sense: 'Olfato',
      title: 'Aromas que conectan',
      description: 'Aceites esenciales naturales seleccionados para facilitar la relajación profunda. Aromas sutiles que trabajan en segundo plano, ayudándote a soltar tensiones sin darte cuenta.',
      details: 'Lavanda para la calma, eucalipto para despejar, bergamota para equilibrar. Aromaterapia real que potencia los efectos del masaje.',
      image: '/assets/experience/olfato.jpg'
    },
    {
      sense: 'Tacto',
      title: 'Contacto que alivia',
      description: 'Texturas suaves, temperatura perfecta y presión ajustada a lo que tu cuerpo necesita en cada momento. Toallas de algodón premium, camillas acolchadas y técnicas precisas.',
      details: 'Cada movimiento está calculado, cada presión ajustada a tu tensión específica. Trabajamos con productos de calidad que respetan tu piel.',
      image: '/assets/experience/tacto.jpg'
    },
    {
      sense: 'Oído',
      title: 'Sonidos que relajan',
      description: 'Música ambiental suave o silencio absoluto, según prefieras. Un entorno acústicamente aislado donde el ruido exterior no existe y tu mente puede descansar completamente.',
      details: 'Cada persona se relaja diferente. Algunos necesitan melodías suaves de fondo, otros prefieren el silencio puro. Tú eliges tu momento de paz.',
      image: '/assets/experience/oido.jpg'
    }
  ];

  const activeSense = senses[activeSenseIndex];

  const handlePrev = () => {
    setActiveSenseIndex((prev) => (prev === 0 ? senses.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSenseIndex((prev) => (prev + 1) % senses.length);
  };

  return (
    <section className="experience">
      <div className="experience-container">
        <motion.div 
          className="experience-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="experience-subtitle">EXPERIENCIA SENSORIAL</p>
          <h2>Momentos de bienestar</h2>
          <p className="experience-description">
            Explora cómo cada detalle está pensado para ayudarte a soltar la tensión y reconectar contigo
          </p>
        </motion.div>

        <div className="experience-content">
          {/* Carousel de imágenes */}
          <div className="experience-carousel">
            <button className="carousel-btn prev" onClick={handlePrev} aria-label="Anterior">
              ‹
            </button>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSenseIndex}
                className="carousel-image-container"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
              >
                <img 
                  src={activeSense.image} 
                  alt={activeSense.sense}
                  onError={(e) => {
                    console.error(`Error loading image: ${activeSense.image}`);
                    e.currentTarget.src = '/assets/hero/camilla-premium.jpg';
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <button className="carousel-btn next" onClick={handleNext} aria-label="Siguiente">
              ›
            </button>

            {/* Indicadores */}
            <div className="carousel-indicators">
              {senses.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${activeSenseIndex === index ? 'active' : ''}`}
                  onClick={() => setActiveSenseIndex(index)}
                  aria-label={`Ir a ${senses[index].sense}`}
                />
              ))}
            </div>
          </div>

          {/* Panel de información */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSenseIndex}
              className="experience-info"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="sense-name">{activeSense.sense}</h3>
              <h4 className="sense-title">{activeSense.title}</h4>
              <p className="sense-description">{activeSense.description}</p>
              <p className="sense-details">{activeSense.details}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Botones de navegación inferiores */}
        <div className="experience-navigation">
          {senses.map((sense, index) => (
            <button
              key={index}
              className={`nav-button ${activeSenseIndex === index ? 'active' : ''}`}
              onClick={() => setActiveSenseIndex(index)}
            >
              <div className="nav-content">
                <span className="nav-label">{sense.sense}</span>
                <span className="nav-subtitle">{sense.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
