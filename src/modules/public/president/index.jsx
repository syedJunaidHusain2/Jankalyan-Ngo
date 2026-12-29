import { useRef, useState } from "react";
import {
  FaArrowRight,
  FaAward,
  FaBalanceScale,
  FaBullhorn,
  FaChevronDown,
  FaChevronUp,
  FaFlag,
  FaHandsHelping,
  FaQuoteLeft,
  FaUsers,
} from "react-icons/fa";
import presidentImg from "../../../assets/images/president.png";
import "./styles.scss";

const HIGHLIGHTS = [
  { value: "17+ वर्ष", label: "जनसेवा एवं संघर्ष" },
  { value: "100 पेटियाँ", label: "शिकायत अभियान 2026" },
  { value: "4 सम्मान", label: "प्रयाग गौरव व अन्य" },
  { value: "जनहित", label: "संवैधानिक आंदोलन" },
];

const TABS = [
  { id: "overview", label: "परिचय", icon: FaUsers },
  { id: "campaigns", label: "अभियान (7)", icon: FaFlag },
  { id: "rights", label: "अधिकार", icon: FaBalanceScale },
  { id: "awards", label: "सम्मान व लक्ष्य", icon: FaAward },
];

const WORK_AREAS = [
  "गरीबों और जरूरतमंदों की सहायता।",
  "नागरिक समस्याओं को शासन-प्रशासन तक पहुँचाना।",
  "अधिवक्ताओं के सम्मान और अधिकारों की रक्षा।",
  "पत्रकारों की सुरक्षा और निष्पक्ष पत्रकारिता के समर्थन में आवाज उठाना।",
  "प्रतियोगी छात्रों और बेरोजगार युवाओं की समस्याएँ उठाना।",
  "महिलाओं और कमजोर वर्गों के अधिकारों के लिए प्रयास।",
  "रक्तदान और मानव सेवा को प्रोत्साहन।",
  "सामाजिक सद्भाव और हिंदू-मुस्लिम एकता को मजबूत करना।",
];

const CAMPAIGNS = [
  {
    number: "1",
    title: "जनसंख्या जागरूकता रैली – 12 जुलाई 2023",
    paragraphs: [
      "इलाहाबाद जन कल्याण समिति के बैनर तले मोहम्मद हन्जला के नेतृत्व में प्रयागराज में जनसंख्या जागरूकता रैली आयोजित की गई। इसका उद्देश्य जनसंख्या नियंत्रण, परिवार कल्याण, शिक्षा और सीमित संसाधनों के संतुलित उपयोग के प्रति लोगों को जागरूक करना था।",
    ],
  },
  {
    number: "2",
    title: "महाकुंभ 2025 में श्रद्धालुओं की सेवा",
    paragraphs: [
      "महाकुंभ 2025 के दौरान इलाहाबाद जन कल्याण समिति ने प्रयागराज के बाई का बाग स्थित रैन बसेरे में दूर-दराज से आए श्रद्धालुओं को भोजन वितरित किया। इस सेवा अभियान के माध्यम से मानवता, अतिथि सत्कार और सामाजिक सद्भाव का संदेश दिया गया।",
    ],
  },
  {
    number: "3",
    title: "महाशिवरात्रि पर प्रसाद वितरण – 26 फरवरी 2025",
    paragraphs: [
      "प्रयागराज के मीरापुर स्थित हर्षवर्धन नगर में समिति की ओर से महाशिवरात्रि के पावन अवसर पर ठंडाई प्रसाद वितरण कार्यक्रम आयोजित किया गया। मोहम्मद हन्जला एवं समिति के पदाधिकारियों ने इसमें सहभागिता की।",
    ],
  },
  {
    number: "4",
    title: "फूलपुर अधिवक्ता प्रकरण – सितंबर 2026",
    paragraphs: [
      "फूलपुर क्षेत्र में एक अधिवक्ता से जुड़े विवाद के बाद इलाहाबाद जन कल्याण समिति ने अधिवक्ताओं के साथ मिलकर निष्पक्ष जांच और न्याय की मांग उठाई। मुख्यमंत्री के नाम ज्ञापन देकर कानूनी प्रक्रिया के तहत उचित कार्रवाई की मांग की गई।",
    ],
  },
  {
    number: "5",
    title: "संवैधानिक मुद्दों पर राष्ट्रपति को ज्ञापन – नवंबर 2026",
    paragraphs: [
      "समिति ने सामाजिक सद्भाव, कानून-व्यवस्था और संवैधानिक मूल्यों की रक्षा से जुड़े मुद्दों पर महामहिम राष्ट्रपति को संबोधित ज्ञापन प्रेषित किया। इस पहल का उद्देश्य लोकतांत्रिक व्यवस्था में संवैधानिक मूल्यों और सामाजिक शांति के महत्व को सामने लाना था।",
    ],
  },
  {
    number: "6",
    title: "शिकायत पेटी अभियान – 2026",
    paragraphs: [
      "प्रयागराज के विभिन्न क्षेत्रों में आम नागरिकों की समस्याओं को सीधे संकलित करने के लिए समिति ने 100 शिकायत पेटियाँ लगाने का अभियान शुरू किया।",
      "इस पहल के माध्यम से जनता को अपनी समस्याएँ लिखकर देने का अवसर प्रदान किया गया, ताकि शिकायतों को संबंधित विभागों और जिला प्रशासन तक पहुँचाया जा सके।",
      "अभियान के दौरान शिकायत पेटियों को नुकसान पहुँचने और चोरी होने की घटनाएँ भी सामने आईं। इसके बावजूद समिति ने जनसमस्याओं को उठाने का संकल्प जारी रखा।",
    ],
    quote: "आप सौ शिकायत पेटियाँ तोड़ोगे, हम दस हजार लगाएंगे। जनता की आवाज दबने नहीं दी जाएगी।",
  },
  {
    number: "7",
    title: "रक्तदान और हिंदू-मुस्लिम एकता – नवंबर 2026",
    paragraphs: [
      "इलाहाबाद जन कल्याण समिति के उपाध्यक्ष मोहम्मद यूनुस द्वारा रक्तदान किए जाने के अवसर पर समिति ने मानवता और सामाजिक एकता का संदेश दिया।",
      "इस अवसर पर मोहम्मद हन्जला ने कहा कि रक्त का कोई धर्म या जाति नहीं होती। किसी जरूरतमंद की जान बचाना मानवता की सबसे बड़ी सेवा है।",
    ],
  },
];

const CIVIC_ISSUES = [
  "खराब और जर्जर सड़कों की मरम्मत।",
  "जलभराव और नाली व्यवस्था में सुधार।",
  "खुले बिजली पैनल और लटकते तारों से सुरक्षा।",
  "खराब ट्रांसफार्मर की समस्या।",
  "स्वच्छता और नागरिक सुविधाओं में सुधार।",
  "दूरसंचार और इंटरनेट नेटवर्क की समस्या।",
  "नजूल भूमि के निवासियों के मालिकाना अधिकार और फ्रीहोल्ड से जुड़े मुद्दे।",
  "रजिस्ट्री कार्यालयों में कंप्यूटर और अन्य सुविधाओं की उपलब्धता बढ़ाने की मांग।",
];

const AWARDS = [
  {
    title: "प्रयाग गौरव सम्मान – 2026",
    description:
      "सामाजिक योगदान और जनहित के कार्यों के लिए वर्ष 2026 में प्रयाग गौरव सम्मान से सम्मानित किए गए।",
  },
  {
    title: "शहीद सम्राट मातादीन हेला सम्मान – 2026",
    description:
      "20 जुलाई 2026 को सामाजिक न्याय, वंचितों के अधिकार और जनसेवा के क्षेत्र में योगदान के लिए सम्मानित किया गया।",
  },
  {
    title: "संविधान दिवस की पूर्व संध्या पर सम्मान – नवंबर 2026",
    description:
      "वरिष्ठ अधिवक्ताओं के बीच संवैधानिक मूल्यों और नागरिक अधिकारों पर चर्चा के अवसर पर संविधान की पुस्तक भेंट कर सम्मानित किया गया।",
  },
  {
    title: "वरिष्ठ अधिवक्ताओं द्वारा सम्मान – नवंबर 2026",
    description:
      "बुंदेलखंड विश्वविद्यालय के पूर्व अध्यक्ष एवं वरिष्ठ अधिवक्ता इकबाल अहमद सिद्दीकी सहित वरिष्ठ अधिवक्ताओं द्वारा शॉल ओढ़ाकर और संविधान की पुस्तक भेंट कर सम्मानित किया गया।",
  },
];

const FUTURE_GOALS = [
  "जरूरतमंदों को कानूनी और सामाजिक मार्गदर्शन उपलब्ध कराना।",
  "गरीब और कमजोर वर्गों की आवाज शासन-प्रशासन तक पहुँचाना।",
  "युवाओं को शिक्षा और रोजगार के अवसरों के प्रति जागरूक करना।",
  "प्रतियोगी छात्रों की समस्याओं को उठाना।",
  "प्रयागराज की नागरिक सुविधाओं में सुधार के लिए प्रयास करना।",
  "अधिवक्ताओं और पत्रकारों के सम्मान एवं सुरक्षा की मांग उठाना।",
  "सामाजिक सद्भाव और मानव सेवा के अभियानों को आगे बढ़ाना।",
  "रक्तदान और जरूरतमंदों की सहायता के लिए जनभागीदारी बढ़ाना।",
];

export default function PresidentStory() {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const readerRef = useRef(null);
  const sectionRef = useRef(null);

  const activeIndex = TABS.findIndex((tab) => tab.id === activeTab);
  const nextTab = TABS[activeIndex + 1] || null;

  const selectTab = (tabId, scrollToTop = false) => {
    setActiveTab(tabId);
    if (scrollToTop && readerRef.current) {
      const y = readerRef.current.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleCloseReader = () => {
    setExpanded(false);
    if (sectionRef.current) {
      const y = sectionRef.current.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="president-section" id="/leadership" ref={sectionRef}>
      <div className="president-wrap max-width">
        <div className="president-header">
          <span className="president-badge">नेतृत्व एवं परिचय • Leadership</span>
          <h2>जनसेवा का एक सफर</h2>
          <span className="president-underline" />
        </div>

        {/* Unified Leadership Profile Card */}
        <article className="president-card">
          {/* Top Portrait + Identity Banner */}
          <div className="president-hero-bar">
            <div className="president-avatar-wrap">
              <img
                src={presidentImg}
                alt="एडवोकेट मोहम्मद हन्जला — अध्यक्ष, इलाहाबाद जन कल्याण समिति"
                className="president-avatar"
                loading="lazy"
              />
            </div>

            <div className="president-identity">
              <h3>एडवोकेट मोहम्मद हन्जला</h3>
              <p className="president-role">
                अध्यक्ष — इलाहाबाद जन कल्याण समिति, प्रयागराज
              </p>
              <p className="president-tagline">
                संघर्ष, सम्मान, संवैधानिक आंदोलन और इंसानियत की प्रेरणादायक यात्रा
              </p>
            </div>
          </div>

          {/* Compact Always-Visible Summary */}
          <div className="president-card-body">
            <blockquote className="president-quote">
              <FaQuoteLeft className="president-quote__icon" aria-hidden="true" />
              <p>
                पूरा प्रयागराज मेरा परिवार है। जनपद प्रयागराज के हर क्षेत्र के
                लिए मैं खड़ा हूँ और खड़ा रहूँगा।
              </p>
            </blockquote>

            <p className="president-lead">
              प्रयागराज की ऐतिहासिक धरती पर जनसेवा, सामाजिक न्याय, संवैधानिक
              अधिकारों और इंसानियत के लिए निरंतर सक्रिय मोहम्मद हन्जला एक अधिवक्ता
              एवं समाजसेवी हैं। उनका सार्वजनिक जीवन गरीबों, मजलूमों, जरूरतमंदों,
              बेरोजगार युवाओं, प्रतियोगी छात्रों, महिलाओं, मजदूरों, पत्रकारों और
              अधिवक्ताओं की समस्याओं को उठाने तथा उनके समाधान के लिए समर्पित रहा है।
            </p>

            <div className="president-stats">
              {HIGHLIGHTS.map((item) => (
                <div key={item.value} className="president-stat-chip">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            {!expanded && (
              <div className="president-toggle-wrap">
                <button
                  type="button"
                  className="president-toggle-btn"
                  onClick={() => setExpanded(true)}
                  aria-expanded={false}
                >
                  <span>पूरा सफर पढ़ें / Read Full Story</span>
                  <FaChevronDown />
                </button>
              </div>
            )}
          </div>

          {/* Seamless Expandable 4-Tab Reader inside the same card */}
          {expanded && (
            <div className="president-reader" ref={readerRef}>
              <div className="president-tabs" role="tablist" aria-label="जीवन परिचय के भाग">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === id}
                    className={`president-tab ${activeTab === id ? "is-active" : ""}`}
                    onClick={() => selectTab(id, true)}
                  >
                    <Icon className="president-tab__icon" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="president-panel" role="tabpanel">
                {activeTab === "overview" && (
                  <div className="story-stack">
                    <div className="story-block">
                      <h4>परिचय एवं संकल्प</h4>
                      <p>
                        इलाहाबाद जन कल्याण समिति के अध्यक्ष के रूप में मोहम्मद
                        हन्जला विभिन्न सामाजिक, नागरिक और संवैधानिक मुद्दों पर
                        शासन-प्रशासन का ध्यान आकर्षित करते रहे हैं। उनका मानना है
                        कि जनसेवा किसी पद या प्रतिष्ठा की मोहताज नहीं होती, बल्कि
                        इसका वास्तविक अर्थ जरूरतमंद व्यक्ति की आवाज बनना और उसके
                        अधिकारों के लिए संवैधानिक तरीके से संघर्ष करना है।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>जीवन की यात्रा और सामाजिक सोच</h4>
                      <p>
                        मोहम्मद हन्जला का सामाजिक जीवन लंबे समय से जनहित और
                        समाजसेवा के कार्यों से जुड़ा रहा है। लगभग 17 वर्षों से
                        सामाजिक गतिविधियों में सक्रिय रहते हुए उन्होंने समाज के
                        विभिन्न वर्गों की समस्याओं को समझने और उनके समाधान के लिए
                        प्रयास करने का संकल्प बनाए रखा है।
                      </p>
                      <p>
                        उनके पिता मरहूम मोहम्मद अशरफ और माता फातिमा नसरीन के
                        पारिवारिक संस्कारों ने उनके जीवन की सोच और सामाजिक
                        जिम्मेदारियों को दिशा दी।
                      </p>
                      <p>
                        उनके लिए समाजसेवा का अर्थ केवल आर्थिक सहायता देना नहीं,
                        बल्कि किसी पीड़ित की समस्या सुनना, उसे उचित कानूनी और
                        प्रशासनिक मार्गदर्शन देना तथा संबंधित विभाग तक उसकी आवाज
                        पहुँचाना भी है।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>इलाहाबाद जन कल्याण समिति: जनसेवा का संगठित माध्यम</h4>
                      <p>
                        इलाहाबाद जन कल्याण समिति, प्रयागराज में सामाजिक सरोकारों और
                        जनहित के मुद्दों को उठाने के उद्देश्य से सक्रिय संस्था है।
                        मोहम्मद हन्जला इसके अध्यक्ष के रूप में समिति के
                        पदाधिकारियों और कार्यकर्ताओं के साथ मिलकर विभिन्न जनहित
                        अभियानों का संचालन करते हैं।
                      </p>
                      <p className="story-sublabel">समिति के प्रमुख कार्यक्षेत्र हैं:</p>
                      <ul className="story-list">
                        {WORK_AREAS.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "campaigns" && (
                  <div className="story-stack">
                    <div className="story-block">
                      <h4>प्रमुख जनहित अभियान एवं संवैधानिक संघर्ष</h4>
                      <div className="campaign-list">
                        {CAMPAIGNS.map((campaign) => (
                          <article key={campaign.number} className="campaign-card">
                            <div className="campaign-card__head">
                              <span className="campaign-num">{campaign.number}</span>
                              <h5>{campaign.title}</h5>
                            </div>
                            {campaign.paragraphs.map((para) => (
                              <p key={para}>{para}</p>
                            ))}
                            {campaign.quote && (
                              <blockquote className="president-quote president-quote--compact">
                                <FaQuoteLeft className="president-quote__icon" aria-hidden="true" />
                                <p>{campaign.quote}</p>
                              </blockquote>
                            )}
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "rights" && (
                  <div className="story-stack">
                    <div className="story-block">
                      <h4>
                        <FaBullhorn className="block-icon" aria-hidden="true" />
                        <span>प्रयागराज की नागरिक समस्याओं के लिए पहल</span>
                      </h4>
                      <p>
                        मोहम्मद हन्जला ने प्रयागराज के विभिन्न क्षेत्रों की
                        बुनियादी समस्याओं को उठाने के लिए लगातार प्रयास किए हैं।
                        इनमें प्रमुख रूप से शामिल हैं:
                      </p>
                      <ul className="story-list">
                        {CIVIC_ISSUES.map((issue) => (
                          <li key={issue}>{issue}</li>
                        ))}
                      </ul>
                      <p>
                        इन मुद्दों पर समिति द्वारा संबंधित अधिकारियों को ज्ञापन,
                        प्रार्थना पत्र और शिकायतें देकर समाधान की मांग की जाती
                        रही है।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>शिक्षा, रोजगार और युवाओं के अधिकार</h4>
                      <p>
                        मोहम्मद हन्जला युवाओं को समाज की सबसे महत्वपूर्ण शक्ति
                        मानते हैं। प्रतियोगी छात्रों की समस्याओं, भर्ती परीक्षाओं
                        में पारदर्शिता, बेरोजगारी और स्वरोजगार से जुड़े मुद्दों को
                        उन्होंने विभिन्न अवसरों पर उठाया है।
                      </p>
                      <p>
                        ई-रिक्शा चालकों और मेहनतकश लोगों के सम्मान तथा उनकी
                        आजीविका से जुड़े सवाल भी उनके सामाजिक प्रयासों में शामिल
                        रहे हैं।
                      </p>
                      <p>
                        उनका मानना है कि मेहनत और ईमानदारी से आजीविका कमाने वाला
                        प्रत्येक व्यक्ति सम्मान का अधिकारी है।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>अधिवक्ता सम्मान और अधिकारों की रक्षा</h4>
                      <p>
                        अधिवक्ता समुदाय के हितों और सम्मान से जुड़े मुद्दे मोहम्मद
                        हन्जला के सार्वजनिक जीवन का महत्वपूर्ण हिस्सा रहे हैं।
                      </p>
                      <p>
                        वे अधिवक्ताओं की सुरक्षा, कार्यस्थल की सुविधाओं, न्यायालय
                        परिसर की नागरिक व्यवस्थाओं और अधिवक्ताओं के विरुद्ध होने
                        वाली कथित अन्यायपूर्ण कार्रवाई के मामलों में निष्पक्ष जांच
                        की मांग उठाते रहे हैं।
                      </p>
                      <p>
                        उनका मानना है कि अधिवक्ता न्याय व्यवस्था का महत्वपूर्ण अंग
                        हैं और उनके सम्मान तथा सुरक्षा का संरक्षण आवश्यक है।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>पत्रकार सुरक्षा और अभिव्यक्ति की स्वतंत्रता</h4>
                      <p>
                        स्वतंत्र पत्रकारिता लोकतंत्र की मजबूती का महत्वपूर्ण आधार
                        है। मोहम्मद हन्जला और इलाहाबाद जन कल्याण समिति पत्रकारों की
                        सुरक्षा, सम्मान और निष्पक्ष पत्रकारिता के समर्थन में आवाज
                        उठाते रहे हैं।
                      </p>
                      <p>
                        महिला पत्रकार शाहीन से जुड़े प्रकरण में समिति ने निष्पक्ष
                        जांच और पत्रकारों के साथ किसी भी प्रकार के दुर्व्यवहार के
                        विरुद्ध कानूनी कार्रवाई की मांग की।
                      </p>
                      <p>
                        समिति का मानना है कि पत्रकारों को निर्भीक होकर काम करने का
                        वातावरण मिलना चाहिए।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>
                        <FaHandsHelping className="block-icon" aria-hidden="true" />
                        <span>सामाजिक सद्भाव और इंसानियत</span>
                      </h4>
                      <p>
                        मोहम्मद हन्जला का सामाजिक दृष्टिकोण धर्म, जाति और समुदाय
                        से ऊपर उठकर मानवता को प्राथमिकता देने पर आधारित है।
                      </p>
                      <p>
                        उनके प्रयासों में धार्मिक पर्वों पर सेवा कार्यक्रम,
                        श्रद्धालुओं के लिए भोजन वितरण, रक्तदान, सामाजिक सहयोग और
                        आपसी भाईचारे को मजबूत करने वाली गतिविधियाँ शामिल रही हैं।
                      </p>
                      <p>
                        उनका स्पष्ट संदेश है कि इंसानियत सबसे बड़ा धर्म है और
                        समाज की वास्तविक शक्ति आपसी विश्वास, प्रेम और सहयोग में
                        निहित है।
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "awards" && (
                  <div className="story-stack">
                    <div className="story-block">
                      <h4>प्राप्त सम्मान और सामाजिक पहचान</h4>
                      <p>
                        जनहित और समाजसेवा के क्षेत्र में सक्रियता के लिए मोहम्मद
                        हन्जला को विभिन्न अवसरों पर सम्मानित किया गया है।
                      </p>
                      <div className="awards-grid">
                        {AWARDS.map((award) => (
                          <article key={award.title} className="award-card">
                            <span className="award-card__icon" aria-hidden="true">
                              <FaAward />
                            </span>
                            <div>
                              <h5>{award.title}</h5>
                              <p>{award.description}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                      <p className="awards-closing">
                        इन सम्मानों को मोहम्मद हन्जला अपनी सामाजिक जिम्मेदारी को
                        आगे बढ़ाने की प्रेरणा के रूप में देखते हैं।
                      </p>
                    </div>

                    <div className="story-block">
                      <h4>भविष्य के लक्ष्य और सामाजिक जिम्मेदारियाँ</h4>
                      <p>
                        मोहम्मद हन्जला का उद्देश्य जनसेवा के कार्यों को और अधिक
                        व्यापक एवं व्यवस्थित बनाना है। उनके प्रमुख लक्ष्य हैं:
                      </p>
                      <ul className="story-list">
                        {FUTURE_GOALS.map((goal) => (
                          <li key={goal}>{goal}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="story-block">
                      <h4>जनसेवा का मूल सिद्धांत</h4>
                      <p>
                        मोहम्मद हन्जला के सार्वजनिक जीवन का आधार यह विचार है कि
                        किसी व्यक्ति की वास्तविक पहचान उसके पद, प्रतिष्ठा या
                        सम्मान से नहीं, बल्कि समाज के प्रति उसके योगदान से बनती
                        है।
                      </p>
                      <p>
                        उनके लिए सबसे बड़ी उपलब्धि किसी जरूरतमंद व्यक्ति को न्याय
                        दिलाने के प्रयास में उसका साथ देना, किसी बेबस की आवाज
                        बनना और समाज में इंसानियत की भावना को मजबूत करना है।
                      </p>
                      <blockquote className="president-quote president-quote--compact">
                        <FaQuoteLeft className="president-quote__icon" aria-hidden="true" />
                        <p>
                          मेरी असली पहचान कोई पद या सम्मान नहीं, बल्कि उस बेबस की
                          दुआ है, जिसकी आवाज बनने का मुझे सौभाग्य मिला है।
                        </p>
                      </blockquote>
                    </div>

                    <div className="story-block story-block--closing">
                      <h4>सफर अभी जारी है</h4>
                      <p>
                        मोहम्मद हन्जला की जनसेवा यात्रा निरंतर जारी है। उनका
                        प्रयास है कि प्रयागराज के प्रत्येक क्षेत्र की समस्याओं को
                        सुना जाए, प्रत्येक जरूरतमंद व्यक्ति को उचित मार्गदर्शन
                        मिले और जनहित के मुद्दों पर संवैधानिक एवं लोकतांत्रिक
                        तरीके से आवाज उठाई जाती रहे।
                      </p>
                      <p>
                        उनका विश्वास है कि समाज में सकारात्मक बदलाव लाने के लिए
                        किसी बड़े पद की प्रतीक्षा करना आवश्यक नहीं है। सच्ची
                        इच्छाशक्ति, ईमानदार प्रयास और इंसानियत के प्रति समर्पण से
                        भी समाज में बदलाव की शुरुआत की जा सकती है।
                      </p>
                      <p className="story-finale">
                        मोहम्मद हन्जला – जनसेवा, न्याय, संविधान और इंसानियत के
                        रास्ते पर एक निरंतर सफर।
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom reader actions: Next Tab + Close (no scrolling back up!) */}
                <div className="president-reader-footer">
                  {nextTab && (
                    <button
                      type="button"
                      className="reader-next-btn"
                      onClick={() => selectTab(nextTab.id, true)}
                    >
                      <span>अगला भाग: {nextTab.label}</span>
                      <FaArrowRight />
                    </button>
                  )}
                  <button
                    type="button"
                    className="reader-close-btn"
                    onClick={handleCloseReader}
                  >
                    <FaChevronUp />
                    <span>संक्षिप्त करें / Close</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
