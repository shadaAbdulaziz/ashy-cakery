import "./Footer.css";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
function Footer() {
  return (
    <div className="footer">
      <p>Ashy Cakery - Made with love</p>

      <div className="social-icons">
        <a href="https://www.instagram.com/reel/DS2KYfpCqYL/">
          <FaInstagram />
        </a>
        <a href="https://www.lidl.se/">
          <FaFacebook />
        </a>
        <a href="https://www.lidl.se/">
          <FaWhatsapp />
        </a>
      </div>

      <p>© 2026 All rights reserved</p>
    </div>
  );
}

export default Footer;
