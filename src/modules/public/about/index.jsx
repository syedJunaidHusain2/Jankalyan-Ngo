import "./styles.scss";
import banner2 from "../../../assets/images/about.jpg";
import { FaHandsHelping, FaBookOpen, FaLeaf, FaWheelchair } from "react-icons/fa";

const PILLARS = [
  { icon: FaHandsHelping, label: "वंचितों एवं निराश्रितों का उत्थान" },
  { icon: FaBookOpen, label: "शिक्षा एवं स्वास्थ्य सहयोग" },
  { icon: FaWheelchair, label: "दिव्यांगजन सशक्तिकरण" },
  { icon: FaLeaf, label: "पर्यावरण संरक्षण एवं राष्ट्र सेवा" },
];

export default function About() {
  return (
    <section className="about-section" id="/about">
      <div className="about-sec max-width">
        <div className="img-box">
          <img src={banner2} alt="इलाहाबाद जन कल्याण समिति सेवा कार्य" loading="lazy" />
        </div>

        <div className="about-content">
          <span className="about-badge">हमारे बारे में • About Us</span>
          <h2>इलाहाबाद जन कल्याण समिति</h2>
          <span className="about-underline" />

          <p className="about-text">
            हमारा एनजीओ वंचितों के उत्थान, निराश्रितों का समर्थन करने, विकलांग
            लोगों को सशक्त बनाने, शिक्षा को बढ़ावा देने, पर्यावरण की रक्षा करने
            और राष्ट्रीय सेवा में योगदान देने के लिए समर्पित है। हम मिलकर सभी के
            लिए एक बेहतर समाज बनाने का प्रयास करते हैं!
          </p>

          <div className="about-pillars">
            {PILLARS.map(({ icon: Icon, label }) => (
              <div key={label} className="pillar-chip">
                <Icon className="pillar-icon" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
