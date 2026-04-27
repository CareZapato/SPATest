import { useState } from 'react';
import { motion } from 'framer-motion';
import { Consultation } from '../../types/consultation';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './ContactForm.css';

export const ContactForm = () => {
  const [consultations, setConsultations] = useLocalStorage<Consultation[]>('spa_consultations', []);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    motivo: '',
    mensaje: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newConsultation: Consultation = {
      id: `consultation-${Date.now()}`,
      ...formData,
      fechaCreacion: new Date().toISOString(),
      estado: 'pendiente'
    };

    setConsultations([...consultations, newConsultation]);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        nombre: '',
        telefono: '',
        email: '',
        motivo: '',
        mensaje: ''
      });
    }, 4000);
  };

  return (
    <section className="contact-form" id="contacto">
      <div className="container">
        <motion.div 
          className="contact-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>¿Tienes dudas?</h2>
          <p>Escríbenos y te responderemos a la brevedad</p>
        </motion.div>

        <div className="contact-content">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Teléfono</h4>
                <p>+56 9 1234 5678</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>contacto@spasereno.cl</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">💬</span>
              <div>
                <h4>Horario de atención</h4>
                <p>Lunes a viernes: 10:00 - 20:00 hrs</p>
                <p>Sábado: 10:00 - 17:00 hrs</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🌿</span>
              <div>
                <h4>Redes sociales</h4>
                <p>@spasereno</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="consultation-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre *</label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div className="form-group">
                    <label>Teléfono *</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      placeholder="+56 9 1234 5678"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="form-group">
                  <label>Motivo de consulta *</label>
                  <select
                    name="motivo"
                    value={formData.motivo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="informacion">Información sobre servicios</option>
                    <option value="precios">Consulta de precios</option>
                    <option value="beneficios">Beneficios y promociones</option>
                    <option value="reagendar">Reagendar o cancelar</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Mensaje *</label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary">
                  Enviar consulta
                </button>
              </form>
            ) : (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="success-icon">✓</div>
                <h3>¡Mensaje enviado!</h3>
                <p>Gracias por contactarnos. Te responderemos pronto.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
