import { Link } from 'react-router-dom';
import { LOGO } from '../data/data';

export default function About() {
  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #fff0f7 100%)', padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <img src={LOGO} alt="Elvora Herbals" style={{ height: 80, margin: '0 auto 20px', objectFit: 'contain' }} />
          <p className="section-label">Our Story</p>
          <h1 className="section-title" style={{ fontSize: 36 }}>About Elvora Herbals</h1>
          <p style={{ color: 'var(--text-mid)', maxWidth: 560, margin: '10px auto 0', fontSize: 14, lineHeight: 1.75 }}>
            Pakistan's finest organic herbal oils, seeds & soaps — crafted with nature's purest ingredients.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px 80px' }}>
        {/* Story */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', marginBottom: 60 }}>
          <div>
            <p className="section-label">Our Mission</p>
            <h2 className="section-title">Pure Herbal <span>Wellness</span> for Everyone</h2>
            <p style={{ color: 'var(--text-mid)', marginTop: 14, lineHeight: 1.8, fontSize: 14 }}>
              Elvora Herbals was founded with one simple mission: to bring the healing power of nature to every household in Pakistan. We believe that the best skincare and wellness comes from the earth itself.
            </p>
            <p style={{ color: 'var(--text-mid)', marginTop: 10, lineHeight: 1.8, fontSize: 14 }}>
              Every product we make is 100% organic, cruelty-free, and free from harmful chemicals. From cold-pressed oils to organic seeds, we source only the finest natural ingredients.
            </p>
            <div style={{ display: 'flex', gap: 28, margin: '28px 0' }}>
              {[['27+','Products'],['8,000+','Reviews'],['4.9★','Rating'],['100%','Organic']].map(([v,l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <strong style={{ fontSize: 22, fontWeight: 800, color: 'var(--pink-dark)', display: 'block' }}>{v}</strong>
                  <span style={{ fontSize: 11, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</span>
                </div>
              ))}
            </div>
            <Link to="/shop" className="btn-green">Explore Products →</Link>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #fff0f7 100%)', borderRadius: 'var(--radius-lg)', padding: 40, textAlign: 'center' }}>
            <img src="https://elvoraherbals.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-23-at-2.03.42-PM-300x300.jpeg"
              alt="Elvora Products" style={{ width: 200, height: 200, borderRadius: 16, objectFit: 'contain', margin: '0 auto' }} />
            <h3 style={{ marginTop: 16, color: 'var(--pink-dark)' }}>Black Seed Oil — Ancient Remedy</h3>
          </div>
        </div>

        {/* Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginBottom: 60 }}>
          {[
            { emoji: '🌱', title: '100% Organic', desc: 'All ingredients are certified organic. No harmful chemicals, ever.' },
            { emoji: '🐰', title: 'Cruelty Free', desc: 'Never tested on animals. Pure natural, pure compassion.' },
            { emoji: '⚗️', title: 'No GMO', desc: 'Completely non-GMO ingredients sourced from trusted farms.' },
            { emoji: '🇵🇰', title: 'Made in Pakistan', desc: 'Proudly Pakistani brand supporting our local communities.' },
          ].map(v => (
            <div key={v.title} style={{
              background: '#fff', borderRadius: 'var(--radius-lg)', padding: 24,
              border: '1px solid var(--border)', textAlign: 'center', transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--pink-mid)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 12 }}>{v.emoji}</span>
              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, color: 'var(--pink-dark)' }}>{v.title}</h4>
              <p style={{ fontSize: 12, color: 'var(--text-light)', lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div style={{ background: 'linear-gradient(135deg, #c2185b, #e91e63)', borderRadius: 'var(--radius-lg)', padding: 40, textAlign: 'center', color: '#fff' }}>
          <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Visit Our Store</h3>
          <p style={{ opacity: 0.85, marginBottom: 6 }}>📍 Shop #12, Main University Road</p>
          <p style={{ opacity: 0.85, marginBottom: 6 }}>⏰ Monday – Saturday: 12:00 pm – 10:00 pm</p>
          <p style={{ opacity: 0.85, marginBottom: 20 }}>📞 +92 3000000000 &nbsp;|&nbsp; ✉️ hello@elvoraherbals.com</p>
          <Link to="/contact" className="btn-white">Contact Us →</Link>
        </div>
      </div>
    </div>
  );
}
