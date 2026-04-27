import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Spa Sereno</h3>
            <p>Relajación con propósito. Bienestar real para tu cuerpo.</p>
            <div className="footer-social">
              <span>@spasereno</span>
            </div>
          </div>

          <div className="footer-section">
            <h4>Navegación</h4>
            <ul>
              <li><button onClick={() => scrollToSection('servicios')}>Servicios</button></li>
              <li><button onClick={() => scrollToSection('espacio')}>Nuestro Espacio</button></li>
              <li><button onClick={() => scrollToSection('beneficios')}>Beneficios</button></li>
              <li><button onClick={() => scrollToSection('reservas')}>Reservar</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contacto</h4>
            <ul>
              <li>+56 9 1234 5678</li>
              <li>contacto@spasereno.cl</li>
              <li>Av. Manuel Antonio Matta 0695</li>
              <li>Quilicura, Santiago, Chile</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Horarios</h4>
            <ul>
              <li>Lunes a Viernes</li>
              <li>10:00 - 20:00 hrs</li>
              <li>Sábado</li>
              <li>10:00 - 17:00 hrs</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Spa Sereno. Todos los derechos reservados.</p>
          <p className="footer-credits">Diseñado con calma y propósito</p>
        </div>
      </div>
    </footer>
  );
};
