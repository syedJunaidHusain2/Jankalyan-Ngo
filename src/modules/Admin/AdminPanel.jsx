import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCamera,
  FaCheckCircle,
  FaCloudUploadAlt,
  FaExclamationCircle,
  FaImages,
  FaNewspaper,
  FaSignOutAlt,
  FaTrashAlt,
} from "react-icons/fa";
import logo from "../../assets/images/logomain.jpg";
import {
  ApiError,
  deletePhoto,
  fetchGallery,
  getSession,
  logout,
  uploadPhoto,
} from "../../utils/api";
import { compressImage } from "../../utils/compressImage";
import Bi from "./Bi";
import Login from "./Login";
import "./Admin.scss";

const today = () => new Date().toISOString().slice(0, 10);

const TABS = [
  { type: "event", icon: FaImages, hi: "इवेंट फोटो", en: "Event Photos" },
  { type: "news", icon: FaNewspaper, hi: "समाचार", en: "News" },
];

const LIMITS = { event: 200, news: 100 };

function Panel({ onLoggedOut }) {
  const [type, setType] = useState("event");
  const [items, setItems] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [picked, setPicked] = useState(null); // { file, preview }
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { kind, hi, en }
  const fileInput = useRef(null);

  const handleError = useCallback(
    (error) => {
      if (error instanceof ApiError && error.status === 401) return onLoggedOut();
      setMessage({
        kind: "error",
        hi: "कुछ गड़बड़ हो गई। इंटरनेट जाँचकर दोबारा कोशिश करें।",
        en: "Something went wrong. Check your internet and try again.",
      });
    },
    [onLoggedOut],
  );

  const refresh = useCallback(
    async (galleryType) => {
      setListLoading(true);
      try {
        setItems(await fetchGallery(galleryType, { fresh: true }));
      } catch (error) {
        handleError(error);
      } finally {
        setListLoading(false);
      }
    },
    [handleError],
  );

  useEffect(() => {
    refresh(type);
  }, [type, refresh]);

  useEffect(() => {
    return () => {
      if (picked?.preview) URL.revokeObjectURL(picked.preview);
    };
  }, [picked]);

  const switchTab = (next) => {
    if (busy) return;
    setType(next);
    setPicked(null);
    setMessage(null);
    setTitle("");
  };

  const handlePick = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setMessage(null);
    setPicked({ file, preview: URL.createObjectURL(file) });
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!picked) {
      return setMessage({ kind: "error", hi: "पहले फोटो चुनें।", en: "Please choose a photo first." });
    }
    if (items.length >= LIMITS[type]) {
      return setMessage({
        kind: "error",
        hi: "फोटो की सीमा पूरी हो गई है। पहले कोई पुरानी फोटो हटाएं।",
        en: "Photo limit reached. Please delete an old photo first.",
      });
    }

    setBusy(true);
    setMessage(null);

    try {
      const blob = await compressImage(picked.file);
      const newItem = await uploadPhoto(type, blob, { title: title.trim(), date });

      setItems((current) => [newItem, ...current.filter((entry) => entry.id !== newItem.id)]);
      setPicked(null);
      if (type === "news") setTitle("");
      setMessage({ kind: "success", hi: "फोटो सफलतापूर्वक अपलोड हो गई!", en: "Photo uploaded successfully!" });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return onLoggedOut();
      if (error instanceof ApiError && error.code === "limit_reached") {
        setMessage({
          kind: "error",
          hi: "फोटो की सीमा पूरी हो गई है। पहले कोई पुरानी फोटो हटाएं।",
          en: "Photo limit reached. Please delete an old photo first.",
        });
      } else if (error instanceof ApiError && error.code === "too_large") {
        setMessage({
          kind: "error",
          hi: "यह फोटो बहुत बड़ी है। कृपया दूसरी फोटो चुनें।",
          en: "This photo is too large. Please choose another photo.",
        });
      } else {
        setMessage({
          kind: "error",
          hi: "फोटो अपलोड नहीं हो पाई। दोबारा कोशिश करें।",
          en: "Photo failed to upload. Please try again.",
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item) => {
    const sure = window.confirm(
      "क्या आप सच में इस फोटो को हटाना चाहते हैं?\nAre you sure you want to delete this photo?",
    );
    if (!sure) return;
    setMessage(null);
    try {
      await deletePhoto(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setMessage({ kind: "success", hi: "फोटो हटा दी गई।", en: "Photo deleted." });
    } catch (error) {
      handleError(error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      onLoggedOut();
    }
  };

  const isNews = type === "news";
  const maxLimit = LIMITS[type];
  const usedCount = items.length;
  const usagePct = Math.min(100, Math.round((usedCount / maxLimit) * 100));
  const isFull = usedCount >= maxLimit;
  const isAlmostFull = !isFull && usagePct >= 80;
  const quotaState = isFull ? "full" : isAlmostFull ? "warn" : "ok";

  return (
    <div className="admin-shell">
      {/* Clean single-row top navigation bar matching main site */}
      <header className="admin-topbar">
        <div className="admin-topbar__inner">
          <Link to="/" className="admin-nav-btn">
            <FaArrowLeft />
            <span>वेबसाइट</span>
          </Link>

          <div className="admin-topbar__brand">
            <img src={logo} alt="इलाहाबाद जन कल्याण समिति" />
            <span>एडमिन पैनल</span>
          </div>

          <button type="button" className="admin-nav-btn admin-nav-btn--logout" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>लॉगआउट</span>
          </button>
        </div>
      </header>

      <main className="admin-panel">
        {/* Clean segmented tabs */}
        <nav className="admin-tabs" aria-label="Section">
          {TABS.map(({ type: tabType, icon: Icon, hi, en }) => (
            <button
              key={tabType}
              type="button"
              className={`admin-tab ${type === tabType ? "is-active" : ""}`}
              onClick={() => switchTab(tabType)}
            >
              <Icon className="admin-tab__icon" />
              <Bi hi={hi} en={en} />
            </button>
          ))}
        </nav>

        {/* Compact storage quota bar */}
        <section className={`admin-quota admin-quota--${quotaState}`} aria-live="polite">
          <div className="admin-quota__top">
            <span className="admin-quota__label">
              {isNews ? "समाचार सीमा / News Limit" : "इवेंट फोटो सीमा / Event Limit"}
            </span>
            <span className="admin-quota__count">
              {usedCount} / {maxLimit}
            </span>
          </div>
          <div className="admin-quota__bar">
            <div className="admin-quota__fill" style={{ width: `${usagePct}%` }} />
          </div>
          {isFull && (
            <p className="admin-quota__note">
              सीमा पूरी हो गई है। नई फोटो जोड़ने के लिए पहले नीचे से कोई पुरानी फोटो हटाएं।
            </p>
          )}
          {isAlmostFull && (
            <p className="admin-quota__note">
              केवल {maxLimit - usedCount} फोटो की जगह बची है।
            </p>
          )}
        </section>

        {message && (
          <div className={`admin-message admin-message--${message.kind}`} role="status">
            {message.kind === "success" ? (
              <FaCheckCircle className="admin-message__icon" />
            ) : (
              <FaExclamationCircle className="admin-message__icon" />
            )}
            <Bi hi={message.hi} en={message.en} />
          </div>
        )}

        {/* Simple step-by-step upload card */}
        <form className="admin-card" onSubmit={handleUpload}>
          <div className="admin-card__head">
            <h2>
              {isNews ? (
                <Bi hi="नया समाचार जोड़ें" en="Add News Photo" />
              ) : (
                <Bi hi="नई इवेंट फोटो जोड़ें" en="Add Event Photo" />
              )}
            </h2>
          </div>

          {isNews && (
            <div className="admin-fields-row">
              <label className="admin-field">
                <span className="admin-field__label">समाचार का शीर्षक / Title *</span>
                <input
                  type="text"
                  placeholder="जैसे: निःशुल्क नेत्र जांच शिविर"
                  value={title}
                  maxLength={200}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />
              </label>
              <label className="admin-field admin-field--date">
                <span className="admin-field__label">तारीख / Date *</span>
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </label>
            </div>
          )}

          <input ref={fileInput} type="file" accept="image/*" hidden onChange={handlePick} />

          {/* Tap-to-pick photo dropzone */}
          {!picked ? (
            <button
              type="button"
              className="admin-dropzone"
              disabled={busy || isFull}
              onClick={() => fileInput.current?.click()}
            >
              <span className="admin-dropzone__icon">
                <FaCamera />
              </span>
              <Bi hi="यहाँ टैप करके फोटो चुनें" en="Tap here to choose a photo" />
            </button>
          ) : (
            <div className="admin-picked-box">
              <img src={picked.preview} alt="Selected preview" className="admin-picked-box__img" />
              <div className="admin-picked-box__actions">
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={busy}
                  onClick={() => fileInput.current?.click()}
                >
                  <FaCamera />
                  <Bi inline hi="दूसरी चुनें" en="Change" />
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary"
                  disabled={busy || isFull}
                >
                  <FaCloudUploadAlt />
                  {busy ? (
                    <Bi inline hi="अपलोड हो रहा है…" en="Uploading…" />
                  ) : (
                    <Bi inline hi="अपलोड करें" en="Upload" />
                  )}
                </button>
              </div>
            </div>
          )}

          <p className="admin-optimize-note">
            फोटो अपने आप हल्की (optimize) होकर सेव होती है
          </p>
        </form>

        {/* Uploaded items list */}
        <section className="admin-list">
          <div className="admin-list__head">
            <h2>
              {isNews ? "अपलोड किए गए समाचार" : "अपलोड की गई फोटो"} ({items.length})
            </h2>
          </div>

          {listLoading && <p className="admin-empty">लोड हो रहा है… / Loading…</p>}
          {!listLoading && items.length === 0 && (
            <p className="admin-empty">अभी कोई फोटो अपलोड नहीं है। / No photos yet.</p>
          )}

          <div className="admin-grid">
            {items.map((item) => (
              <article key={item.id} className="admin-item">
                <img src={item.thumb} alt={item.title || "photo"} loading="lazy" />
                {isNews && (
                  <div className="admin-item__text">
                    <strong>{item.title}</strong>
                    <small>{item.date}</small>
                  </div>
                )}
                <button
                  type="button"
                  className="admin-delete-btn"
                  onClick={() => handleDelete(item)}
                >
                  <FaTrashAlt />
                  <span>हटाएं / Delete</span>
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default function AdminPanel() {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getSession()
      .then((session) => setStatus(session.authenticated ? "in" : "out"))
      .catch(() => setStatus("out"));
  }, []);

  const goOut = useCallback(() => setStatus("out"), []);

  if (status === "loading") {
    return (
      <div className="admin-login">
        <p className="admin-empty">लोड हो रहा है… / Loading…</p>
      </div>
    );
  }
  if (status === "out") return <Login onSuccess={() => setStatus("in")} />;
  return <Panel onLoggedOut={goOut} />;
}
