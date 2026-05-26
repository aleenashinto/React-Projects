import { useState } from "react";



const HOUSE_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  "https://images.unsplash.com/photo-1575517111478-7f6afd0973db?w=600&q=80",
];

const HERO_BG = "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80";
const MAP_IMG = "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=500&q=80";
const SMALL_HOUSE = "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&q=80";
const TESTIMONIAL_IMG = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80";
const CTA_BG = "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400&q=80";
const FOOTER_BG = "https://images.unsplash.com/photo-1448630360428-65456885c650?w=1400&q=80";

const properties = [
  { title: "The Pinnacle at Highland Park", price: "$3,58750.00", beds: 5, baths: 2, addr: "123 Maple Street, New York", img: HOUSE_IMAGES[0] },
  { title: "The Pinnacle at Highland Park", price: "$2,40089.00", beds: 3, baths: 2, addr: "750 Forest Lake, Denver, CO", img: HOUSE_IMAGES[1] },
  { title: "The Pinnacle at Highland Park", price: "$4,36745.00", beds: 3, baths: 2, addr: "53 Serenity Drive, Austin TX", img: HOUSE_IMAGES[2] },
  { title: "The Pinnacle at Highland Park", price: "$3,58750.00", beds: 9, baths: 2, addr: "123 Maple Street, New York", img: HOUSE_IMAGES[3] },
  { title: "The Pinnacle at Highland Park", price: "$2,40089.00", beds: 4, baths: 2, addr: "750 Forest Lake, Denver, CO", img: HOUSE_IMAGES[4] },
  { title: "The Pinnacle at Highland Park", price: "$4,36745.00", beds: 9, baths: 2, addr: "53 Serenity Drive, Austin TX", img: HOUSE_IMAGES[5] },
];

const faqs = [
  {
    q: "What types of properties do you sell?",
    a: "We specialize in residential, commercial, and luxury properties, offering a wide range of options to suit every buyer's needs and preferences."
  },
  {
    q: "How do I know if a property is a good investment?",
    a: "A good property investment depends on location, market demand, future development, rental income potential, and property condition. Our experts help analyze these factors to guide your decision."
  },
  {
    q: "Do I need to hire a real estate agent?",
    a: "While it is not mandatory, hiring a real estate agent can simplify the buying or selling process. Agents provide market knowledge, negotiation support, legal guidance, and access to better property options."
  },
  {
    q: "What's the process for buying a property?",
    a: "The process usually includes choosing a property, checking legal documents, arranging financing, making an offer, signing agreements, and completing registration and payment procedures."
  },
  {
    q: "Can I tour a property before purchasing?",
    a: "Yes, we arrange private property tours so buyers can inspect the location, design, neighborhood, and overall condition before making a final decision."
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'DM Sans', sans-serif; color: #1a1a1a; background: #fff; }

  .eg-root { overflow-x: hidden; }

  /* NAV */
  .eg-nav {
    position: absolute; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 48px;
  }
  .eg-nav-logo { font-family: 'Playfair Display', serif; font-size: 22px; color: #fff; font-weight: 700; letter-spacing: -0.5px; }
  .eg-nav-logo span { color: #a8d87a; }
  .eg-nav-links { display: flex; gap: 32px; list-style: none; }
  .eg-nav-links a { color: rgba(255,255,255,0.9); text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.2s; }
  .eg-nav-links a:hover, .eg-nav-links a.active { color: #fff; }
  .eg-nav-btn {
    background: #a8d87a; color: #1a1a1a; border: none; border-radius: 24px;
    padding: 10px 24px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background 0.2s;
  }
  .eg-nav-btn:hover { background: #93c863; }

  /* HERO */
  .eg-hero {
    position: relative; min-height: 100vh;
    background: linear-gradient(to bottom, rgba(10,30,10,0.55) 0%, rgba(10,40,10,0.4) 60%, rgba(255,255,255,0) 100%);
    display: flex; flex-direction: column; justify-content: center;
  }
  .eg-hero-bg {
    position: absolute; inset: 0; z-index: -1;
    background-image: url('${HERO_BG}');
    background-size: cover; background-position: center;
  }
  .eg-hero-content { padding: 0 48px; padding-top: 120px; max-width: 680px; }
  .eg-hero-tags { display: flex; gap: 10px; margin-bottom: 20px; }
  .eg-hero-tag {
    background: rgba(255,255,255,0.18); backdrop-filter: blur(8px);
    color: #fff; border-radius: 20px; padding: 6px 16px; font-size: 12px; font-weight: 500; cursor: pointer;
    border: 1px solid rgba(255,255,255,0.25); transition: background 0.2s;
  }
  .eg-hero-tag.active { background: rgba(255,255,255,0.35); }
  .eg-hero-tag:hover { background: rgba(255,255,255,0.28); }
  .eg-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 5vw, 64px); font-weight: 700; color: #fff;
    line-height: 1.1; margin-bottom: 24px;
  }
  .eg-hero-sub { color: rgba(255,255,255,0.85); font-size: 14px; line-height: 1.7; max-width: 340px; margin-bottom: 40px; }

  /* SEARCH BOX */
  .eg-search-box {
    background: #fff; border-radius: 12px; padding: 24px 28px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.18);
    max-width: 860px; margin: 0 48px 0 48px;
    position: relative; bottom: -40px;
  }
  .eg-search-title { font-size: 16px; font-weight: 600; margin-bottom: 16px; color: #1a1a1a; }
  .eg-search-row { display: flex; gap: 12px; align-items: flex-end; flex-wrap: wrap; }
  .eg-search-field { flex: 1; min-width: 140px; }
  .eg-search-field label { display: block; font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
  .eg-search-field select, .eg-search-field input {
    width: 100%; border: 1.5px solid #e5e5e5; border-radius: 8px;
    padding: 10px 14px; font-size: 14px; color: #1a1a1a; background: #fafafa;
    outline: none; font-family: 'DM Sans', sans-serif; appearance: none; cursor: pointer;
  }
  .eg-search-field select:focus, .eg-search-field input:focus { border-color: #a8d87a; }
  .eg-search-btn {
    background: #1a1a1a; color: #fff; border: none; border-radius: 8px;
    padding: 12px 28px; font-size: 14px; font-weight: 600; cursor: pointer;
    white-space: nowrap; transition: background 0.2s; font-family: 'DM Sans', sans-serif;
  }
  .eg-search-btn:hover { background: #333; }
  .eg-filter-row { display: flex; gap: 8px; margin-top: 14px; }
  .eg-filter-tag {
    background: #f3f3f3; border: 1.5px solid #e5e5e5; border-radius: 20px;
    padding: 6px 16px; font-size: 12px; font-weight: 500; cursor: pointer; transition: all 0.2s; color: #555;
  }
  .eg-filter-tag.active, .eg-filter-tag:hover { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }

  /* SECTION SPACING */
  .eg-section { padding: 80px 48px; }
  .eg-section-sm { padding: 48px 48px; }

  /* FEATURES */
  .eg-features { padding-top: 100px; }
  .eg-features-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; max-width: 1100px; margin: 0 auto; }
  .eg-features-title { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; line-height: 1.2; margin-bottom: 20px; }
  .eg-features-left-img { width: 100%; border-radius: 16px; object-fit: cover; height: 320px; }
  .eg-features-right { display: grid; gap: 16px; }
  .eg-feature-card {
    background: #f8f8f5; border-radius: 14px; padding: 22px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-items: start;
  }
  .eg-feature-card-title { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; margin-bottom: 8px; }
  .eg-feature-card-body { font-size: 13px; color: #666; line-height: 1.6; margin-bottom: 12px; }
  .eg-feature-card-price { font-size: 12px; color: #888; margin-bottom: 10px; }
  .eg-feature-card-price span { font-weight: 700; color: #1a1a1a; }
  .eg-feature-card-img { width: 100%; height: 90px; object-fit: cover; border-radius: 10px; }
  .eg-btn-dark {
    background: #1a1a1a; color: #fff; border: none; border-radius: 8px;
    padding: 10px 20px; font-size: 13px; font-weight: 600; cursor: pointer;
    font-family: 'DM Sans', sans-serif; display: inline-block; transition: background 0.2s;
  }
  .eg-btn-dark:hover { background: #333; }
  .eg-btn-outline {
    background: transparent; color: #1a1a1a; border: 1.5px solid #1a1a1a; border-radius: 8px;
    padding: 10px 20px; font-size: 13px; font-weight: 600; cursor: pointer;
    font-family: 'DM Sans', sans-serif; display: inline-block; transition: all 0.2s;
  }
  .eg-btn-outline:hover { background: #1a1a1a; color: #fff; }
  .eg-feature-caption { font-size: 12px; color: #888; margin-top: 12px; line-height: 1.6; }

  /* STATS */
  .eg-stats {
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid #ebebeb; border-bottom: 1px solid #ebebeb;
    padding: 40px 48px; max-width: 100%;
  }
  .eg-stat { text-align: center; padding: 12px; border-right: 1px solid #ebebeb; }
  .eg-stat:last-child { border-right: none; }
  .eg-stat-num { font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 700; }
  .eg-stat-label { font-size: 13px; color: #888; margin-top: 4px; }

  /* MAP SECTION */
  .eg-map-section {
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
    padding: 80px 48px; max-width: 1200px; margin: 0 auto;
  }
  .eg-map-img { width: 100%; border-radius: 16px; object-fit: cover; height: 340px; }
  .eg-map-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 700; line-height: 1.2; margin-bottom: 16px; }
  .eg-map-body { font-size: 14px; color: #666; line-height: 1.7; margin-bottom: 24px; }
  .eg-btn-green {
    background: #a8d87a; color: #1a1a1a; border: none; border-radius: 24px;
    padding: 12px 28px; font-size: 14px; font-weight: 600; cursor: pointer;
    font-family: 'DM Sans', sans-serif; transition: background 0.2s;
  }
  .eg-btn-green:hover { background: #93c863; }

  /* PROPERTIES */
  .eg-props-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
  .eg-props-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 700; }
  .eg-props-subtitle { font-size: 13px; color: #888; margin-top: 6px; max-width: 420px; }
  .eg-props-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .eg-prop-card { border-radius: 14px; overflow: hidden; background: #fff; box-shadow: 0 2px 12px rgba(0,0,0,0.07); transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
  .eg-prop-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.12); }
  .eg-prop-img-wrap { position: relative; }
  .eg-prop-img { width: 100%; height: 200px; object-fit: cover; }
  .eg-prop-badge {
    position: absolute; top: 12px; left: 12px;
    background: #a8d87a; color: #1a1a1a; font-size: 11px; font-weight: 700;
    border-radius: 6px; padding: 4px 10px;
  }
  .eg-prop-body { padding: 16px; }
  .eg-prop-meta { display: flex; gap: 16px; font-size: 12px; color: #888; margin-bottom: 8px; }
  .eg-prop-meta span { display: flex; align-items: center; gap: 4px; }
  .eg-prop-name { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
  .eg-prop-price { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: #1a1a1a; margin-bottom: 4px; }
  .eg-prop-addr { font-size: 12px; color: #aaa; }

  /* FAQ */
  .eg-faq-section { display: grid; grid-template-columns: 1fr 2fr; gap: 60px; padding: 80px 48px; }
  .eg-faq-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 700; line-height: 1.2; }
  .eg-faq-right-header { font-size: 13px; color: #777; line-height: 1.7; margin-bottom: 24px; }
  .eg-faq-item { border-top: 1px solid #ebebeb; padding: 18px 0; cursor: pointer; }
  .eg-faq-item:last-child { border-bottom: 1px solid #ebebeb; }
  .eg-faq-q { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 15px; }
  .eg-faq-icon { font-size: 20px; color: #888; transition: transform 0.3s; }
  .eg-faq-icon.open { transform: rotate(45deg); }
  .eg-faq-a { font-size: 13px; color: #666; line-height: 1.7; margin-top: 14px; }

  /* TESTIMONIALS */
  .eg-testimonials { padding: 80px 48px; }
  .eg-testimonials-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
  .eg-testimonials-title { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 700; }
  .eg-testimonials-meta { text-align: right; font-size: 13px; color: #888; }
  .eg-testimonials-meta strong { display: block; font-size: 20px; font-weight: 700; color: #1a1a1a; }
  .eg-testimonial-card {
    display: grid; grid-template-columns: auto 1fr; gap: 28px; align-items: center;
    background: #f8f8f5; border-radius: 16px; padding: 32px;
    max-width: 800px; margin: 0 auto; position: relative;
  }
  .eg-testimonial-img { width: 100px; height: 120px; object-fit: cover; border-radius: 10px; }
  .eg-testimonial-quote { font-size: 48px; color: #a8d87a; font-family: Georgia, serif; line-height: 0.6; }
  .eg-testimonial-body { font-size: 15px; color: #333; line-height: 1.7; margin-bottom: 16px; }
  .eg-testimonial-name { font-weight: 700; font-size: 15px; }
  .eg-testimonial-role { font-size: 13px; color: #888; }
  .eg-testimonial-controls { display: flex; gap: 8px; margin-top: 24px; justify-content: flex-end; }
  .eg-testimonial-btn {
    width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid #ddd;
    background: #fff; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .eg-testimonial-btn:hover { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }

  /* CTA */
  .eg-cta {
    position: relative; padding: 80px 48px; text-align: center;
    background-image: url('${CTA_BG}');
    background-size: cover; background-position: center;
  }
  .eg-cta::before { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0.55); }
  .eg-cta-content { position: relative; z-index: 1; }
  .eg-cta-title { font-family: 'Playfair Display', serif; font-size: clamp(28px, 4vw, 48px); color: #fff; font-weight: 700; margin-bottom: 12px; }
  .eg-cta-sub { color: rgba(255,255,255,0.8); font-size: 14px; margin-bottom: 32px; }
  .eg-btn-white {
    background: #fff; color: #1a1a1a; border: none; border-radius: 24px;
    padding: 14px 36px; font-size: 15px; font-weight: 700; cursor: pointer;
    font-family: 'DM Sans', sans-serif; transition: background 0.2s;
  }
  .eg-btn-white:hover { background: #f0f0f0; }

  /* FOOTER TOP */
  .eg-footer-top {
    background-color: #0d1a0d;
    position: relative; padding: 48px;
    display: grid; grid-template-columns: auto 1fr auto; gap: 32px; align-items: center;
    overflow: hidden;
  }
  .eg-footer-top::before {
    content: ''; position: absolute; inset: 0;
    background-image: url('${FOOTER_BG}');
    background-size: cover; background-position: center;
    opacity: 0.18;
  }
  .eg-footer-top-content { position: relative; z-index: 1; }
  .eg-footer-brand { font-family: 'Playfair Display', serif; font-size: 22px; color: #fff; font-weight: 700; }
  .eg-footer-brand span { color: #a8d87a; }
  .eg-footer-tagline { font-size: 24px; font-family: 'Playfair Display', serif; color: #fff; font-weight: 700; text-align: center; line-height: 1.3; }
  .eg-footer-tagline em { color: #a8d87a; font-style: normal; }
  .eg-footer-contact { text-align: right; color: rgba(255,255,255,0.8); font-size: 13px; line-height: 1.8; }

  /* FOOTER BOTTOM */
  .eg-footer-bottom {
    background: #0d1a0d; border-top: 1px solid rgba(255,255,255,0.1);
    padding: 20px 48px; display: grid; grid-template-columns: 1fr 1fr 1fr;
    align-items: center;
  }
  .eg-footer-links { display: flex; gap: 20px; list-style: none; }
  .eg-footer-links a { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 13px; transition: color 0.2s; }
  .eg-footer-links a:hover { color: #fff; }
  .eg-footer-copy { text-align: center; font-size: 12px; color: rgba(255,255,255,0.4); }
  .eg-footer-links-right { display: flex; gap: 20px; list-style: none; justify-content: flex-end; }
  .eg-footer-links-right a { color: rgba(255,255,255,0.6); text-decoration: none; font-size: 13px; transition: color 0.2s; }
  .eg-footer-links-right a:hover { color: #fff; }

  @media (max-width: 900px) {
    .eg-nav { padding: 16px 20px; }
    .eg-nav-links { display: none; }
    .eg-hero-content { padding: 0 20px; padding-top: 100px; }
    .eg-search-box { margin: 0 20px; }
    .eg-section { padding: 60px 20px; }
    .eg-features-grid { grid-template-columns: 1fr; }
    .eg-stats { grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .eg-map-section { grid-template-columns: 1fr; }
    .eg-props-grid { grid-template-columns: 1fr 1fr; }
    .eg-faq-section { grid-template-columns: 1fr; }
    .eg-footer-top { grid-template-columns: 1fr; gap: 20px; }
    .eg-footer-bottom { grid-template-columns: 1fr; gap: 12px; }
  }
  @media (max-width: 600px) {
    .eg-props-grid { grid-template-columns: 1fr; }
    .eg-testimonial-card { grid-template-columns: 1fr; }
  }
`;

export default function Home() {
  const [activeTag, setActiveTag] = useState("Buy");
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const tags = ["House", "Apartment", "Buy now"];
  const filters = ["All", "City", "Villa", "Residential", "Apartment"];

  return (
    <>
      <style>{styles}</style>
      <div className="eg-root">

        
        {/* HERO */}
        <section className="eg-hero">
          <div className="eg-hero-bg" />
          <div className="eg-hero-content">
            <div className="eg-hero-tags">
              {tags.map(t => (
                <button key={t} className={`eg-hero-tag${activeTag === t ? " active" : ""}`} onClick={() => setActiveTag(t)}>{t}</button>
              ))}
            </div>
            <h1 className="eg-hero-title">Build Your Future, One Property at a Time.</h1>
          </div>

          {/* SEARCH */}
          <div className="eg-search-box">
            <div className="eg-search-title">Find the best place</div>
            <div className="eg-search-row">
              <div className="eg-search-field">
                <label>Looking for</label>
                <select><option>Order Type</option><option>House</option><option>Apartment</option></select>
              </div>
              <div className="eg-search-field">
                <label>Price</label>
                <select><option>Price</option><option>Under $500k</option><option>$500k–$1M</option></select>
              </div>
              <div className="eg-search-field">
                <label>Locations</label>
                <select><option>Location</option><option>New York</option><option>Los Angeles</option></select>
              </div>
              <div className="eg-search-field">
                <label>Number of rooms</label>
                <select><option>2-3 rooms</option><option>4-5 rooms</option><option>6+</option></select>
              </div>
              <button className="eg-search-btn">Search Properties</button>
            </div>
            <div className="eg-filter-row">
              <span style={{ fontSize: 13, color: "#888", marginRight: 4, fontWeight: 500 }}>Filter</span>
              {filters.map(f => (
                <button key={f} className={`eg-filter-tag${activeFilter === f ? " active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="eg-section eg-features">
          <div className="eg-features-grid">
            <div>
              <h2 className="eg-features-title">Your primary home might begin to feel left out.</h2>
              <img src={HOUSE_IMAGES[0]} alt="House" className="eg-features-left-img" />
            </div>
            <div className="eg-features-right">
              <div style={{ fontSize: 13, color: "#777", marginBottom: 8, lineHeight: 1.7 }}>
                Can't living offers unique features and exceptional quality and prime locations.
              </div>
              <div className="eg-feature-card">
                <div>
                  <div className="eg-feature-card-title">Big things can happen in small spaces.</div>
                  <div className="eg-feature-card-body">With thoughtful design and smart impositions, you can discover every nook, making room for creativity.</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="eg-btn-dark">Go to</button>
                    <button className="eg-btn-outline">Learn more →</button>
                  </div>
                </div>
                <div>
                  <img src={SMALL_HOUSE} alt="Small house" className="eg-feature-card-img" />
                  <div className="eg-feature-card-price">Pricing Start at <span>$2356</span></div>
                </div>
              </div>
              <p className="eg-feature-caption">Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace.</p>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="eg-stats">
          {[
            { num: "100%", label: "Satisfaction Clients" },
            { num: "500+", label: "Property Sells" },
            { num: "150+", label: "Countries & Cities" },
            { num: "2,00+", label: "Positive reviews" },
          ].map(s => (
            <div key={s.num} className="eg-stat">
              <div className="eg-stat-num">{s.num}</div>
              <div className="eg-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* MAP SECTION */}
        <div className="eg-map-section">
          <img src={MAP_IMG} alt="Map" className="eg-map-img" />
          <div>
            <h2 className="eg-map-title">Discover Properties with the Best Value</h2>
            <p className="eg-map-body">From minimalist interiors to compact solutions, small spaces inspire by proving that you don't need much room.</p>
            <button className="eg-btn-green">Find Nearest Properties →</button>
          </div>
        </div>

        {/* PREMIER HOUSES */}
        <section className="eg-section">
          <div className="eg-props-header">
            <div>
              <h2 className="eg-props-title">Explore our premier houses</h2>
              <p className="eg-props-subtitle">Can't living offers unique features, exceptional quality, rare prime locations, ensuring an exclusive living experience.</p>
            </div>
            <button className="eg-btn-dark">See All Properties →</button>
          </div>
          <div className="eg-props-grid">
            {properties.map((p, i) => (
              <div key={i} className="eg-prop-card">
                <div className="eg-prop-img-wrap">
                  <img src={p.img} alt={p.title} className="eg-prop-img" />
                  <span className="eg-prop-badge">For Sale</span>
                </div>
                <div className="eg-prop-body">
                  <div className="eg-prop-meta">
                    <span>🛏 {p.beds} Bedrooms</span>
                    <span>🚿 {p.baths} Bathroom</span>
                  </div>
                  <div className="eg-prop-name">{p.title}</div>
                  <div className="eg-prop-price">{p.price}</div>
                  <div className="eg-prop-addr">📍 {p.addr}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="eg-faq-section">
          <div>
            <h2 className="eg-faq-title">Frequently asked questions</h2>
          </div>
          <div>
            <p className="eg-faq-right-header">Our experts guide you making informed investment decisions based on market insights. We offer residential, commercial, and luxury properties tailored to different preferences and budgets.</p>
            {faqs.map((f, i) => (
              <div key={i} className="eg-faq-item" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <div className="eg-faq-q">
                  <span>{f.q}</span>
                  <span className={`eg-faq-icon${openFaq === i ? " open" : ""}`}>+</span>
                </div>
                {openFaq === i && f.a && <div className="eg-faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="eg-testimonials">
          <div className="eg-testimonials-header">
            <h2 className="eg-testimonials-title">What our clients say<br />about us</h2>
            <div className="eg-testimonials-meta">
              <strong>500+</strong>
              Client Reviews
            </div>
          </div>
          <div className="eg-testimonial-card">
            <img src={TESTIMONIAL_IMG} alt="Sajibur Rahman" className="eg-testimonial-img" />
            <div>
              <div className="eg-testimonial-quote">"</div>
              <p className="eg-testimonial-body">Working with this team was a pleasure. They understood our vision and helped us find a property that exceeded our expectations. We couldn't have done it without them!</p>
              <div className="eg-testimonial-name">Sajibur Rahman</div>
              <div className="eg-testimonial-role">UI UX Designer</div>
            </div>
          </div>
          <div className="eg-testimonial-controls">
            <button className="eg-testimonial-btn">‹</button>
            <button className="eg-testimonial-btn">›</button>
          </div>
        </section>

        {/* CTA */}
        <section className="eg-cta">
          <div className="eg-cta-content">
            <h2 className="eg-cta-title">Ready to Make Your Dream<br />Property a Reality?</h2>
            <p className="eg-cta-sub">Explore a curated selection of properties that match your vision and lifestyle.</p>
            <button className="eg-btn-white">Get Started →</button>
          </div>
        </section>

        {/* FOOTER TOP */}
        <div className="eg-footer-top">
          <div className="eg-footer-top-content">
            <div className="eg-footer-brand">Ever<span>Green</span></div>
          </div>
          <div className="eg-footer-top-content" style={{ textAlign: "center" }}>
            <div className="eg-footer-tagline">Discover <em>Nature's</em> Wonders<br />with <em>Expert</em> Guidance</div>
          </div>
          <div className="eg-footer-top-content">
            <div className="eg-footer-contact">
              12345 Ganpur Dhaka Road,<br />
              Bangladesh<br />
              (+1839-849-8463)
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="eg-footer-bottom">
          <ul className="eg-footer-links">
            {["Home", "About", "Properties", "Services"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
          <div className="eg-footer-copy">© 2025 EverGreen. All rights reserved.</div>
          <ul className="eg-footer-links-right">
            {["Gallery", "FAQ", "Pricing", "Contact"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>

      </div>
    </>
  );
}