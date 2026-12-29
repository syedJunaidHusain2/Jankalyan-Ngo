import "./styles.scss";
import Logo from "../../../assets/images/logomain.jpg";
import ngoIdentityBanner from "../../../assets/images/ngoName_logo_regNumber.jpg";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaChevronRight,
} from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import { navData } from "../../../utils/data";

const OFFSET_VALUES = {
  "/": -120,
  "/about": -80,
  "/news": -70,
  "/contact": -70,
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner max-width">
        {/* Column 1: Brand & Contact Info */}
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <img src={Logo} alt="इलाहाबाद जन कल्याण समिति लोगो" className="footer-logo" />
            <div>
              <h3>इलाहाबाद जन कल्याण समिति</h3>
              <p className="footer-reg">U.P. Reg. No. 97AL39100</p>
            </div>
          </div>

          <p className="footer-mission">
            गरीब, बेसहारा, शिक्षा, स्वास्थ्य, पर्यावरण एवं राष्ट्र सेवा के लिए समर्पित
            सामाजिक संस्था — प्रयागराज (उ.प्र.)।
          </p>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/allahabad_jankalyan_samiti_ngo/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer-social-btn"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/allahabad.jankalyansamiti/photos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="footer-social-btn"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://wa.me/918896321211"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="footer-social-btn footer-social-btn--wa"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links & Contact */}
        <div className="footer-col">
          <h4 className="footer-heading">त्वरित लिंक / Quick Links</h4>
          <ul className="footer-links">
            {navData.map((item, id) => (
              <li key={id}>
                <ScrollLink
                  to={item.link}
                  smooth
                  duration={500}
                  offset={OFFSET_VALUES[item.link] ?? -70}
                  className="footer-link-item"
                >
                  <FaChevronRight className="link-arrow" />
                  <span>{item.nav}</span>
                </ScrollLink>
              </li>
            ))}
            <li>
              <RouterLink to="/admin" className="footer-link-item footer-link-item--admin">
                <FaChevronRight className="link-arrow" />
                <span>एडमिन पैनल / Admin</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Details */}
        <div className="footer-col">
          <h4 className="footer-heading">संपर्क करें / Contact</h4>
          <ul className="footer-contact-list">
            <li>
              <FaPhoneAlt className="contact-icon" />
              <a href="tel:+918896321211">+91 889-632-1211</a>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <a href="mailto:allahabadjankalyansamiti852@gmail.com">
                allahabadjankalyansamiti852@gmail.com
              </a>
            </li>
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>Diamond Colony, Kareli, Prayagraj (U.P.)</span>
            </li>
          </ul>

          <div className="footer-map-wrap">
            <iframe
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=SJ/2/204%20Sugam%20Vihar%20Awas%20Yojana%20Kalindipuram%20,%20PRAYGRAJ-212211%20(U.P)+(Google%20Maps)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              width="100%"
              height="190"
              loading="lazy"
              allowFullScreen
              title="Jankalyan Samiti Location"
              className="footer-map"
            />
          </div>
        </div>
      </div>

      {/* Official NGO Identity & Registration Banner */}
      <div className="footer-banner-wrap max-width">
        <div className="footer-ngo-banner">
          <img
            src={ngoIdentityBanner}
            alt="इलाहाबाद जन कल्याण समिति — पंजीकरण संख्या 97AL39100"
            loading="lazy"
          />
        </div>
      </div>
    </footer>
  );
}
