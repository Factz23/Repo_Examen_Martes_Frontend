import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Columna 1 */}
        <div className="footer-col">
          <h3>TechStore</h3>
          <p>
            Tu tienda de confianza para productos tecnológicos de última
            generación. Calidad garantizada y los mejores precios del mercado.
          </p>
          <p>📞 (555) 987-6543</p>
          <p>✉️ info@techstore.com</p>
          <p>📍 Centro Comercial Tech Plaza</p>
        </div>

        {/* Columna 2 */}
        <div className="footer-col">
          <h4>Categorías</h4>
          <ul>
            <li>Smartphones</li>
            <li>Laptops</li>
            <li>Gaming</li>
            <li>Audio</li>
            <li>Accesorios</li>
          </ul>
        </div>

        {/* Columna 3 */}
        <div className="footer-col">
          <h4>Soporte</h4>
          <ul>
            <li>Centro de Ayuda</li>
            <li>Garantías</li>
            <li>Devoluciones</li>
            <li>Información de Envíos</li>
            <li>Contactar Soporte</li>
          </ul>
        </div>

        {/* Columna 4 */}
        <div className="footer-col">
          <h4>Síguenos</h4>
          <div className="social-icons">
            <span>📸</span>
            <span>📘</span>
            <span>💼</span>
          </div>
          <ul>
            <li>💳 Pago Seguro</li>
            <li>🚚 Envío Rápido</li>
            <li>🎧 Soporte 24/7</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 TechStore. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="#">Política de Privacidad</a>
          <a href="#">Términos y Condiciones</a>
          <a href="#">Política de Cookies</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
