import "./styles.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { FaHandsHelping } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";
import { eventsData } from "../../../utils/data";

export default function Events() {
  const pauseOnTouch = (swiper) => swiper.autoplay?.stop();
  const resumeAfterTouch = (swiper) => swiper.autoplay?.start();

  return (
    <section className="initiatives-section" id="/events">
      <div className="event-container max-width">
        <div className="initiatives-header">
          <span className="initiatives-badge">हमारी प्रमुख पहल • Our Initiatives</span>
          <h2>समाज सेवा के प्रमुख अभियान</h2>
          <span className="initiatives-underline" />
          <p className="initiatives-sub">
            समाज हित में चलाए जा रहे हमारे अभियानों से जुड़ें और सहयोग करें
          </p>
        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={18}
          pagination={{ clickable: true }}
          navigation
          modules={[Pagination, Navigation, Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={eventsData.length > 3}
          onTouchStart={pauseOnTouch}
          onTouchEnd={resumeAfterTouch}
          className="initiatives-swiper"
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {eventsData?.map((item, id) => (
            <SwiperSlide key={id}>
              <article className="initiative-card">
                <div className="initiative-img-wrap">
                  <img src={item.img} alt={item.title} loading="lazy" />
                  {item.date && <span className="initiative-date">{item.date}</span>}
                </div>
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.content}</p>
                  <ScrollLink
                    to="/contact"
                    smooth
                    duration={500}
                    offset={-70}
                    className="initiative-cta"
                  >
                    <FaHandsHelping />
                    <span>सहयोग करें / जुड़ें</span>
                  </ScrollLink>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
