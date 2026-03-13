import { Link } from 'react-router-dom';
import { footerLinks, LOGO } from '../data/data';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Newsletter */}
      <div className="footer__newsletter-bar">
        <div className="container">
          <div className="footer__nl-inner">
            <div>
              <h4>Don't miss out on hot deals!</h4>
              <p>Sign up and get up to <strong>10% OFF</strong> on your first order — stay updated with new products!</p>
            </div>
            <form className="footer__nl-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" />
              <button type="submit" className="btn-white">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <Link to="/" className="footer__logo-wrap">
                <img src={LOGO} alt="Elvora Herbals" className="footer__logo-img" />
              </Link>
              <p>Shop #12, Main University Road</p>
              <p style={{ marginTop: 4 }}>Monday – Saturday: 12:00 pm – 10:00 pm</p>
              <div className="footer__contact-info">
                <a href="tel:+923000000000" className="footer__contact-link">📞 +92 3000000000</a>
                <a href="mailto:hello@elvoraherbals.com" className="footer__contact-link">✉️ hello@elvoraherbals.com</a>
              </div>
              <div className="footer__social">
                {[
                  { name: 'Facebook', icon: '👤', href: '#' },
                  { name: 'Instagram', icon: '📸', href: '#' },
                  { name: 'TikTok', icon: '🎵', href: '#' },
                  { name: 'LinkedIn', icon: '💼', href: '#' },
                ].map(s => (
                  <a key={s.name} href={s.href} className="footer__social-btn" title={s.name}>{s.icon}</a>
                ))}
              </div>
            </div>

            {/* About Us */}
            <div className="footer__col">
              <h5>About Us</h5>
              {footerLinks.aboutUs.map(l => (
                <Link key={l.label} to={l.href} className="footer__link">{l.label}</Link>
              ))}
            </div>

            {/* Service */}
            <div className="footer__col">
              <h5>Service</h5>
              {footerLinks.service.map(l => (
                <a key={l.label} href={l.href} className="footer__link">{l.label}</a>
              ))}
            </div>

            {/* Information */}
            <div className="footer__col">
              <h5>Information</h5>
              {footerLinks.information.map(l => (
                <a key={l.label} href={l.href} className="footer__link">{l.label}</a>
              ))}
              <div className="footer__certs" style={{ marginTop: 20 }}>
                <span className="footer__cert">🌿 100% Organic</span>
                <span className="footer__cert">🐰 Cruelty Free</span>
                <span className="footer__cert">🇵🇰 Made in Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer__bottom">
        <div className="container">
          <p>Copyright © 2025 Elvora Herbals — All Rights Reserved.</p>
          <div className="footer__payments">
            {['Visa','Mastercard','JazzCash','EasyPaisa','COD'].map(p => (
              <span key={p} className="footer__payment">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
