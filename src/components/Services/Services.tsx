import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import servicesData from '../../data/services.json';
import { Service } from '../../types/service';
import './Services.css';

export const Services = () => {
  const services = servicesData as Service[];
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const selectedService = services[selectedServiceIndex];

  const scrollToReservas = () => {
    const element = document.getElementById('reservas');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceChange = (index: number) => {
    setSelectedServiceIndex(index);
  };

  const handlePrevious = () => {
    setSelectedServiceIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedServiceIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="services-immersive" id="servicios">
      {/* Imagen de fondo fullscreen con transición */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedService.id}
          className="services-background"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img src={selectedService.imagen} alt={selectedService.nombre} />
          <div className="services-overlay"></div>
        </motion.div>
      </AnimatePresence>

      {/* Contenido principal */}
      <div className="services-container">
        {/* Navegación lateral de servicios */}
        <div className="services-navigation">
          <motion.div 
            className="services-nav-header"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.53 }}
          >
            <h2>Nuestros Servicios</h2>
            <p>Selecciona la experiencia que necesitas</p>
          </motion.div>

          <div className="services-list">
            {services.map((service, index) => (
              <motion.button
                key={service.id}
                className={`service-nav-item ${selectedServiceIndex === index ? 'active' : ''}`}
                onClick={() => handleServiceChange(index)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
              >
                <div className="service-nav-number">{String(index + 1).padStart(2, '0')}</div>
                <div className="service-nav-content">
                  <h3>{service.nombre}</h3>
                  <div className="service-nav-meta">
                    <span>{service.duracion}</span>
                    <span className="service-nav-price">{service.precioEstimado}</span>
                  </div>
                </div>
                <div className="service-nav-indicator"></div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Panel de detalles del servicio */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedService.id}
            className="services-details"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.53, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="services-details-content">
              {/* Badge de intensidad */}
              <motion.span 
                className={`intensity-badge-large intensity-${selectedService.intensidad}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.33 }}
              >
                {selectedService.intensidad}
              </motion.span>

              <h2>{selectedService.nombre}</h2>
              
              <div className="service-meta-large">
                <div className="meta-item-large">
                  <span className="meta-icon">⏱</span>
                  <span>{selectedService.duracion}</span>
                </div>
                <div className="meta-divider"></div>
                <div className="meta-item-large">
                  <span className="meta-icon">💰</span>
                  <span className="price-large">{selectedService.precioEstimado}</span>
                </div>
              </div>

              <p className="service-description-large">{selectedService.descripcion}</p>

              <div className="service-benefits-large">
                <h4>Beneficios</h4>
                <div className="benefits-grid">
                  {selectedService.beneficios.map((benefit, index) => (
                    <motion.div
                      key={index}
                      className="benefit-item-large"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.27 + index * 0.07, duration: 0.33 }}
                    >
                      <span className="check-icon-large">✓</span>
                      <span>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="service-recommended-large">
                <h4>Recomendado para</h4>
                <div className="tags-large">
                  {selectedService.recomendadoPara.map((item, index) => (
                    <motion.span
                      key={index}
                      className="tag-large"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.33 + index * 0.05, duration: 0.27 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.button 
                className="btn-primary btn-reserve-large"
                onClick={scrollToReservas}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.33 }}
              >
                Reservar {selectedService.nombre}
              </motion.button>
            </div>

            {/* Controles de navegación */}
            <div className="services-controls">
              <button onClick={handlePrevious} className="control-arrow">
                <span>←</span>
              </button>
              <div className="service-counter">
                {String(selectedServiceIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
              </div>
              <button onClick={handleNext} className="control-arrow">
                <span>→</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
