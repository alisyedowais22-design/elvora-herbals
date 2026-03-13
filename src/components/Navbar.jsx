import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { navMenu, LOGO } from '../data/data';
import './Navbar.css';

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchVal, setSearchVal] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setCartOpen, setSearchOpen, searchOpen } = useCart();
  const location = useLocation();
  const menuTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setActiveMenu(null); }, [location]);

  const onMouseEnter = (slug) => { clearTimeout(menuTimer.current); setActiveMenu(slug); };
  const onMouseLeave = () => { menuTimer.current = setTimeout(() => setActiveMenu(null), 150); };

  return (
    <>
      {/* Search overlay */}
      {searchOpen && (
        <div className="search-overlay">
          <div className="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input autoFocus type="text" placeholder="Search our store..." value={searchVal} onChange={e => setSearchVal(e.target.value)} />
            <button onClick={() => setSearchOpen(false)}>✕</button>
          </div>
          {searchVal && (
            <div className="search-suggestions">
              <p className="search-hint">Popular: Rosemary Oil, Black Seed Oil, Castor Oil, Chia Seeds, Herbal Soap</p>
            </div>
          )}
          <div className="search-backdrop" onClick={() => setSearchOpen(false)} />
        </div>
      )}

      <header className={`navbar ${scrolled ? 'navbar--shadow' : ''}`}>
        <div className="navbar__inner container">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <img src={LOGO} alt="Elvora Herbals" className="navbar__logo-img" />
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar__nav">
            <Link to="/shop" className="navbar__link navbar__link--sale">Shop</Link>
            {navMenu.map(item => (
              <div key={item.slug}
                className={`navbar__item ${activeMenu === item.slug ? 'navbar__item--open' : ''}`}
                onMouseEnter={() => onMouseEnter(item.slug)}
                onMouseLeave={onMouseLeave}
              >
                <Link to={item.children.length ? `/collections/${item.slug}` : `/${item.slug}`} className="navbar__link">
                  {item.label}
                  {item.children.length > 0 && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  )}
                </Link>
                {item.children.length > 0 && activeMenu === item.slug && (
                  <div className="mega-menu" onMouseEnter={() => clearTimeout(menuTimer.current)} onMouseLeave={onMouseLeave}>
                    <div className="mega-menu__inner">
                      {item.children.map(child => (
                        <Link key={child.slug} to={`/collections/${child.slug}`} className="mega-menu__item">
                          <span className="mega-menu__icon">{child.img}</span>
                          <span>{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="navbar__actions">
            <button className="navbar__action-btn" onClick={() => setSearchOpen(true)} title="Search">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
            <Link to="/account" className="navbar__action-btn" title="Account">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Link>
            <button className="navbar__cart-btn" onClick={() => setCartOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              Cart
              {cartCount > 0 && <span className="navbar__cart-count">{cartCount}</span>}
            </button>
            <button className="navbar__hamburger" onClick={() => setMobileOpen(true)}>
              <span/><span/><span/>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav__header">
          <img src={LOGO} alt="Elvora Herbals" style={{ height: 44, objectFit: 'contain' }} />
          <button className="mobile-nav__close" onClick={() => setMobileOpen(false)}>✕</button>
        </div>
        <div className="mobile-nav__body">
          <Link to="/shop" className="mobile-nav__link mobile-nav__link--sale" onClick={() => setMobileOpen(false)}>🛍️ Shop All</Link>
          {navMenu.map(item => (
            <div key={item.slug} className="mobile-nav__group">
              <button className="mobile-nav__link mobile-nav__toggle"
                onClick={() => setMobileExpanded(mobileExpanded === item.slug ? null : item.slug)}>
                {item.label}
                {item.children.length > 0 && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    style={{ transform: mobileExpanded === item.slug ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                )}
              </button>
              {mobileExpanded === item.slug && item.children.length > 0 && (
                <div className="mobile-nav__sub">
                  {item.children.map(child => (
                    <Link key={child.slug} to={`/collections/${child.slug}`} className="mobile-nav__sublink" onClick={() => setMobileOpen(false)}>
                      {child.img} {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {mobileOpen && <div className="mobile-nav__overlay" onClick={() => setMobileOpen(false)} />}
    </>
  );
}
