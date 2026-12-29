import { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import logo from "../../../assets/images/logomain.jpg";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { MdAdminPanelSettings } from "react-icons/md";
import { navData } from "../../../utils/data";
import "./styles.scss";

const OFFSET_VALUES = {
  "/": -120,
  "/about": -80,
  "/news": -70,
  "/contact": -70,
};

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  const handleMenuClick = (link) => {
    setMobileMenu(false);
    setActiveLink(link);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar max-width">
        <ScrollLink
          to="/"
          smooth
          duration={500}
          offset={-120}
          className="navbar-brand"
          onClick={() => handleMenuClick("/")}
        >
          <img src={logo} alt="इलाहाबाद जन कल्याण समिति लोगो" className="navbar-logo" />
          <div className="navbar-brand-text">
            <span className="brand-title">इलाहाबाद जन कल्याण समिति</span>
            <span className="brand-sub">प्रयागराज (उ.प्र.) • NGO</span>
          </div>
        </ScrollLink>

        <ul className={`desktopMenu ${mobileMenu ? "mob-menu" : ""}`}>
          {navData.map((item, id) => (
            <li key={id}>
              <ScrollLink
                to={item.link}
                smooth
                duration={500}
                offset={OFFSET_VALUES[item.link] ?? -70}
                onClick={() => handleMenuClick(item.link)}
                className={activeLink === item.link ? "active" : ""}
              >
                {item.nav}
              </ScrollLink>
            </li>
          ))}

          {/* Mobile-only Admin shortcut inside menu as well */}
          <li className="mob-admin-item">
            <RouterLink
              to="/admin"
              className="mob-admin-link"
              onClick={() => setMobileMenu(false)}
            >
              <MdAdminPanelSettings />
              <span>एडमिन पैनल / Admin Panel</span>
            </RouterLink>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setMobileMenu((prev) => !prev)}
          className="ham-btn"
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <RxCross2 /> : <RxHamburgerMenu />}
        </button>
      </nav>
    </header>
  );
}
