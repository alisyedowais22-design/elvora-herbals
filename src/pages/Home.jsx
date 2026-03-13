import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import {
  newArrivals, bestSellers, organicSeeds, bundles,
  soapCategories, skinSteps, testimonials
} from '../data/data';
import { useCart } from '../context/CartContext';
import './Home.css';

/* ── Scroll Reveal ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ════════════════════════════════════════
   BG SLIDER DATA
   ➜ Apni images yahan replace karo
════════════════════════════════════════ */
const BG_SLIDES = [
  {
    /* ──────────────────────────────────────────────
       HERO BACKGROUND IMAGE 1
       Yahan apni pehli background image URL daalo
       Elvora ki original slide image hai abhi
    ──────────────────────────────────────────────── */
    src: 'https://elvoraherbals.com/wp-content/uploads/2025/02/h2-slide-01.jpg',
    label: 'Pure Herbal — Weekend Special Offer',
  },
  {
    /* ──────────────────────────────────────────────
       HERO BACKGROUND IMAGE 2
       Yahan apni doosri background image URL daalo
    ──────────────────────────────────────────────── */
    src: 'https://elvoraherbals.com/wp-content/uploads/2025/02/h2-slide-02.jpg',
    label: 'Glow Naturally with Elvora Herbals',
  },
];

/* ════════════════════════════════════════
   HERO PRODUCT SLIDER DATA
   ➜ Ye products hero ke right side mein
     ek ek karke slide hote hain
════════════════════════════════════════ */
const HERO_PRODUCTS = [
  {
    id: 6,
    name: 'Black Seed Oil',
    sub: 'Ancient Remedy',
    price: 850,
    originalPrice: 1050,
    discount: 19,
    badge: '🏆 Bestseller',
    img: 'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.42-PM-300x300.jpeg',
    bg: 'linear-gradient(135deg,#fce4ec,#f8bbd0)',
  },
  {
    id: 1,
    name: 'Almond Oil',
    sub: 'Pure Cold Pressed',
    price: 350,
    originalPrice: 560,
    discount: 38,
    badge: '🔥 Best Deal',
    img: 'https://elvoraherbals.com/wp-content/uploads/2025/09/Elvora-300x300.png',
    bg: 'linear-gradient(135deg,#fff0f7,#fce4ec)',
  },
  {
    id: 7,
    name: 'Castor Oil',
    sub: 'Hair Growth',
    price: 400,
    originalPrice: 500,
    discount: 20,
    badge: '⭐ Top Rated',
    img: 'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.43-PM-300x300.jpeg',
    bg: 'linear-gradient(135deg,#fce4ec,#fff8fb)',
  },
  {
    id: 101,
    name: 'Rosemary Oil',
    sub: 'Hair Growth & Care',
    price: 400,
    originalPrice: 500,
    discount: 20,
    badge: '🌿 New Arrival',
    img: 'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.54-PM-2-300x300.jpeg',
    bg: 'linear-gradient(135deg,#fff0f7,#fce4ec)',
  },
];

/* ════════════════════════════════════════
   BG SLIDER COMPONENT
════════════════════════════════════════ */
function HeroBgSlider({ current }) {
  return (
    <div className="hero__bg-slider">
      {BG_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`hero__bg-slide ${i === current ? 'hero__bg-slide--active' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
        />
      ))}
    </div>
  );
}

/* ════════════════════════════════════════
   HERO PRODUCT SLIDER CARD
════════════════════════════════════════ */
function HeroProductCard({ product, direction }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };
  return (
    <div className={`hpcard hpcard--${direction}`} style={{ background: product.bg }}>
      <div className="hpcard__badge">{product.badge}</div>
      <div className="hpcard__body">
        <img src={product.img} alt={product.name} className="hpcard__img" />
        <div className="hpcard__info">
          <h3 className="hpcard__name">{product.name}</h3>
          <p className="hpcard__sub">{product.sub}</p>
          <div className="hpcard__prices">
            <span className="hpcard__orig">₨ {product.originalPrice.toLocaleString()}</span>
            <span className="hpcard__price">₨ {product.price.toLocaleString()}</span>
            <span className="hpcard__disc">-{product.discount}%</span>
          </div>
          <button
            className={`hpcard__btn ${added ? 'hpcard__btn--added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   SPIN THE WHEEL COMPONENT
════════════════════════════════════════ */
const WHEEL_SEGMENTS = [
  { label: '10% OFF',    color: '#e91e63', textColor: '#fff' },
  { label: 'Try Again', color: '#fce4ec', textColor: '#c2185b' },
  { label: '10% OFF',   color: '#c2185b', textColor: '#fff' },
  { label: 'Try Again', color: '#f8bbd0', textColor: '#880e4f' },
  { label: '10% OFF',   color: '#880e4f', textColor: '#fff' },
  { label: 'Try Again', color: '#fce4ec', textColor: '#c2185b' },
  { label: '10% OFF',   color: '#ad1457', textColor: '#fff' },
  { label: 'Try Again', color: '#f48fb1', textColor: '#880e4f' },
];
const SEG_COUNT = WHEEL_SEGMENTS.length;
const SEG_ANGLE = 360 / SEG_COUNT;

function SpinWheel({ onClose }) {
  const canvasRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [coupon, setCoupon] = useState('');
  const currentRotation = useRef(0);

  useEffect(() => { drawWheel(canvasRef.current, 0); }, []);

  function drawWheel(canvas, rot) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 8;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    WHEEL_SEGMENTS.forEach((seg, i) => {
      const start = ((i * SEG_ANGLE - 90) * Math.PI) / 180 + (rot * Math.PI) / 180;
      const end   = start + (SEG_ANGLE * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + (SEG_ANGLE * Math.PI) / 360);
      ctx.textAlign = 'right';
      ctx.fillStyle = seg.textColor;
      ctx.font = `bold ${seg.label.length > 8 ? 11 : 13}px Inter, sans-serif`;
      ctx.fillText(seg.label, r - 10, 5);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#e91e63';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#c2185b';
    ctx.font = 'bold 10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('SPIN', cx, cy + 4);
  }

  function spin() {
    if (spinning || result) return;
    setSpinning(true);
    // Always land on a "10% OFF" segment (segments 0,2,4,6)
    const winSegments = [0, 2, 4, 6];
    const targetSeg   = winSegments[Math.floor(Math.random() * winSegments.length)];
    const extra       = 1800 + Math.random() * 360; // 5+ full rotations
    const finalAngle  = extra + (360 - targetSeg * SEG_ANGLE - SEG_ANGLE / 2);
    const total       = currentRotation.current + finalAngle;

    let start = null;
    const duration = 4000;
    const startRot = currentRotation.current;

    function ease(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animate(ts) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const current  = startRot + finalAngle * ease(progress);
      currentRotation.current = current;
      drawWheel(canvasRef.current, current % 360);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        setResult('win');
        const code = 'ELVORA10';
        setCoupon(code);
      }
    }
    requestAnimationFrame(animate);
  }

  return (
    <div className="spin-modal-overlay" onClick={onClose}>
      <div className="spin-modal" onClick={e => e.stopPropagation()}>
        <button className="spin-modal__close" onClick={onClose}>✕</button>

        <div className="spin-modal__header">
          <div className="spin-modal__sparks">✨ ✨ ✨</div>
          <h2 className="spin-modal__title">Spin & Win!</h2>
          <p className="spin-modal__sub">Spin the wheel to unlock your exclusive discount</p>
        </div>

        <div className="spin-modal__wheel-wrap">
          {/* Pointer arrow */}
          <div className="spin-wheel-pointer">▼</div>
          <canvas
            ref={canvasRef}
            width={280} height={280}
            className="spin-canvas"
            onClick={!spinning && !result ? spin : undefined}
            style={{ cursor: spinning || result ? 'default' : 'pointer' }}
          />
          {!result && !spinning && (
            <p className="spin-hint">Click the wheel to spin!</p>
          )}
        </div>

        {result === 'win' && (
          <div className="spin-result spin-result--win">
            <div className="spin-result__emoji">🎉</div>
            <h3>Congratulations! You Won!</h3>
            <p>You've unlocked <strong>10% OFF</strong> your entire order</p>
            <div className="spin-coupon">
              <span className="spin-coupon__code">{coupon}</span>
              <button
                className="spin-coupon__copy"
                onClick={() => { navigator.clipboard?.writeText(coupon); }}
              >
                Copy Code
              </button>
            </div>
            <p className="spin-coupon__note">Use this code at checkout · Valid for 24 hours</p>
            <Link to="/shop" className="btn-green" style={{ marginTop: 12, justifyContent: 'center' }} onClick={onClose}>
              Shop Now →
            </Link>
          </div>
        )}

        {!result && (
          <button
            className={`spin-btn ${spinning ? 'spin-btn--spinning' : ''}`}
            onClick={spin}
            disabled={spinning}
          >
            {spinning ? '⏳ Spinning...' : '🎰 SPIN THE WHEEL!'}
          </button>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   FLOATING SPIN TRIGGER BUTTON
════════════════════════════════════════ */
function SpinTrigger({ onClick }) {
  return (
    <button className="spin-trigger" onClick={onClick}>
      <div className="spin-trigger__inner">
        <div className="spin-trigger__wheel">🎰</div>
        <div className="spin-trigger__text">
          <strong>Spin</strong>
          <span>& Win</span>
        </div>
      </div>
      <div className="spin-trigger__badge">10%</div>
    </button>
  );
}


/* ════════════════════════════════════════════════
   MAIN HOME COMPONENT
════════════════════════════════════════════════ */
export default function Home() {
  const [activeTab, setActiveTab]       = useState('oils');
  const [heroLoaded, setHeroLoaded]     = useState(false);
  const [reviewIdx, setReviewIdx]       = useState(0);
  const [slideCurrent, setSlideCurrent] = useState(0);
  const [prodIdx, setProdIdx]           = useState(0);
  const [prodDir, setProdDir]           = useState('next');
  const [showSpin, setShowSpin]         = useState(false);
  useReveal();

  useEffect(() => { setTimeout(() => setHeroLoaded(true), 100); }, []);

  // BG slider
  useEffect(() => {
    const t = setInterval(() => setSlideCurrent(i => (i + 1) % BG_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  // Product slider in hero
  useEffect(() => {
    const t = setInterval(() => {
      setProdDir('next');
      setProdIdx(i => (i + 1) % HERO_PRODUCTS.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  // Reviews
  useEffect(() => {
    const t = setInterval(() => setReviewIdx(i => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  // Show spin wheel after 5s on first visit
  useEffect(() => {
    const seen = sessionStorage.getItem('elvora_spin_seen');
    if (!seen) {
      const t = setTimeout(() => { setShowSpin(true); sessionStorage.setItem('elvora_spin_seen', '1'); }, 5000);
      return () => clearTimeout(t);
    }
  }, []);

  const goNextProd = () => { setProdDir('next');  setProdIdx(i => (i + 1) % HERO_PRODUCTS.length); };
  const goPrevProd = () => { setProdDir('prev');  setProdIdx(i => (i - 1 + HERO_PRODUCTS.length) % HERO_PRODUCTS.length); };

  const tabProducts = activeTab === 'oils'  ? newArrivals  :
                      activeTab === 'seeds' ? organicSeeds : bestSellers;

  return (
    <div className="home">

      {/* ═══════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
      <section className="hero">
        <HeroBgSlider current={slideCurrent} />
        <div className="hero__overlay" />
        <div className="hero__particles">
          {[...Array(12)].map((_, i) => <div key={i} className="hero__particle" style={{ '--i': i }} />)}
        </div>

        <div className="container">
          <div className="hero__inner">

            {/* LEFT — Text */}
            <div className={`hero__content ${heroLoaded ? 'hero__content--in' : ''}`}>
              <div className="hero__pill hero__pill--glass">
                <span className="hero__pill-dot" />
                🌿 {BG_SLIDES[slideCurrent].label}
              </div>
              <h1 className="hero__title">
                Feel <span className="hero__title-white">Beautiful</span>
                <br /><span className="hero__title-gradient">Naturally</span>
                <br /><span className="hero__title-white">Every Day</span>
              </h1>
              <p className="hero__desc hero__desc--glass">
                Crafted with nature's finest herbs, essential oils &amp; botanicals to nourish your body and soul. 100% pure, organic &amp; cruelty free.
              </p>
              <div className="hero__btns">
                <Link to="/shop" className="btn-green hero__btn-main">
                  Shop Herbal Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
                <Link to="/about" className="btn-white">Explore Products</Link>
              </div>
              <div className="hero__stats">
                {[
                  { val: '8,000+', label: 'Reviews',  icon: '⭐' },
                  { val: '27+',    label: 'Products',  icon: '🌿' },
                  { val: '4.9★',   label: 'Rating',    icon: '💕' },
                ].map((s, i) => (
                  <div key={s.label} className="hero__stat hero__stat--glass" style={{ animationDelay:`${0.6+i*0.15}s` }}>
                    <span className="hero__stat-icon">{s.icon}</span>
                    <strong>{s.val}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Product Slider */}
            <div className={`hero__visual ${heroLoaded ? 'hero__visual--in' : ''}`}>
              {/* Product card slider */}
              <div className="hero__prod-slider">
                <HeroProductCard
                  key={prodIdx}
                  product={HERO_PRODUCTS[prodIdx]}
                  direction={prodDir}
                />
                {/* Prev / Next */}
                <button className="hps__arrow hps__arrow--prev" onClick={goPrevProd}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button className="hps__arrow hps__arrow--next" onClick={goNextProd}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
                {/* Dots */}
                <div className="hps__dots">
                  {HERO_PRODUCTS.map((_, i) => (
                    <button key={i} className={`hps__dot ${i === prodIdx ? 'active' : ''}`} onClick={() => { setProdDir(i>prodIdx?'next':'prev'); setProdIdx(i); }} />
                  ))}
                </div>
              </div>

              {/* Floating trust tags */}
              <div className="hero__tag hero__tag--1"><span>🌿</span><span>100% Organic</span></div>
              <div className="hero__tag hero__tag--2"><span>🐰</span><span>Cruelty Free</span></div>
              <div className="hero__tag hero__tag--3"><span>⚗️</span><span>Dermatologist Tested</span></div>
              <div className="hero__tag hero__tag--4"><span>🇵🇰</span><span>Made in Pakistan</span></div>

              {/* Orbit */}
              <div className="hero__orbit">
                {['💧','🌿','🫙','🌸','🧼','🌱'].map((e, i) => (
                  <div key={i} className="hero__orbit-item" style={{ '--deg':`${i*60}deg` }}><span>{e}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BG Slider dots */}
        <div className="hero__slider-dots">
          {BG_SLIDES.map((_, i) => (
            <button key={i} className={`hero__slider-dot ${i===slideCurrent?'active':''}`} onClick={() => setSlideCurrent(i)} />
          ))}
        </div>

        {/* BG slide counter */}
        <div className="hero__slide-counter">
          <span className="hero__slide-counter-cur">{String(slideCurrent+1).padStart(2,'0')}</span>
          <span className="hero__slide-counter-sep"> / </span>
          <span className="hero__slide-counter-total">{String(BG_SLIDES.length).padStart(2,'0')}</span>
        </div>

        {/* BG Slide arrows */}
        <button className="hero__arrow hero__arrow--prev" onClick={() => setSlideCurrent(i=>(i-1+BG_SLIDES.length)%BG_SLIDES.length)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button className="hero__arrow hero__arrow--next" onClick={() => setSlideCurrent(i=>(i+1)%BG_SLIDES.length)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <div className="hero__progress"><div className="hero__progress-bar" key={slideCurrent} /></div>
        <div className="hero__scroll"><div className="hero__scroll-mouse"><div className="hero__scroll-dot"/></div><span>Scroll</span></div>
      </section>

      {/* ═══════ TRUST BAR ═══════ */}
      <div className="trust-bar reveal">
        <div className="container">
          <div className="trust-bar__grid">
            {[
              { icon:'🌿', label:'100% Pure'         },
              { icon:'🐰', label:'Cruelty Free'       },
              { icon:'🍃', label:'Natural Ingredients' },
              { icon:'🧬', label:'Non GMO'             },
              { icon:'✅', label:'Organic Certified'   },
            ].map(t => (
              <div key={t.label} className="trust-bar__item">
                <span className="trust-bar__icon">{t.icon}</span>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════ FEATURES BAR ═══════ */}
      <div className="features-bar reveal">
        <div className="container">
          <div className="features-bar__grid">
            {[
              { icon:'🚚', title:'Free Delivery',         sub:'Orders above Rs.2,500'  },
              { icon:'🌸', title:'100% Organic',          sub:'Pure herbal certified'  },
              { icon:'🏆', title:'Win Rs.1,000 Voucher',  sub:'Orders above Rs.2,500'  },
              { icon:'🔒', title:'Secure Payment',        sub:'JazzCash, EasyPaisa'    },
            ].map(f => (
              <div key={f.title} className="features-bar__item">
                <div className="features-bar__icon-wrap">{f.icon}</div>
                <div><strong>{f.title}</strong><span>{f.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          BANNER ROW
          🖼️ IMAGE COMMENTS NEECHE HAIN
      ════════════════════════════════════════ */}
      <section className="banner-row">
        <div className="container">
          <div className="banner-row__grid">

            {/*
            ╔══════════════════════════════════════════════╗
            ║  BANNER IMAGE 1 — LEFT TALL CARD             ║
            ║  Is card ka background image lagana ho toh:  ║
            ║  style mein ye add karo:                      ║
            ║  backgroundImage: "url('TUMHARI_IMAGE_URL')" ║
            ║  backgroundSize: 'cover'                     ║
            ║  backgroundPosition: 'center'                ║
            ╚══════════════════════════════════════════════╝
            */}
            <div className="banner-card banner-card--tall reveal"
              style={{ background:'linear-gradient(145deg,#fce4ec 0%,#f48fb1 100%)' }}>
              <div className="banner-card__content">
                <span className="section-label">Get 25% Off</span>
                <h2>Organic<br />Soaps</h2>
                <p>Handcrafted with natural botanicals for glowing skin</p>
                <Link to="/collections/organic-soaps" className="btn-green" style={{ fontSize:'12px', padding:'9px 20px' }}>Shop Now</Link>
              </div>
              <div className="banner-card__img">🧼</div>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              {/*
              ╔══════════════════════════════════════════════╗
              ║  BANNER IMAGE 2 — TOP RIGHT CARD             ║
              ║  Background image lagani ho toh:             ║
              ║  style mein add karo:                        ║
              ║  backgroundImage: "url('TUMHARI_IMAGE_URL')" ║
              ╚══════════════════════════════════════════════╝
              */}
              <div className="banner-card reveal"
                style={{ background:'linear-gradient(135deg,#fff0f7 0%,#fce4ec 100%)' }}>
                <div className="banner-card__content">
                  <span className="section-label">Soap Gift Sets — 50% Off</span>
                  <h3>Soap Gift Sets</h3>
                  <p>Perfect gift for loved ones</p>
                  <Link to="/collections/organic-soaps" className="btn-outline-green" style={{ fontSize:'12px', padding:'7px 16px' }}>Shop Now</Link>
                </div>
                <div className="banner-card__img" style={{ fontSize:'4rem' }}>🎁</div>
              </div>

              {/*
              ╔══════════════════════════════════════════════╗
              ║  BANNER IMAGE 3 — BOTTOM RIGHT CARD          ║
              ║  Background image lagani ho toh:             ║
              ║  style mein add karo:                        ║
              ║  backgroundImage: "url('TUMHARI_IMAGE_URL')" ║
              ╚══════════════════════════════════════════════╝
              */}
              <div className="banner-card reveal"
                style={{ background:'linear-gradient(135deg,#fff8fb 0%,#fce4ec 100%)' }}>
                <div className="banner-card__content">
                  <span className="section-label">Trending Sales</span>
                  <h3>Fruit Soaps</h3>
                  <p>Fresh fruity goodness for skin</p>
                  <Link to="/collections/fruit-soaps" className="btn-outline-green" style={{ fontSize:'12px', padding:'7px 16px' }}>Shop Now</Link>
                </div>
                <div className="banner-card__img" style={{ fontSize:'4rem' }}>🍓</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ PRODUCT TABS ═══════ */}
      <section className="products-section">
        <div className="container">
          <div className="products-section__head reveal">
            <div style={{ textAlign:'center', width:'100%' }}>
              <p className="section-label">Our Products</p>
              <h2 className="section-title" style={{ marginBottom:20 }}>Shop Our <span>Organic Products</span></h2>
            </div>
          </div>
          <div className="products-section__tabs reveal">
            <div className="tabs">
              {[
                { key:'oils',  label:'🌿 Organic Oils'  },
                { key:'seeds', label:'🌱 Organic Seeds' },
                { key:'best',  label:'🏆 Best Sellers'  },
              ].map(t => (
                <button key={t.key} className={`tab ${activeTab===t.key?'tab--active':''}`} onClick={() => setActiveTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
            <Link to="/shop" className="view-all-link">View All →</Link>
          </div>
          <div className="products-grid">
            {tabProducts.slice(0,8).map((p,i) => <ProductCard key={p.id} product={p} delay={i*0.05} />)}
          </div>
        </div>
      </section>

      {/* ═══════ BUNDLES ═══════ */}
      <section className="bundles-section">
        <div className="container">
          <div className="section-head reveal">
            <p className="section-label">Mix & Match</p>
            <h2 className="section-title">Build Your Bundle — Get <span>FLAT 15% OFF</span></h2>
          </div>
          <div className="bundles-grid">
            {bundles.map((b,i) => (
              <Link key={b.id} to="/shop" className="bundle-card reveal" style={{ background:b.bg, transitionDelay:`${i*0.12}s` }}>
                <div className="bundle-card__emoji">{b.emoji}</div>
                <div className="bundle-card__text"><h3 style={{ color:b.color }}>{b.title}</h3><p>{b.subtitle}</p></div>
                <span className="bundle-card__arrow" style={{ color:b.color }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SOAP CATEGORIES ═══════ */}
      <section className="soap-section">
        <div className="container">
          <div className="section-head reveal" style={{ textAlign:'center', marginBottom:32 }}>
            <p className="section-label">Our Collections</p>
            <h2 className="section-title">Browse Our <span>Organic Soap Collections</span></h2>
          </div>
          <div className="soap-grid">
            {soapCategories.map((s,i) => (
              <Link key={s.slug} to={`/collections/${s.slug}`} className="soap-card reveal" style={{ transitionDelay:`${i*0.08}s`, textDecoration:'none' }}>
                <div className="soap-card__img">
                  <img src={s.img} alt={s.label} onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
                  <div className="soap-card__emoji-fallback">{s.emoji}</div>
                  <div className="soap-card__overlay"><span>Shop Now →</span></div>
                </div>
                <p className="soap-card__label">{s.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          VOUCHER BANNER
          🖼️ Background image lagana ho toh:
          wide-banner__inner ke style mein add karo:
          backgroundImage: "url('TUMHARI_IMAGE_URL')"
          backgroundSize: 'cover'
          backgroundPosition: 'center'
          (existing gradient upar se overlay dega)
      ════════════════════════════════════════ */}
      <section className="wide-banner reveal">
        <div className="container">
          <div className="wide-banner__inner">
            {/*
            ╔══════════════════════════════════════════════════════╗
            ║  VOUCHER BANNER BACKGROUND IMAGE                     ║
            ║  Oper wale div (.wide-banner__inner) mein ye daalo:  ║
            ║  style={{ backgroundImage: "url('YOUR_IMAGE')",      ║
            ║           backgroundSize: 'cover' }}                 ║
            ║  Gradient overlay automatically text cover karega    ║
            ╚══════════════════════════════════════════════════════╝
            */}
            <div className="wide-banner__bg-circles"><div/><div/><div/></div>
            <div className="wide-banner__text">
              <span className="wide-banner__label">🎉 Win a Voucher!</span>
              <h2>You Could Win a<br /><strong>Rs. 1,000 Voucher</strong></h2>
              <p style={{ color:'rgba(255,255,255,0.8)', fontSize:14, marginBottom:24 }}>When your order is above Rs. 2,500</p>
              <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <Link to="/shop" className="btn-white">Shop Now →</Link>
                <button className="btn-white" style={{ border:'2px solid rgba(255,255,255,0.5)' }} onClick={() => setShowSpin(true)}>
                  🎰 Spin & Win
                </button>
              </div>
            </div>
            <div className="wide-banner__emojis">
              {['🌸','💄','🌹','🧼','🌺','✨'].map((e,i) => (
                <span key={i} style={{ '--fi':i }}>{e}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SKIN STEPS ═══════ */}
      <section className="skin-steps">
        <div className="container">
          <div className="section-head reveal" style={{ textAlign:'center', marginBottom:36 }}>
            <p className="section-label">New In Salt Soap — Up to 40% off first order</p>
            <h2 className="section-title">Your Perfect <span>Natural Routine</span></h2>
          </div>
          <div className="skin-steps__grid">
            {skinSteps.map((s,i) => (
              <Link key={s.step} to={`/collections/${s.slug}`} className="skin-step reveal" style={{ transitionDelay:`${i*0.1}s`, textDecoration:'none' }}>
                <div className="skin-step__img" style={{ background:s.bg }}>
                  <span style={{ fontSize:'3.8rem' }}>{s.emoji}</span>
                  <span className="skin-step__num">{s.step}</span>
                </div>
                <p className="skin-step__label">{s.label}</p>
                <h4 className="skin-step__name">{s.name}</h4>
                <span className="skin-step__link">Shop Now →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="reviews-section">
        <div className="container">
          <div className="section-head reveal" style={{ textAlign:'center', marginBottom:12 }}>
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">What Our Customers <span>Are Saying</span></h2>
            <div className="reviews-overall">
              <div className="reviews-score">
                <strong>4.9</strong>
                <div className="stars" style={{ fontSize:'18px' }}>
                  {Array.from({length:5}).map((_,i) => <span key={i} className="star on">★</span>)}
                </div>
                <span>(8,000 Reviews)</span>
              </div>
            </div>
          </div>
          <div className="reviews-grid">
            {testimonials.map((t,i) => (
              <div key={t.id} className={`review-card reveal ${reviewIdx===i?'review-card--active':''}`} style={{ transitionDelay:`${i*0.08}s` }}>
                <div className="review-card__head">
                  <div className="stars">{Array.from({length:5}).map((_,j) => <span key={j} className={`star ${j<t.rating?'on':''}`}>★</span>)}</div>
                  <span className="badge badge-green" style={{ fontSize:'10px' }}>✓ Verified</span>
                </div>
                <p className="review-card__text">"{t.text}"</p>
                <div className="review-card__footer">
                  <img src={t.img} alt={t.name} className="review-card__avatar-img"
                    onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
                  <div className="review-card__avatar" style={{ display:'none' }}>{t.name[0]}</div>
                  <div><strong>{t.name}</strong><span>{t.role} · {t.product}</span></div>
                </div>
              </div>
            ))}
          </div>
          <div className="reviews-dots">
            {testimonials.map((_,i) => (
              <button key={i} className={`reviews-dot ${reviewIdx===i?'active':''}`} onClick={() => setReviewIdx(i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SEEDS COLLECTION ═══════ */}
      <section className="products-section" style={{ background:'var(--off-white)', padding:'60px 0' }}>
        <div className="container">
          <div className="section-head reveal" style={{ textAlign:'center', marginBottom:32 }}>
            <p className="section-label">Our Products</p>
            <h2 className="section-title">New Collection of <span>Organic Seeds</span></h2>
          </div>
          <div className="products-grid">
            {organicSeeds.map((p,i) => <ProductCard key={p.id} product={p} delay={i*0.06} />)}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section className="about-strip">
        <div className="container">
          <div className="about-strip__inner">
            <div className="about-strip__text reveal">
              <p className="section-label">About Elvora Herbals</p>
              <h2 className="section-title">Pure Herbal <span>Wellness</span> for Everyone</h2>
              <p>Elvora Herbals brings you Pakistan's finest organic oils, seeds, and herbal soaps. Every product is crafted with nature's purest ingredients — no harmful chemicals, no compromises.</p>
              <div className="about-strip__stats">
                {[['27+','Products'],['8K+','Reviews'],['4.9★','Rating'],['100%','Organic']].map(([v,l]) => (
                  <div key={l} className="about-strip__stat"><strong>{v}</strong><span>{l}</span></div>
                ))}
              </div>
              <Link to="/about" className="btn-green" style={{ marginTop:8 }}>Read Our Story →</Link>
            </div>
            <div className="about-strip__visual reveal">
              <div className="about-strip__img-main">
                <img src="https://elvoraherbals.com/wp-content/uploads/2025/09/Anti-Dandruff-Oil-300x300.jpeg"
                  alt="Elvora Products" style={{ width:70, height:70, borderRadius:12, objectFit:'cover' }} />
                <div><strong>Loved by 8,000+ Customers</strong><p>Real results with 100% natural herbal products</p></div>
              </div>
              <div className="about-strip__badges">
                {['🌱 Organic Certified','🐰 Cruelty Free','🇵🇰 Made in Pakistan','⚗️ No Harmful Chemicals'].map(b => (
                  <span key={b} className="about-strip__badge">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ INSTAGRAM ═══════ */}
      <section className="insta-section">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:28 }}>
            <p className="section-label">Follow Us</p>
            <h2 className="section-title">@elvoraherbals</h2>
            <a href="https://instagram.com" className="btn-outline-green" style={{ marginTop:12, fontSize:'12px', padding:'8px 22px' }} target="_blank" rel="noreferrer">Visit Profile →</a>
          </div>
          <div className="insta-grid reveal">
            {[
              'https://elvoraherbals.com/wp-content/uploads/2025/09/Anti-Dandruff-Oil-300x300.jpeg',
              'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.42-PM-300x300.jpeg',
              'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-26-at-20.44.02_6da71645-300x300.jpg',
              'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.54-PM-2-300x300.jpeg',
              'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-26-at-20.44.02_cd63a00f-300x300.jpg',
              'https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.55-PM-300x300.jpeg',
            ].map((src,i) => (
              <div key={i} className="insta-tile" style={{ background:'#fce4ec' }}>
                <img src={src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                <div className="insta-tile__overlay">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FLOATING SPIN TRIGGER ═══════ */}
      <SpinTrigger onClick={() => setShowSpin(true)} />

      {/* ═══════ SPIN MODAL ═══════ */}
      {showSpin && <SpinWheel onClose={() => setShowSpin(false)} />}

    </div>
  );
}
