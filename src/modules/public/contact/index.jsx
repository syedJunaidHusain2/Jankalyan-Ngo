import "./styles.scss";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaCheckCircle } from "react-icons/fa";
import whatsappLinkInput from "../../../utils/whatsappLinkInput";

const MAX_MESSAGE_LENGTH = 300;

const HELP_TYPES = [
  { id: "medical", label: "रक्तदान / चिकित्सा" },
  { id: "clothes", label: "कपड़े / राशन" },
  { id: "education", label: "शिक्षा सहायता" },
  { id: "disability", label: "दिव्यांग / वृद्ध मदद" },
  { id: "other", label: "अन्य सहायता" },
];

export default function ContactUs() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [helpType, setHelpType] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(digitsOnly);
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setError("कृपया अपना नाम लिखें।");
      return;
    }
    if (phone.length < 10) {
      setError("कृपया 10 अंकों का सही मोबाइल नंबर लिखें।");
      return;
    }
    if (!cleanMessage) {
      setError("कृपया अपनी मदद का विवरण लिखें।");
      return;
    }

    setError("");

    const selectedHelp = HELP_TYPES.find((item) => item.id === helpType);
    const lines = [
      "नमस्ते इलाहाबाद जन कल्याण समिति 🙏",
      "",
      `👤 नाम: ${cleanName}`,
      `📞 मोबाइल: ${phone}`,
    ];

    if (selectedHelp) lines.push(`📌 मदद का प्रकार: ${selectedHelp.label}`);
    if (cleanEmail) lines.push(`📧 ईमेल: ${cleanEmail}`);
    lines.push(`💬 संदेश: ${cleanMessage}`);

    whatsappLinkInput(lines.join("\n"));
    setSent(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setHelpType("");
    setMessage("");
    setError("");
    setSent(false);
  };

  const remaining = MAX_MESSAGE_LENGTH - message.length;

  return (
    <section className="contact-section" id="/contact">
      <div className="contact-container max-width">
        <div className="contact-header">
          <span className="contact-badge">सहायता केंद्र • Help &amp; Contact</span>
          <h2>मदद या संपर्क के लिए लिखें</h2>
          <span className="contact-underline" />
          <p className="contact-intro">
            चिकित्सा, कपड़े/राशन, शिक्षा, दिव्यांग या किसी भी सहायता के लिए नीचे
            विवरण भरें — आपका संदेश सीधे हमारे WhatsApp पर पहुँच जाएगा।
          </p>
        </div>

        <div className="contact-form-card">
          {error && (
            <p className="contact-alert contact-alert--error" role="alert">
              ⚠️ {error}
            </p>
          )}

          {sent && (
            <div className="contact-alert contact-alert--success" role="status">
              <FaCheckCircle className="alert-icon" />
              <div className="alert-body">
                <span>
                  WhatsApp खुल गया है! कृपया वहाँ <strong>Send</strong> बटन दबा दें।
                </span>
                <button type="button" className="reset-link-btn" onClick={handleReset}>
                  नया संदेश लिखें
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="field-label">
                किस तरह की मदद चाहिए? <span className="optional-tag">(वैकल्पिक)</span>
              </label>
              <div className="help-chips">
                {HELP_TYPES.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    className={`help-chip ${helpType === id ? "is-selected" : ""}`}
                    onClick={() => setHelpType((prev) => (prev === id ? "" : id))}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name" className="field-label">
                  आपका नाम / Name <span className="required-star">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="जैसे: रमेश कुमार"
                  value={name}
                  maxLength={80}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-phone" className="field-label">
                  मोबाइल नंबर / Phone <span className="required-star">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="10 अंकों का नंबर"
                  value={phone}
                  maxLength={10}
                  onChange={handlePhoneChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="field-label">
                ईमेल / Email <span className="optional-tag">(वैकल्पिक — ज़रूरी नहीं)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="खाली छोड़ सकते हैं"
                value={email}
                maxLength={100}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="contact-message" className="field-label">
                  मदद का विवरण / Message <span className="required-star">*</span>
                </label>
                <span className={`char-counter ${remaining <= 30 ? "is-low" : ""}`}>
                  {message.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder={
                    helpType
                      ? `${HELP_TYPES.find((h) => h.id === helpType)?.label} के बारे में अपनी ज़रूरत लिखें...`
                      : "हिंदी या English में अपनी ज़रूरत लिखें..."
                  }
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
            </div>

            <button type="submit" className="whatsapp-submit-btn">
              <FaWhatsapp className="wa-icon" />
              <span>WhatsApp पर संदेश भेजें</span>
            </button>
          </form>

          <div className="contact-call-line">
            <span>सीधे बात करना चाहते हैं?</span>
            <a href="tel:+918896321211" className="call-inline-link">
              <FaPhoneAlt /> +91 889-632-1211
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
