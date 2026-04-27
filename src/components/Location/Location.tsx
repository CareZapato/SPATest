import { motion } from 'framer-motion';
import businessInfo from '../../data/businessInfo.json';
import { BusinessInfo } from '../../types/businessInfo';
import './Location.css';

export const Location = () => {
  const info = businessInfo as BusinessInfo;

  const handleOpenMap = () => {
    const address = encodeURIComponent(info.direccion);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <section className="location" id="ubicacion">
      <div className="container">
        <motion.div 
          className="location-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Cómo llegar</h2>
          <p>Fácil de encontrar, con estacionamiento disponible</p>
        </motion.div>

        <div className="location-content">
          <motion.div 
            className="location-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="info-card">
              <span className="card-icon">📍</span>
              <div>
                <h4>Dirección</h4>
                <p>{info.direccion}</p>
              </div>
            </div>

            <div className="info-card">
              <span className="card-icon">🕒</span>
              <div>
                <h4>Horarios de atención</h4>
                {Object.entries(info.horarios).map(([dia, horario]) => (
                  <p key={dia}><strong>{dia}:</strong> {horario}</p>
                ))}
              </div>
            </div>

            <div className="info-card">
              <span className="card-icon">🚗</span>
              <div>
                <h4>Acceso</h4>
                <p>Estacionamiento disponible</p>
                <p>Buena conexión de transporte público</p>
              </div>
            </div>

            <button className="btn-primary" onClick={handleOpenMap}>
              Abrir en Google Maps
            </button>
          </motion.div>

          <motion.div 
            className="location-map"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.8!2d${info.coordenadas.lng}!3d${info.coordenadas.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDIxJzM4LjUiUyA3MMKwNDQnMDQuNSJX!5e0!3m2!1ses!2scl!4v1234567890123!5m2!1ses!2scl`}
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del spa"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
