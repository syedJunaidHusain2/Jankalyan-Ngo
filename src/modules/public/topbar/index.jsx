import "./styles.scss";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaInstagram, FaFacebookF, FaEnvelope } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Topbar() {
  return (
    <div className="topbar-container">
      <div className="headerTop max-width">
        {/* Left: Phone, Email (desktop), Socials */}
        <div className="left-section">
          <a href="tel:+918896321211" className="topbar-link">
            <BsFillTelephoneFill className="topbar-icon" />
            <span>+91 889-632-1211</span>
          </a>

          <a
            href="mailto:allahabadjankalyansamiti852@gmail.com"
            className="topbar-link topbar-email"
          >
            <FaEnvelope className="topbar-icon" />
            <span>allahabadjankalyansamiti852@gmail.com</span>
          </a>

          <div className="social-icons">
            <a
              href="https://www.instagram.com/allahabad_jankalyan_samiti_ngo/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-btn"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/allahabad.jankalyansamiti/photos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-btn"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>

        {/* Right: Clearly labeled Admin button for easy access on mobile & desktop */}
        <div className="right-section">
          <Link to="/admin" className="topbar-admin-btn">
            <MdAdminPanelSettings className="admin-icon" />
            <span>एडमिन / Admin</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
