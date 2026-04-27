import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import servicesData from '../../data/services.json';
import { Service } from '../../types/service';
import { Booking as BookingType } from '../../types/booking';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './Booking.css';

export const Booking = () => {
  const services = servicesData as Service[];
  const [bookings, setBookings] = useLocalStorage<BookingType[]>('spa_bookings', []);
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    servicioId: '',
    nombreCliente: '',
    telefono: '',
    email: '',
    fecha: '',
    hora: '',
    cantidadPersonas: 1,
    notas: ''
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const availableHours = [
    '10:00', '11:00', '12:00', '13:00', '14:00',
    '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleServiceSelect = (serviceId: string) => {
    setFormData({ ...formData, servicioId: serviceId });
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBooking: BookingType = {
      id: `booking-${Date.now()}`,
      ...formData,
      estado: 'pendiente',
      fechaCreacion: new Date().toISOString()
    };

    setBookings([...bookings, newBooking]);
    setShowConfirmation(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setShowConfirmation(false);
      setStep(1);
      setFormData({
        servicioId: '',
        nombreCliente: '',
        telefono: '',
        email: '',
        fecha: '',
        hora: '',
        cantidadPersonas: 1,
        notas: ''
      });
    }, 5000);
  };

  const selectedService = services.find(s => s.id === formData.servicioId);

  // Imágenes para cada paso con información
  const stepImages = {
    1: { 
      src: '/assets/services/masajes-relajantes.jpg', 
      title: 'Elige tu experiencia',
      subtitle: 'Diversos tratamientos para cada necesidad'
    },
    2: { 
      src: selectedService?.imagen || '/assets/journey/sala-sesion.jpg',
      title: selectedService?.nombre || 'Tu momento especial',
      subtitle: selectedService ? `${selectedService.duracion} • ${selectedService.precioEstimado}` : 'Selecciona tu horario'
    },
    3: { 
      src: '/assets/journey/bienestar.jpg',
      title: 'Casi listo',
      subtitle: 'Solo faltan tus datos para confirmar'
    }
  };

  const currentImage = stepImages[step as keyof typeof stepImages];

  return (
    <section className="booking" id="reservas">
      <div className="booking-container">
        {/* Progress Steps */}
        <div className="booking-steps-bar">
          <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>
            <span>1</span>
            <p>Servicio</p>
          </div>
          <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
          <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>
            <span>2</span>
            <p>Fecha y hora</p>
          </div>
          <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
          <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>
            <span>3</span>
            <p>Tus datos</p>
          </div>
        </div>

        {/* Side by Side Layout */}
        <div className={`booking-layout step-${step}`}>
          {/* Image Side */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              className="booking-image-side"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
            >
              <img src={currentImage.src} alt={currentImage.title} />
              <div className="image-overlay">
                <motion.div 
                  className="image-text"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h2>{currentImage.title}</h2>
                  <p>{currentImage.subtitle}</p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Form Side */}
          <div className="booking-form-side">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  className="booking-step"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3>Elige tu servicio</h3>
                  <div className="services-selection">
                    {services.map((service) => (
                      <button 
                        key={service.id}
                        className="service-option"
                        onClick={() => handleServiceSelect(service.id)}
                      >
                        <div className="service-option-image">
                          <img src={service.imagen} alt={service.nombre} />
                        </div>
                        <div className="service-option-info">
                          <h4>{service.nombre}</h4>
                          <p className="service-duration">{service.duracion}</p>
                          <p className="service-price">{service.precioEstimado}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  className="booking-step"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <button className="btn-back" onClick={() => setStep(1)}>← Volver</button>
                  
                  <h3>Selecciona fecha y hora</h3>

                  <div className="datetime-selection">
                    <div className="form-group">
                      <label>Fecha</label>
                      <input
                        type="date"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Hora disponible</label>
                      <div className="hours-grid">
                        {availableHours.map((hour) => (
                          <button
                            key={hour}
                            type="button"
                            className={`hour-option ${formData.hora === hour ? 'selected' : ''}`}
                            onClick={() => setFormData({ ...formData, hora: hour })}
                          >
                            {hour}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Cantidad de personas</label>
                      <select 
                        name="cantidadPersonas" 
                        value={formData.cantidadPersonas}
                        onChange={handleInputChange}
                      >
                        <option value={1}>1 persona</option>
                        <option value={2}>2 personas</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    className="btn-primary"
                    onClick={() => setStep(3)}
                    disabled={!formData.fecha || !formData.hora}
                  >
                    Continuar
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  className="booking-step"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <button className="btn-back" onClick={() => setStep(2)}>← Volver</button>
                  
                  <h3>Completa tus datos</h3>

                  <form onSubmit={handleSubmit} className="booking-form">
                    <div className="form-group">
                      <label>Nombre completo *</label>
                      <input
                        type="text"
                        name="nombreCliente"
                        value={formData.nombreCliente}
                        onChange={handleInputChange}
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
                        onChange={handleInputChange}
                        required
                        placeholder="+56 9 1234 5678"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="tu@email.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>Notas adicionales (opcional)</label>
                      <textarea
                        name="notas"
                        value={formData.notas}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="¿Alguna zona que necesite atención especial?"
                      ></textarea>
                    </div>

                    <button type="submit" className="btn-primary">
                      Confirmar reserva
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {showConfirmation && (
            <motion.div 
              className="confirmation-modal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="confirmation-content">
                <div className="confirmation-icon">✓</div>
                <h3>¡Reserva confirmada!</h3>
                <p>
                  Hemos recibido tu solicitud para el {formData.fecha} a las {formData.hora}.
                </p>
                <p>
                  Te contactaremos pronto al {formData.telefono} para confirmar todos los detalles.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
