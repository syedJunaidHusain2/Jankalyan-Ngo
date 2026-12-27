import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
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
  { type: "event", icon: "📸", hi: "इवेंट फोटो", en: "Event Photos" },
  { type: "news", icon: "📰", hi: "समाचार", en: "News" },
];

function Panel({ onLoggedOut }) {
  const [type, setType] = useState("event");
  const [items, setItems] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [picked, setPicked] = useState([]); // [{ file, preview }]
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today());
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(null); // { done, total }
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

  // free the preview memory when photos are replaced / the page is left
  useEffect(() => () => picked.forEach((entry) => URL.revokeObjectURL(entry.preview)), [picked]);

  const switchTab = (next) => {
    if (busy) return;
    setType(next);
    setPicked([]);
    setMessage(null);
    setTitle("");
  };

  const handlePick = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    setMessage(null);
    setPicked(files.map((file) => ({ file, preview: URL.createObjectURL(file) })));
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!picked.length) {
      return setMessage({ kind: "error", hi: "पहले फोटो चुनें।", en: "Please choose a photo first." });
    }
    setBusy(true);
    setMessage(null);
    setProgress({ done: 0, total: picked.length });
    let failed = 0;

    for (const [index, entry] of picked.entries()) {
      try {
        const blob = await compressImage(entry.file);
        await uploadPhoto(type, blob, { title: title.trim(), date });
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return onLoggedOut();
        failed += 1;
      }
      setProgress({ done: index + 1, total: picked.length });
    }

    setBusy(false);
    setProgress(null);
    setPicked([]);
    if (type === "news") setTitle("");
    setMessage(
      failed === 0
        ? { kind: "success", hi: "✅ अपलोड हो गया!", en: "Uploaded successfully!" }
        : {
            kind: "error",
            hi: `${failed} फोटो अपलोड नहीं हो पाई। दोबारा कोशिश करें।`,
            en: `${failed} photo(s) failed to upload. Please try again.`,
          },
    );
    refresh(type);
  };

  const handleDelete = async (item) => {
    const sure = window.confirm(
      "क्या आप सच में इसे हटाना चाहते हैं?\nAre you sure you want to delete this?",
    );
    if (!sure) return;
    setMessage(null);
    try {
      await deletePhoto(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setMessage({ kind: "success", hi: "🗑️ हटा दिया गया।", en: "Deleted." });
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

  return (
    <div className="admin-panel">
      <header className="admin-panel__header">
        <div className="admin-panel__title-group">
          <Link to="/" className="admin-btn admin-btn--back admin-btn--small">
            <FaArrowLeft /> <Bi hi="वेबसाइट" en="Back to Site" />
          </Link>
          <h1>
            🛠️ <Bi hi="एडमिन पैनल" en="Admin Panel" />
          </h1>
        </div>
        <button type="button" className="admin-btn admin-btn--danger admin-btn--small" onClick={handleLogout}>
          🚪 <Bi hi="लॉगआउट" en="Logout" />
        </button>
      </header>

      <nav className="admin-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.type}
            type="button"
            className={`admin-tab ${type === tab.type ? "is-active" : ""}`}
            onClick={() => switchTab(tab.type)}
          >
            {tab.icon} <Bi hi={tab.hi} en={tab.en} />
          </button>
        ))}
      </nav>

      {message && (
        <p className={`admin-message admin-message--${message.kind}`} role="status">
          <Bi hi={message.hi} en={message.en} />
        </p>
      )}

      <form className="admin-card" onSubmit={handleUpload}>
        <h2>
          {isNews ? (
            <Bi hi="नया समाचार जोड़ें" en="Add New News" />
          ) : (
            <Bi hi="नई फोटो जोड़ें" en="Add New Photos" />
          )}
        </h2>

        {isNews && (
          <>
            <label className="admin-field">
              <Bi hi="समाचार का शीर्षक" en="News Title" />
              <input
                type="text"
                value={title}
                maxLength={200}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
            </label>
            <label className="admin-field">
              <Bi hi="तारीख" en="Date" />
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
            </label>
          </>
        )}

        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple={!isNews}
          hidden
          onChange={handlePick}
        />
        <button
          type="button"
          className="admin-btn admin-btn--secondary"
          disabled={busy}
          onClick={() => fileInput.current?.click()}
        >
          📷 {isNews ? <Bi hi="फोटो चुनें" en="Choose Photo" /> : <Bi hi="फोटो चुनें" en="Choose Photos" />}
        </button>

        {picked.length > 0 && (
          <div className="admin-previews">
            {picked.map((entry) => (
              <img key={entry.preview} src={entry.preview} alt="" />
            ))}
          </div>
        )}

        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy || !picked.length}>
          {busy && progress ? (
            <Bi
              hi={`अपलोड हो रहा है… ${progress.done} / ${progress.total}`}
              en={`Uploading… ${progress.done} / ${progress.total}`}
            />
          ) : (
            <>
              ⬆️ <Bi hi={`अपलोड करें${picked.length ? ` (${picked.length})` : ""}`} en="Upload" />
            </>
          )}
        </button>
      </form>

      <section className="admin-list">
        <h2>
          <Bi hi={`अपलोड की गई फोटो (${items.length})`} en={`Uploaded Photos (${items.length})`} />
        </h2>
        {listLoading && (
          <p className="admin-empty">
            <Bi hi="लोड हो रहा है…" en="Loading…" />
          </p>
        )}
        {!listLoading && items.length === 0 && (
          <p className="admin-empty">
            <Bi hi="अभी कोई फोटो नहीं है।" en="No photos yet." />
          </p>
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
                className="admin-btn admin-btn--danger admin-btn--small"
                onClick={() => handleDelete(item)}
              >
                🗑️ <Bi hi="हटाएं" en="Delete" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AdminPanel() {
  const [status, setStatus] = useState("loading"); // loading | out | in

  useEffect(() => {
    getSession()
      .then((session) => setStatus(session.authenticated ? "in" : "out"))
      .catch(() => setStatus("out"));
  }, []);

  const goOut = useCallback(() => setStatus("out"), []);

  if (status === "loading") {
    return (
      <div className="admin-login">
        <p className="admin-empty">
          <Bi hi="लोड हो रहा है…" en="Loading…" />
        </p>
      </div>
    );
  }
  if (status === "out") return <Login onSuccess={() => setStatus("in")} />;
  return <Panel onLoggedOut={goOut} />;
}
