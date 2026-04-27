import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Header.css';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header 
      className={`header ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="header-container">
        <div className="logo" title="v0.1.0">
          <h3>Spa Sereno</h3>
        </div>
        
        <nav className="nav">
          <button onClick={() => scrollToSection('servicios')}>Servicios</button>
          <button onClick={() => scrollToSection('espacio')}>Nuestro Espacio</button>
          <button onClick={() => scrollToSection('beneficios')}>Beneficios</button>
          <button onClick={() => scrollToSection('contacto')}>Contacto</button>
        </nav>

        <button className="btn-primary" onClick={() => scrollToSection('reservas')}>
          Reservar hora
        </button>
      </div>
    </motion.header>
  );
};
