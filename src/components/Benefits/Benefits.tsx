import { motion } from 'framer-motion';
import benefitsData from '../../data/benefits.json';
import { Benefit } from '../../types/benefit';
import './Benefits.css';

export const Benefits = () => {
  const benefits = benefitsData as Benefit[];

  return (
    <section className="benefits" id="beneficios">
      <div className="container">
        <motion.div 
          className="benefits-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2>Beneficios para tu bienestar</h2>
          <p>Porque cuidarte con regularidad merece recompensas</p>
        </motion.div>

        <div className="benefits-content">
          <motion.div 
            className="benefits-image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.53 }}
          >
            <img src="/assets/benefits/aceites-toallas.jpg" alt="Elementos de spa relajantes" />
          </motion.div>

          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={benefit.id}
                className="benefit-item"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <div className="benefit-badge">
                  {benefit.porcentajeDescuento}% OFF
                </div>
                <div className="benefit-info">
                  <h3>{benefit.nombre}</h3>
                  <p>{benefit.descripcion}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="benefits-features"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="feature">
            <span className="feature-icon">✓</span>
            <h4>Sin contrato</h4>
            <p>Reserva según tu necesidad</p>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <h4>Cancelación flexible</h4>
            <p>Hasta 24hrs antes sin cargo</p>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <h4>Atención personalizada</h4>
            <p>Cada sesión adaptada a ti</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
