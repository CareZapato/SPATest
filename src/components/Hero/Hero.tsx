import { motion } from 'framer-motion';
import './Hero.css';

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1>Relajación con propósito.<br />Bienestar real para tu cuerpo.</h1>
          <p className="hero-subtitle">
            Sesiones de masaje pensadas para aliviar tensiones, bajar el ritmo y 
            ayudarte a sentirte mejor sin perder calidez ni cercanía.
          </p>
          
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => scrollToSection('reservas')}>
              Reservar hora
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection('servicios')}>
              Ver servicios
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.93, delay: 0.33 }}
        >
          <img src="/assets/hero/camilla-premium.jpg" alt="Sala de masaje serena con camilla y plantas" />
        </motion.div>
      </div>
    </section>
  );
};
