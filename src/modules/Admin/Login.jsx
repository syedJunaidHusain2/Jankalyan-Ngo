import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import logo from "../../assets/images/logomain.jpg";
import { ApiError, login } from "../../utils/api";
import Bi from "./Bi";

export default function Login({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(password);
      onSuccess();
    } catch (err) {
      if (err instanceof ApiError && err.code === "wrong_password") {
        setError({ hi: "गलत पासवर्ड। कृपया दोबारा कोशिश करें।", en: "Wrong password. Please try again." });
      } else if (err instanceof ApiError && err.code === "too_many_attempts") {
        setError({ hi: "बहुत ज़्यादा कोशिशें। कुछ देर बाद दोबारा करें।", en: "Too many attempts. Please try again later." });
      } else if (err instanceof ApiError && err.code === "server_not_configured") {
        setError({ hi: "सर्वर अभी सेट नहीं है। डेवलपर से संपर्क करें।", en: "Server is not set up yet. Contact the developer." });
      } else {
        setError({ hi: "कुछ गड़बड़ हो गई। दोबारा कोशिश करें।", en: "Something went wrong. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <form className="admin-login__card" onSubmit={handleSubmit}>
        <div className="admin-login__brand">
          <img src={logo} alt="इलाहाबाद जन कल्याण समिति" className="admin-login__logo" />
          <h1>
            <Bi hi="एडमिन लॉगिन" en="Admin Login" />
          </h1>
          <p className="admin-login__org">इलाहाबाद जन कल्याण समिति • प्रयागराज</p>
        </div>

        {error && (
          <p className="admin-message admin-message--error" role="alert">
            <Bi {...error} />
          </p>
        )}

        <div className="admin-password-field">
          <FaLock className="admin-password-icon" aria-hidden="true" />
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="पासवर्ड लिखें / Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button
            type="button"
            className="admin-password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "पासवर्ड छुपाएं / Hide password" : "पासवर्ड देखें / Show password"}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <button type="submit" className="admin-btn admin-btn--primary" disabled={loading}>
          {loading ? <Bi hi="जाँच हो रही है…" en="Checking…" /> : <Bi hi="लॉगिन करें" en="Login" />}
        </button>

        <Link to="/" className="admin-login__home">
          <FaArrowLeft /> <Bi inline hi="वेबसाइट पर वापस जाएं" en="Back to website" />
        </Link>
      </form>
    </div>
  );
}
