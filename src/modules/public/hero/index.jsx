import "./styles.scss";
import bannerImg from "../../../assets/images/banner.jpg";
import { Link as ScrollLink } from "react-scroll";
import { FaImages, FaPhoneAlt } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero-section" id="/">
      <div className="hero-banner-wrap">
        <img
          src={bannerImg}
          alt="इलाहाबाद जन कल्याण समिति — संघर्ष का लम्बा इतिहास"
          className="hero-banner-img"
        />
      </div>

      <div className="hero-strip">
        <div className="hero-strip__inner max-width">
          <div className="hero-strip__text">
            <span className="hero-reg-badge">U.P. Reg. No. 97AL39100</span>
            <p className="hero-tagline">
              गरीब, बेसहारा, शिक्षा, स्वास्थ्य, पर्यावरण एवं राष्ट्र सेवा के लिए समर्पित।
            </p>
          </div>

          <div className="hero-strip__actions">
            <ScrollLink
              to="/contact"
              smooth
              duration={500}
              offset={-70}
              className="hero-cta hero-cta--primary"
            >
              <FaPhoneAlt />
              <span>मदद / संपर्क करें</span>
            </ScrollLink>
            <ScrollLink
              to="/news"
              smooth
              duration={500}
              offset={-70}
              className="hero-cta hero-cta--outline"
            >
              <FaImages />
              <span>कार्यक्रम गैलरी</span>
            </ScrollLink>
          </div>
        </div>
      </div>
    </section>
  );
}
