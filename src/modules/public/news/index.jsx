import "./styles.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
  FaFacebookF,
  FaImages,
  FaInstagram,
  FaTimes,
} from "react-icons/fa";
import { useState, useEffect, useCallback, useMemo } from "react";
import { fetchGallery } from "../../../utils/api.js";
import collectionCollage from "../../../assets/images/collection_events_news.jpg";

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

const chunkBySize = (array, size) => {
  const pages = [];
  for (let i = 0; i < array.length; i += size) {
    pages.push(array.slice(i, i + size));
  }
  return pages;
};

export default function News() {
  const [newsList, setNewsList] = useState([]);
  const [eventImages, setEventImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 640px)").matches : false,
  );

  // Lightbox state: holds the active list (events or news) and current index
  const [lightbox, setLightbox] = useState(null); // { items: [{ url, title, date }], index: number }

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const onChange = (e) => setIsMobile(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [news, events] = await Promise.all([
          fetchGallery("news"),
          fetchGallery("event"),
        ]);
        setNewsList(news);
        setEventImages(events);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const openLightbox = (items, index) => setLightbox({ items, index });
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showPrev = useCallback(() => {
    setLightbox((curr) =>
      curr ? { ...curr, index: (curr.index - 1 + curr.items.length) % curr.items.length } : null,
    );
  }, []);

  const showNext = useCallback(() => {
    setLightbox((curr) =>
      curr ? { ...curr, index: (curr.index + 1) % curr.items.length } : null,
    );
  }, []);

  // Keyboard navigation for lightbox (Esc, Left, Right)
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, closeLightbox, showPrev, showNext]);

  // Mobile: 2x2 = 4 photos per slide; Desktop: 2x3 = 6 photos per slide
  const perPage = isMobile ? 4 : 6;
  const eventPages = useMemo(() => chunkBySize(eventImages, perPage), [eventImages, perPage]);
  const useEventSlider = eventImages.length > perPage;

  const autoplayConfig = {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  };

  const pauseOnTouch = (swiper) => swiper.autoplay?.stop();
  const resumeAfterTouch = (swiper) => swiper.autoplay?.start();

  const activePhoto = lightbox ? lightbox.items[lightbox.index] : null;

  const renderEventGrid = (pageItems, pageIndex = 0) => (
    <div className="events-grid">
      {pageItems.map((item, idx) => {
        const globalIndex = pageIndex * perPage + idx;
        return (
          <button
            key={item.id || globalIndex}
            type="button"
            className="events-card"
            onClick={() => openLightbox(eventImages, globalIndex)}
            aria-label={`View event photo ${globalIndex + 1}`}
          >
            <img
              src={item.thumb}
              loading="lazy"
              alt={`Event photo ${globalIndex + 1}`}
              className="event-image"
            />
            <div className="events-overlay">
              <FaExpandAlt className="zoom-icon" />
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="media-section" id="/news">
      <div className="media-box max-width">
        {/* NEWS SECTION (shown when news items exist) */}
        {newsList.length > 0 && (
          <div className="news-container">
            <div className="section-header">
              <span className="section-badge">ताज़ा ख़बरें • News</span>
              <h2>समाचार</h2>
              <span className="section-underline" />
              <p className="section-sub">समिति के हालिया कार्यों की प्रमुख झलकियां</p>
            </div>

            <div className="slider-shell">
              <Swiper
                key={`news-${isMobile ? "m" : "d"}-${newsList.length}`}
                modules={[Pagination, Navigation, Autoplay]}
                slidesPerView={1}
                spaceBetween={16}
                breakpoints={{
                  641: { slidesPerView: 2, spaceBetween: 20 },
                  1024: { slidesPerView: 3, spaceBetween: 24 },
                }}
                autoplay={autoplayConfig}
                loop={newsList.length > (isMobile ? 1 : 3)}
                navigation={!isMobile && newsList.length > 3}
                pagination={{ clickable: true }}
                onTouchStart={pauseOnTouch}
                onTouchEnd={resumeAfterTouch}
                className="gallery-swiper news-swiper"
              >
                {newsList.map((item, index) => (
                  <SwiperSlide key={item.id || index}>
                    <article
                      className="news-card"
                      onClick={() => openLightbox(newsList, index)}
                    >
                      <div className="news-img">
                        <img
                          src={item.thumb}
                          alt={item.title || "News"}
                          className="slider-image"
                          loading="lazy"
                        />
                        <span className="zoom-badge" aria-hidden="true">
                          <FaExpandAlt />
                        </span>
                      </div>
                      <div className="news-details">
                        {item.date && <span className="news-date">{formatDate(item.date)}</span>}
                        <h3 className="news-title">{item.title}</h3>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        )}

        {/* EVENTS GALLERY SECTION */}
        <div className="events-box">
          <div className="section-header">
            <span className="section-badge">फोटो संग्रह • Event Gallery</span>
            <h2>कार्यक्रम गैलरी</h2>
            <span className="section-underline" />
            {eventImages.length > 0 && (
              <p className="section-sub">किसी भी फोटो पर टैप करके बड़ा देखें</p>
            )}
          </div>

          {loading ? (
            <div className="events-grid">
              {Array.from({ length: perPage }).map((_, n) => (
                <div key={n} className="events-card events-card--skeleton" />
              ))}
            </div>
          ) : eventImages.length === 0 ? (
            <div className="empty-gallery-card">
              <span className="empty-gallery-icon" aria-hidden="true">
                <FaImages />
              </span>
              <p className="empty-gallery-title">
                नए कार्यक्रमों की झलकियाँ जल्द ही यहाँ जोड़ी जाएँगी।
              </p>
              <p className="empty-gallery-sub">
                समिति की ताज़ा गतिविधियों के लिए हमारे सोशल मीडिया पेज से जुड़ें:
              </p>
              <div className="empty-gallery-socials">
                <a
                  href="https://www.instagram.com/allahabad_jankalyan_samiti_ngo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="empty-social-pill"
                >
                  <FaInstagram />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/allahabad.jankalyansamiti/photos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="empty-social-pill"
                >
                  <FaFacebookF />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          ) : useEventSlider ? (
            <div className="slider-shell">
              <Swiper
                key={`events-${perPage}-${eventPages.length}`}
                modules={[Pagination, Navigation, Autoplay]}
                slidesPerView={1}
                spaceBetween={20}
                autoHeight
                autoplay={autoplayConfig}
                loop={eventPages.length > 1}
                navigation={!isMobile}
                pagination={{ clickable: true }}
                onTouchStart={pauseOnTouch}
                onTouchEnd={resumeAfterTouch}
                className="gallery-swiper events-swiper"
              >
                {eventPages.map((pageItems, pageIndex) => (
                  <SwiperSlide key={pageIndex}>
                    {renderEventGrid(pageItems, pageIndex)}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ) : (
            renderEventGrid(eventImages, 0)
          )}
        </div>

        {/* PRESS & HISTORICAL ARCHIVE COLLAGE */}
        <div className="archive-box">
          <div className="section-header">
            <span className="section-badge">मीडिया कवरेज • Press &amp; Archive</span>
            <h2>अख़बार कटिंग एवं ऐतिहासिक झलकियाँ</h2>
            <span className="section-underline" />
            <p className="section-sub">बड़ा करके पढ़ने के लिए तस्वीर पर टैप करें</p>
          </div>

          <button
            type="button"
            className="archive-card"
            onClick={() =>
              openLightbox(
                [
                  {
                    url: collectionCollage,
                    title: "इलाहाबाद जन कल्याण समिति — अख़बार कटिंग एवं ऐतिहासिक झलकियाँ",
                    date: "",
                  },
                ],
                0,
              )
            }
            aria-label="अख़बार कटिंग एवं ऐतिहासिक झलकियाँ बड़ा करके देखें"
          >
            <img
              src={collectionCollage}
              alt="इलाहाबाद जन कल्याण समिति — अख़बार कटिंग एवं कार्यक्रमों का संग्रह"
              className="archive-card__img"
              loading="lazy"
            />
            <span className="archive-zoom-pill">
              <FaExpandAlt aria-hidden="true" />
              <span>बड़ा करके देखें / Zoom</span>
            </span>
          </button>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {activePhoto && (
        <div className="gallery-modal" onClick={closeLightbox} role="dialog" aria-modal="true">
          <button
            type="button"
            className="gallery-modal__close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <FaTimes />
          </button>

          {lightbox.items.length > 1 && (
            <button
              type="button"
              className="gallery-modal__nav gallery-modal__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
            >
              <FaChevronLeft />
            </button>
          )}

          <div className="gallery-modal__content" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.url}
              alt={activePhoto.title || "Full view"}
              className="gallery-modal__img"
            />
            {(activePhoto.title || lightbox.items.length > 1) && (
              <div className="gallery-modal__caption">
                <div>
                  {activePhoto.title && <strong>{activePhoto.title}</strong>}
                  {activePhoto.date && <span>{formatDate(activePhoto.date)}</span>}
                </div>
                {lightbox.items.length > 1 && (
                  <span className="gallery-modal__counter">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
              </div>
            )}
          </div>

          {lightbox.items.length > 1 && (
            <button
              type="button"
              className="gallery-modal__nav gallery-modal__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
