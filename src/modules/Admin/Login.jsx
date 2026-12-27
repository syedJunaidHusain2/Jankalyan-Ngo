import { useState } from "react";
import { Link } from "react-router-dom";
import { CiHome } from "react-icons/ci";
import { FaEye, FaEyeSlash } from "react-icons/fa";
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
        <h1>
          🔐 <Bi hi="एडमिन लॉगिन" en="Admin Login" />
        </h1>
        {error && (
          <p className="admin-message admin-message--error" role="alert">
            <Bi {...error} />
          </p>
        )}
        <div className="admin-password-field">
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="पासवर्ड / Password"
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
          <CiHome /> <Bi inline hi="वेबसाइट पर जाएं" en="Go to website" />
        </Link>
      </form>
    </div>
  );
}
