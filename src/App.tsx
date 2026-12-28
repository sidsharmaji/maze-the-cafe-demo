import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarHeart,
  Clock,
  Coffee,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import heroCafeImg from './assets/hero-cafe.jpg';
import coffeeCraftImg from './assets/coffee-craft.jpg';
import foodSpreadImg from './assets/food-spread.jpg';
import eveningVibeImg from './assets/evening-vibe.jpg';
import {
  CAFE_PHONE,
  CAFE_PHONE_DISPLAY,
  FAQS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  OCCASIONS,
  REVIEWS,
  type Lang,
  type MenuCategory,
} from './data/cafeData';
import { OrderModal } from './components/OrderModal';
import { ReserveModal } from './components/ReserveModal';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [category, setCategory] = useState<MenuCategory>('all');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderOpen, setOrderOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveOccasion, setReserveOccasion] = useState<string>('birthday');
  const [isStuck, setIsStuck] = useState(false);

  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setIsStuck(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src =
        'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
      document.head.appendChild(script);
    }
  }, []);

  const filteredItems = useMemo(
    () =>
      category === 'all'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart]
  );

  const knownTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const found = MENU_ITEMS.find((m) => m.id === id);
        return sum + (found?.price ? found.price * qty : 0);
      }, 0),
    [cart]
  );

  const closeMobileMenu = () => {
    const el = mobileMenuRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (el?.hidePopover) {
      try {
        el.hidePopover();
      } catch {
        // Already closed
      }
    }
  };

  const openReserve = (occ = 'birthday') => {
    setReserveOccasion(occ);
    setReserveOpen(true);
  };

  return (
    <div className="page-shell">
      {/* Dark Espresso State-Aware Header */}
      <div className={`sticky-header-wrap ${isStuck ? 'is-stuck' : ''}`}>
        <header className="site-header">
          <div className="header-inner">
            <a href="#top" className="brand-mark" aria-label="Maze The Cafe Home">
              <div className="brand-emblem" aria-hidden="true">
                <Coffee size={19} />
              </div>
              <div className="brand-text">
                <span className="brand-name">Maze The Cafe</span>
                <span className="brand-sub">
                  {lang === 'en' ? 'Telipara · Bilaspur' : 'तेलीपारा · बिलासपुर'}
                </span>
              </div>
            </a>

            <nav aria-label="Primary navigation">
              <ul className="nav-links-desktop">
                <li>
                  <a className="nav-link" href="#menu">
                    {lang === 'en' ? 'Direct Menu' : 'मेनू'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#craft">
                    {lang === 'en' ? 'Our Craft' : 'स्पेशलिटी'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#celebrations">
                    {lang === 'en' ? 'Parties & Tables' : 'पार्टी व टेबल'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#reviews">
                    {lang === 'en' ? 'Reviews' : 'रिव्यूज़'}
                  </a>
                </li>
                <li>
                  <a className="nav-link" href="#faq">
                    {lang === 'en' ? 'Visit & FAQ' : 'जानकारी'}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="header-actions">
              <div className="lang-toggle" role="group" aria-label="Language toggle">
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === 'en'}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === 'hi'}
                  onClick={() => setLang('hi')}
                >
                  हिं
                </button>
              </div>

              <button
                type="button"
                className="btn btn-gold btn-sm hide-mobile"
                onClick={() => openReserve('casual')}
              >
                <CalendarHeart size={15} />
                {lang === 'en' ? 'Reserve Table' : 'टेबल बुक करें'}
              </button>

              <button
                type="button"
                className="menu-trigger"
                aria-label="Open menu"
                aria-controls="cafe-mobile-nav"
                {...({ popovertarget: 'cafe-mobile-nav', popovertargetaction: 'toggle' } as Record<string, string>)}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </header>

        <div
          ref={mobileMenuRef}
          id="cafe-mobile-nav"
          className="mobile-menu-popover"
          {...({ popover: 'auto' } as Record<string, string>)}
        >
          <ul className="mobile-menu-list">
            {[
              { href: '#menu', en: 'Direct QR Menu (0% Fee)', hi: 'डायरेक्ट मेनू (0% चार्ज)' },
              { href: '#craft', en: 'Signature Craft', hi: 'स्पेशलिटी' },
              { href: '#celebrations', en: 'Birthday & Group Tables', hi: 'बर्थडे व पार्टी बुकिंग' },
              { href: '#reviews', en: 'Guest Reviews', hi: 'रिव्यूज़' },
              { href: '#faq', en: 'Hours & FAQ', hi: 'समय व सवाल' },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-menu-link"
                  onClick={closeMobileMenu}
                >
                  <span>{item[lang]}</span>
                  <ArrowUpRight size={16} color="#cdbca8" />
                </a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => {
                closeMobileMenu();
                openReserve('birthday');
              }}
            >
              <CalendarHeart size={16} />
              {lang === 'en' ? 'Reserve Table / Party' : 'टेबल / पार्टी बुक करें'}
            </button>
            <a
              href={`tel:+91${CAFE_PHONE}`}
              className="btn btn-outline-light"
              onClick={closeMobileMenu}
            >
              <Phone size={15} />
              {CAFE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <main id="top">
        {/* =====================================================
            Hero — Warm Dark-Roast Lounge
            ===================================================== */}
        <section className="hero">
          <div className="container hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow eyebrow-gold">
                {lang === 'en'
                  ? 'Est. 2017 · Hotel Grand Amba, Telipara'
                  : '2017 से · होटल ग्रैंड अंबा, तेलीपारा'}
              </span>
              <h1 className="hero-title">
                {lang === 'en' ? (
                  <>
                    Slow coffee, bold plates &amp; <em>late-evening</em> vibes.
                  </>
                ) : (
                  <>
                    लाजवाब कॉफी, चटपटे फ्लेवर्स और <em>यादगार</em> शाम।
                  </>
                )}
              </h1>
              <p className="hero-copy">
                {lang === 'en'
                  ? 'From velvety lattes and smoky Tandoori Maggi to Honey Chilli Potato and celebration booths — order directly with zero app commission or reserve your favourite corner table.'
                  : 'क्रीमी कैफे लाते और तंदूरी मैगी से लेकर हनी चिली पोटैटो और बर्थडे बूथ तक — बिना किसी ऐप कमीशन के सीधे WhatsApp ऑर्डर करें या अपनी टेबल बुक करें।'}
              </p>

              <div className="hero-cta-row">
                <a href="#menu" className="btn btn-gold">
                  <ShoppingBag size={17} />
                  {lang === 'en' ? 'Explore Menu (0% Fee)' : 'मेनू देखें (0% फीस)'}
                </a>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => openReserve('birthday')}
                >
                  <CalendarHeart size={17} />
                  {lang === 'en' ? 'Book Table / Party' : 'टेबल / पार्टी बुक करें'}
                </button>
              </div>

              <div className="hero-metrics">
                <div>
                  <span className="metric-val">
                    4.1
                    <Star size={19} fill="#E7B980" color="#E7B980" aria-hidden="true" />
                  </span>
                  <span className="metric-label">
                    {lang === 'en' ? '1,095+ Google · 2.1k Justdial' : '1,095+ Google रिव्यूज़'}
                  </span>
                </div>
                <div>
                  <span className="metric-val">4.3</span>
                  <span className="metric-label">
                    {lang === 'en' ? 'Rated on Swiggy' : 'Swiggy रेटिंग'}
                  </span>
                </div>
                <div>
                  <span className="metric-val">11–11</span>
                  <span className="metric-label">
                    {lang === 'en' ? 'Open Daily (AM – PM)' : 'रोज़ खुला (सुबह–रात)'}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual-wrap"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <div className="hero-frame">
                <img
                  src={heroCafeImg}
                  alt="Warm moody interior of Maze The Cafe with cognac leather booths and glowing brass espresso bar"
                  loading="eager"
                />
              </div>
              <div className="hero-floating-tag">
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.09em',
                      color: 'var(--accent-gold)',
                      fontWeight: 700,
                    }}
                  >
                    {lang === 'en' ? 'Direct Takeaway & Dine-In' : 'डायरेक्ट ऑर्डर व डाइन-इन'}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: '#fff' }}>
                    {lang === 'en' ? 'Telephone Exchange Rd, Telipara' : 'टेलीफोन एक्सचेंज रोड, तेलीपारा'}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-light-muted)' }}>
                    {lang === 'en' ? '₹200 – ₹1,000 for two' : 'दो लोगों के लिए ₹200 – ₹1,000'}
                  </div>
                </div>
                <a href={`tel:+91${CAFE_PHONE}`} className="btn btn-caramel btn-sm">
                  <Phone size={14} />
                  {lang === 'en' ? 'Call' : 'कॉल'}
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            Interactive Direct-Order QR Menu (0% Commission)
            ===================================================== */}
        <section id="menu" className="section-pad">
          <div className="container">
            <div className="menu-header">
              <div>
                <span className="eyebrow">
                  {lang === 'en' ? 'Direct QR Menu · Skip App Fees' : 'डायरेक्ट QR मेनू · बिना ऐप कमीशन'}
                </span>
                <h2 className="section-title">
                  {lang === 'en' ? 'Order fresh from our kitchen' : 'सीधे हमारी किचन से ऑर्डर करें'}
                </h2>
                <p className="section-lead">
                  {lang === 'en'
                    ? 'Tap dishes to build your takeaway pickup or table pre-order bag, then send straight to us on WhatsApp. Some seasonal prices confirm live.'
                    : 'पिकअप या टेबल प्री-ऑर्डर के लिए डिश चुनें और सीधे WhatsApp पर भेजें। बिना किसी अतिरिक्त ऐप चार्ज के ताज़ा खाना तैयार पाएं।'}
                </p>
              </div>
              {totalCount > 0 && (
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={() => setOrderOpen(true)}
                >
                  <ShoppingBag size={17} />
                  {lang === 'en' ? `Review Bag (${totalCount})` : `बैग देखें (${totalCount})`}
                </button>
              )}
            </div>

            <div className="filter-row" role="group" aria-label="Menu categories">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="filter-pill"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {filteredItems.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <article key={item.id} className="menu-card">
                    <div>
                      <div className="menu-card-top">
                        <span className="veg-mark">
                          <span className="veg-box" aria-hidden="true">
                            <span className="veg-dot" />
                          </span>
                          Veg
                        </span>
                        {item.tag && <span className="dish-tag">{item.tag[lang]}</span>}
                      </div>
                      <h3 className="dish-name">{item.name[lang]}</h3>
                      <p className="dish-desc">{item.desc[lang]}</p>
                    </div>

                    <div className="menu-card-foot">
                      {item.price !== null ? (
                        <span className="dish-price">₹{item.price}</span>
                      ) : (
                        <span className="dish-price-muted">
                          {lang === 'en' ? 'Confirm price on WA' : 'WA पर कीमत जानें'}
                        </span>
                      )}

                      {qty === 0 ? (
                        <button
                          type="button"
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => updateQty(item.id, 1)}
                        >
                          <Plus size={14} />
                          {lang === 'en' ? 'Add' : 'जोड़ें'}
                        </button>
                      ) : (
                        <div className="qty-control">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Remove one ${item.name.en}`}
                            onClick={() => updateQty(item.id, -1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ fontWeight: 700, minWidth: 18, textAlign: 'center', fontSize: '0.86rem' }}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Add one ${item.name.en}`}
                            onClick={() => updateQty(item.id, 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            Signature Craft Editorial Pair
            ===================================================== */}
        <section id="craft" className="section-pad section-latte">
          <div className="container">
            <div style={{ marginBottom: '2.25rem' }}>
              <span className="eyebrow">
                {lang === 'en' ? 'Why Bilaspur Picks Maze' : 'बिलासपुर की पसंद'}
              </span>
              <h2 className="section-title">
                {lang === 'en'
                  ? 'Crafted drinks, nostalgic music & shareable plates'
                  : 'खास कॉफी, लाजवाब प्लेलिस्ट और शेयर करने लायक डिशेज़'}
              </h2>
            </div>

            <div className="craft-grid">
              <article className="craft-card">
                <div className="craft-media">
                  <img
                    src={coffeeCraftImg}
                    alt="Artisan cappuccino latte art alongside iced caramel coffee on walnut table"
                    loading="eager"
                  />
                </div>
                <div className="craft-body">
                  <span className="dish-tag">
                    {lang === 'en' ? 'Coffee Bar' : 'कॉफी बार'}
                  </span>
                  <h3 className="dish-name" style={{ fontSize: '1.48rem' }}>
                    {lang === 'en'
                      ? 'Hot Brews, Iced Lattes & Thick Shakes'
                      : 'हॉट ब्रू, आइस्ड लाते एवं थिक शेक्स'}
                  </h3>
                  <p className="dish-desc">
                    {lang === 'en'
                      ? 'From smooth ₹127 cappuccinos to rich chilled shakes — brewed fresh whether you are catching up with friends or working off your laptop.'
                      : '₹127 की क्लासिक कैपुचीनो से लेकर ठंडे शेक्स तक — दोस्तों के साथ गपशप हो या लैपटॉप के साथ काम।'}
                  </p>
                </div>
              </article>

              <article className="craft-card">
                <div className="craft-media">
                  <img
                    src={foodSpreadImg}
                    alt="Honey chilli potato, cheesy garlic bread, steaming Asian wok noodles and fresh mocktails"
                    loading="eager"
                  />
                </div>
                <div className="craft-body">
                  <span className="dish-tag">
                    {lang === 'en' ? 'Kitchen Favourites' : 'किचन स्पेशल'}
                  </span>
                  <h3 className="dish-name" style={{ fontSize: '1.48rem' }}>
                    {lang === 'en'
                      ? 'Honey Chilli Potato, Wok Noodles & Garlic Bread'
                      : 'हनी चिली पोटैटो, नूडल्स और चीज़ी गार्लिक ब्रेड'}
                  </h3>
                  <p className="dish-desc">
                    {lang === 'en'
                      ? 'A pure-veg-friendly multi-cuisine kitchen serving fresh Asian plates, Tandoori Maggi, Mexican Rice Sushi, pizzas, and hearty mains.'
                      : 'ताज़ा एशियन फूड, तंदूरी मैगी, मेक्सिकन राइस सुशी, पिज़्ज़ा और फैमिली डिनर कॉम्बो एक ही छत के नीचे।'}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            Birthday & Group Celebrations Section
            ===================================================== */}
        <section id="celebrations" className="section-pad section-roast">
          <div className="container celebration-grid">
            <div className="celebration-media">
              <img
                src={eveningVibeImg}
                alt="Friends celebrating a birthday with sparkler chocolate cake at warm candlelit cafe table"
                loading="eager"
              />
            </div>

            <div>
              <span className="eyebrow eyebrow-gold">
                {lang === 'en' ? 'Gather & Celebrate' : 'जश्न मनाएं साथ में'}
              </span>
              <h2 className="section-title" style={{ color: 'var(--ink-light)' }}>
                {lang === 'en'
                  ? 'Host birthdays, dates & squad nights without the fuss'
                  : 'बर्थडे, डेट या ग्रुप पार्टी — बिना किसी झंझट के'}
              </h2>
              <p className="section-lead" style={{ color: 'var(--ink-light-muted)' }}>
                {lang === 'en'
                  ? 'Reserve a cozy corner booth or group table right in Telipara with curated playlists, fresh mocktails, and custom food spreads.'
                  : 'तेलीपारा में शानदार म्यूज़िक, ताज़े मॉकटेल्स और अपनी पसंद के फूड कॉम्बो के साथ कोज़ी बूथ या ग्रुप टेबल बुक करें।'}
              </p>

              <div className="occasion-list">
                {OCCASIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className="occasion-chip"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    onClick={() => openReserve(o.id)}
                  >
                    {o[lang]} →
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-gold"
                onClick={() => openReserve('birthday')}
              >
                <CalendarHeart size={18} />
                {lang === 'en' ? 'Book Your Celebration Slot' : 'अपना पार्टी स्लॉट बुक करें'}
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================
            Authentic Bilaspur Reviews
            ===================================================== */}
        <section id="reviews" className="section-pad">
          <div className="container">
            <div style={{ marginBottom: '2.25rem' }}>
              <span className="eyebrow">
                {lang === 'en' ? 'What Bilaspur Says' : 'मेहमानों के अनुभव'}
              </span>
              <h2 className="section-title">
                {lang === 'en' ? (
                  <>
                    Loved across 1,095+ Google &amp; 2.1k Justdial reviews{' '}
                    <span style={{ color: '#c47b38' }}>★</span>
                  </>
                ) : (
                  <>
                    1,095+ Google व 2.1k Justdial रिव्यूज़ का भरोसा{' '}
                    <span style={{ color: '#c47b38' }}>★</span>
                  </>
                )}
              </h2>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((rev) => (
                <article key={rev.id} className="review-card">
                  <p className="review-quote">“{rev.quote[lang]}”</p>
                  <div className="review-meta">
                    <span style={{ fontWeight: 600, color: 'var(--ink-dark)' }}>
                      {rev.favorite[lang]}
                    </span>
                    <span>{rev.source}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            Location & FAQ Accordion
            ===================================================== */}
        <section id="faq" className="section-pad section-latte">
          <div className="container faq-wrap">
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <span className="eyebrow">
                {lang === 'en' ? 'Plan Your Visit' : 'आने से पहले जानकारी'}
              </span>
              <h2 className="section-title">
                {lang === 'en' ? 'Hours, location & quick answers' : 'समय, पता और जरूरी सवाल'}
              </h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item) => (
                <details key={item.id} className="faq-item">
                  <summary className="faq-summary">{item.q[lang]}</summary>
                  <p className="faq-body">{item.a[lang]}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          Dark Espresso Footer
          ===================================================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  marginBottom: '0.5rem',
                }}
              >
                Maze The Cafe
              </div>
              <p className="footer-text">
                {lang === 'en'
                  ? 'Coffee, Asian kitchen, quick bites & hangout lounge serving Bilaspur since 2017.'
                  : '2017 से बिलासपुर में कॉफी, एशियन फूड, स्नैक्स और हैंगआउट लाउंज।'}
              </p>
              <div style={{ marginTop: '1.1rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => openReserve('casual')}
                >
                  {lang === 'en' ? 'Reserve Table' : 'टेबल बुक करें'}
                </button>
                <a href={`tel:+91${CAFE_PHONE}`} className="btn btn-outline-light btn-sm">
                  <Phone size={14} />
                  {CAFE_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">
                {lang === 'en' ? 'Flagship Location' : 'मुख्य पता'}
              </h3>
              <p className="footer-text" style={{ display: 'flex', gap: '0.45rem' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  Hotel Grand Amba Building, Ground Floor, Telephone Exchange Rd, Telipara, Bilaspur 495001
                </span>
              </p>
              <p className="footer-text" style={{ fontSize: '0.82rem', marginTop: '0.5rem' }}>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Maze+The+Cafe+Telephone+Exchange+Road+Telipara+Bilaspur"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}
                >
                  {lang === 'en' ? 'Open in Google Maps ↗' : 'Google Maps पर देखें ↗'}
                </a>
              </p>
            </div>

            <div>
              <h3 className="footer-heading">
                {lang === 'en' ? 'Hours & Contact' : 'समय व संपर्क'}
              </h3>
              <p className="footer-text" style={{ display: 'flex', gap: '0.45rem' }}>
                <Clock size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{lang === 'en' ? 'Open Daily: 11:00 AM – 11:00 PM' : 'रोज़ खुला: 11:00 AM – 11:00 PM'}</span>
              </p>
              <p className="footer-text" style={{ marginTop: '0.45rem' }}>
                {lang === 'en'
                  ? 'Rama Magneto Mall outlet: call to confirm hours.'
                  : 'रामा मैग्नेटो मॉल आउटलेट की पुष्टि कॉल पर करें।'}
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Maze The Cafe, Bilaspur (C.G.). All rights reserved.</span>
            <span>
              {lang === 'en'
                ? 'Interactive Concept Demo · Zero-Commission Ordering'
                : 'इंटरैक्टिव डेमो · जीरो-कमीशन डायरेक्ट ऑर्डर'}
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Direct Order Bag Pill */}
      <button
        type="button"
        className="floating-bag-btn"
        onClick={() => setOrderOpen(true)}
      >
        <ShoppingBag size={17} color="#E7B980" />
        <span>
          {totalCount > 0
            ? knownTotal > 0
              ? `₹${knownTotal}`
              : lang === 'en'
              ? 'View Bag'
              : 'बैग देखें'
            : lang === 'en'
            ? 'Order Bag'
            : 'ऑर्डर बैग'}
        </span>
        <span className="bag-badge">{totalCount}</span>
      </button>

      {/* Mobile Bottom Sticky Action Bar */}
      <div className="mobile-sticky-bar">
        <a href={`tel:+91${CAFE_PHONE}`} className="btn btn-outline-light btn-sm">
          <Phone size={15} />
          {lang === 'en' ? 'Call Cafe' : 'कॉल करें'}
        </a>
        <button
          type="button"
          className="btn btn-gold btn-sm"
          onClick={() => openReserve('casual')}
        >
          <MessageCircle size={15} />
          {lang === 'en' ? 'Reserve Table' : 'टेबल बुक करें'}
        </button>
      </div>

      {/* Native Modals */}
      <OrderModal
        isOpen={orderOpen}
        onClose={() => setOrderOpen(false)}
        lang={lang}
        cart={cart}
        onUpdateQty={updateQty}
        onClearCart={() => setCart({})}
      />
      <ReserveModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        lang={lang}
        initialOccasion={reserveOccasion}
      />
    </div>
  );
}
