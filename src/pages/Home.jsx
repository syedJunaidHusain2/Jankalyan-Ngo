import About from "../modules/public/about";
import PresidentStory from "../modules/public/president";
import ContactUs from "../modules/public/contact";
import Events from "../modules/public/events";
import Footer from "../modules/public/footer";
import FooterEnd from "../modules/public/footer/FooterEnd";
import Hero from "../modules/public/hero";
import Navbar from "../modules/public/navbar";
import News from "../modules/public/news";
import Topbar from "../modules/public/topbar";

export default function Home() {
  return (
    <section>
      <Topbar />
      <Navbar />
      <Hero />
      <About />
      <PresidentStory />
      <Events />
      <News />
      <ContactUs />
      <Footer />
      <FooterEnd />
    </section>
  );
}
