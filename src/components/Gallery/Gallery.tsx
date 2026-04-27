import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: string;
}

export const Gallery = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images: GalleryImage[] = [
    { 
      src: '/assets/gallery/bandeja-sales.jpg', 
      alt: 'Sales aromáticas y velas naturales', 
      title: 'Aromas',
      category: 'Aromaterapia'
    },
    { 
      src: '/assets/gallery/aceites-piedras.jpg', 
      alt: 'Aceites esenciales y elementos naturales', 
      title: 'Aceites',
      category: 'Tratamientos'
    },
    { 
      src: '/assets/gallery/camilla-clara.jpg', 
      alt: 'Sala de tratamiento preparada', 
      title: 'Sala',
      category: 'Espacios'
    },
    { 
      src: '/assets/gallery/sala-calida.jpg', 
      alt: 'Ambiente cálido y acogedor', 
      title: 'Ambiente',
      category: 'Espacios'
    },
    { 
      src: '/assets/gallery/velas-difusor.jpg', 
      alt: 'Detalles sensoriales y velas', 
      title: 'Velas',
      category: 'Ambiente'
    },
    { 
      src: '/assets/gallery/toallas-apiladas.jpg', 
      alt: 'Toallas premium y accesorios spa', 
      title: 'Toallas',
      category: 'Confort'
    },
    { 
      src: '/assets/gallery/persona-masaje.jpg', 
      alt: 'Sesión de masaje profesional', 
      title: 'Masaje',
      category: 'Tratamientos'
    },
    { 
      src: '/assets/gallery/persona-bata.jpg', 
      alt: 'Experiencia completa de bienestar', 
      title: 'Relax',
      category: 'Experiencia'
    },
  ];

  const activeImage = images[activeImageIndex];

  return (
    <section className="gallery">
      <div className="gallery-container">
        <motion.div 
          className="gallery-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Momentos de bienestar</h2>
          <p>Pequeños detalles que hacen la diferencia en tu experiencia</p>
        </motion.div>

        <div className="gallery-content">
          {/* Grid de miniaturas */}
          <div className="gallery-grid">
            {images.map((image, index) => (
              <motion.button
                key={index}
                className={`gallery-card ${activeImageIndex === index ? 'active' : ''}`}
                onClick={() => setActiveImageIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="card-image">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    onError={(e) => {
                      console.error(`Error loading image: ${image.src}`);
                      e.currentTarget.src = '/assets/hero/camilla-premium.jpg';
                    }}
                  />
                  <div className="card-overlay">
                    <span className="card-category">{image.category}</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3>{image.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Vista expandida */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImageIndex}
              className="gallery-expanded"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <div className="expanded-image">
                <img 
                  src={activeImage.src} 
                  alt={activeImage.alt}
                  onError={(e) => {
                    console.error(`Error loading expanded image: ${activeImage.src}`);
                    e.currentTarget.src = '/assets/hero/camilla-premium.jpg';
                  }}
                />
              </div>
              <div className="expanded-info">
                <span className="expanded-category">{activeImage.category}</span>
                <h3 className="expanded-title">{activeImage.title}</h3>
                <p className="expanded-description">{activeImage.alt}</p>
                
                <div className="expanded-nav">
                  <button 
                    className="nav-btn"
                    onClick={() => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    aria-label="Anterior"
                  >
                    ← Anterior
                  </button>
                  <span className="nav-counter">{activeImageIndex + 1} / {images.length}</span>
                  <button 
                    className="nav-btn"
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Siguiente"
                  >
                    Siguiente →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
