import { motion } from 'framer-motion';
import './NeedSelector.css';

interface Need {
  id: string;
  title: string;
  description: string;
  icon: string;
  recommendedService: string;
}

export const NeedSelector = () => {
  const needs: Need[] = [
    {
      id: 'estres',
      title: 'Estrés acumulado',
      description: 'Necesitas bajar el ritmo y desconectar',
      icon: '🌿',
      recommendedService: 'Masaje Relajante'
    },
    {
      id: 'dolor',
      title: 'Dolor muscular',
      description: 'Contracturas o rigidez que no desaparece',
      icon: '💆',
      recommendedService: 'Masaje Descontracturante'
    },
    {
      id: 'tiempo',
      title: 'Poco tiempo',
      description: 'Quieres alivio rápido y efectivo',
      icon: '⚡',
      recommendedService: 'Masaje Express'
    },
    {
      id: 'cervical',
      title: 'Tensión cervical',
      description: 'Migrañas o dolor de cuello constante',
      icon: '🎯',
      recommendedService: 'Masaje para Migraña'
    },
    {
      id: 'pareja',
      title: 'Experiencia compartida',
      description: 'Buscan desconectar juntos',
      icon: '💝',
      recommendedService: 'Sesión para Parejas'
    },
    {
      id: 'zona',
      title: 'Zona específica',
      description: 'Una sola área necesita atención',
      icon: '📍',
      recommendedService: 'Masaje Focalizado'
    }
  ];

  const scrollToReservas = () => {
    const element = document.getElementById('reservas');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="need-selector">
      <div className="container">
        <motion.div 
          className="need-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>¿Qué necesitas hoy?</h2>
          <p>Te ayudamos a encontrar la sesión ideal según lo que tu cuerpo está pidiendo</p>
        </motion.div>

        <div className="needs-grid">
          {needs.map((need, index) => (
            <motion.div 
              key={need.id}
              className="need-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="need-icon">{need.icon}</div>
              <h3>{need.title}</h3>
              <p className="need-description">{need.description}</p>
              <p className="need-recommendation">
                → {need.recommendedService}
              </p>
              <button className="btn-secondary" onClick={scrollToReservas}>
                Reservar
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
