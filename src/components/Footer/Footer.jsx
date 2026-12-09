import "./Footer.css";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer>
      {/* Información de autoría e iconos */}
      <div className="footer-main">
        <div className="footer-info">
          <p>Proyecto académico desarrollado por Flavia Cisneros</p>
          <span>Talento Tech · React</span>
        </div>

        <div className="footer-social">
          <a href="TU_URL_INSTAGRAM" target="_blank" rel="noreferrer">
            <FaInstagram className="footer-icon" />
          </a>

          <a href="TU_URL_WHATSAPP" target="_blank" rel="noreferrer">
            <FaWhatsapp className="footer-icon" />
          </a>
        </div>
      </div>

      {/* Línea divisoria y nombre de la tienda */}
      <div className="footer-copy">
        <p>© Kitsune Store</p>
      </div>
    </footer>
  );
};