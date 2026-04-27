import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import './VisualTour3D.css';

interface Scene {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const VisualTour3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scenes: Scene[] = [
    {
      id: 'entrada',
      title: 'Bienvenida',
      description: 'Llegas a un espacio tranquilo donde lo primero que sientes es calma. Respira hondo.',
      image: '/assets/img4.jpg'
    },
    {
      id: 'espera',
      title: 'Pausa antes de empezar',
      description: 'Un momento para desconectar del exterior. Aquí empieza tu sesión.',
      image: '/assets/img7.jpg'
    },
    {
      id: 'sala',
      title: 'Tu espacio personal',
      description: 'La sala de masaje: luz suave, temperatura ideal, silencio cuidado.',
      image: '/assets/img6.jpg'
    },
    {
      id: 'elementos',
      title: 'Detalles que importan',
      description: 'Aceites naturales, aromas sutiles, todo listo para tu bienestar.',
      image: '/assets/img8.jpg'
    }
  ];

  return (
    <section className="visual-tour" ref={containerRef}>
      <div className="container">
        <motion.div 
          className="tour-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Recorre nuestro espacio</h2>
          <p>Una pequeña caminata visual hacia tu momento de pausa</p>
        </motion.div>

        <div className="scenes-container">
          {scenes.map((scene, index) => {
            const progress = useTransform(
              scrollYProgress,
              [index * 0.25, (index + 1) * 0.25],
              [0, 1]
            );

            const y = useTransform(progress, [0, 1], [50, -50]);
            const opacity = useTransform(progress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);
            const rotateY = useTransform(progress, [0, 0.5, 1], [-8, 0, 8]);
            const scale = useTransform(progress, [0, 0.5, 1], [0.9, 1, 0.9]);

            return (
              <motion.div
                key={scene.id}
                className="scene-card"
                style={{
                  y,
                  opacity,
                  rotateY,
                  scale
                }}
              >
                <div className="scene-image">
                  <img src={scene.image} alt={scene.title} />
                  <div className="scene-overlay"></div>
                </div>

                <div className="scene-content">
                  <span className="scene-number">0{index + 1}</span>
                  <h3>{scene.title}</h3>
                  <p>{scene.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
