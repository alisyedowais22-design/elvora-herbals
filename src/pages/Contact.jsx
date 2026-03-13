import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #fff0f7 100%)', padding: '40px 0 32px', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title">Contact Elvora Herbals</h1>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, maxWidth: 900, margin: '0 auto' }}>
          {/* Info */}
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>We're here to help</h3>
            <p style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 28, lineHeight: 1.7 }}>
              Have a question about our organic products? Need help with your order? We'd love to hear from you!
            </p>
            {[
              { icon: '📍', label: 'Address', val: 'Shop #12, Main University Road' },
              { icon: '📞', label: 'Phone', val: '+92 3000000000' },
              { icon: '✉️', label: 'Email', val: 'hello@elvoraherbals.com' },
              { icon: '⏰', label: 'Hours', val: 'Mon–Sat: 12:00 pm – 10:00 pm' },
            ].map(i => (
              <div key={i.label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 20 }}>
                <div style={{ width: 44, height: 44, background: 'var(--pink-light)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{i.icon}</div>
                <div>
                  <strong style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)', display: 'block', marginBottom: 2 }}>{i.label}</strong>
                  <span style={{ fontSize: 14, color: 'var(--text)' }}>{i.val}</span>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              {['👤 Facebook','📸 Instagram','🎵 TikTok','💼 LinkedIn'].map(s => (
                <a key={s} href="#" style={{
                  padding: '6px 12px', background: 'var(--pink-light)', borderRadius: 50,
                  fontSize: 11, fontWeight: 600, color: 'var(--pink-dark)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.target.style.background = 'var(--pink)'; e.target.style.color = '#fff'; }}
                  onMouseLeave={e => { e.target.style.background = 'var(--pink-light)'; e.target.style.color = 'var(--pink-dark)'; }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '50px 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: 12, animation: 'bounceIn 0.6s ease' }}>✅</div>
                <h3 style={{ color: 'var(--pink-dark)', marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-light)', fontSize: 13 }}>We'll reply within 24 hours. Thank you!</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: 'var(--pink-dark)' }}>Send a Message</h3>
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
                  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com' },
                  { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+92 300 0000000' },
                ].map(f => (
                  <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)' }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })} required
                      style={{ border: '1.5px solid var(--border)', borderRadius: 50, padding: '10px 16px', fontSize: 13, transition: 'border-color 0.2s' }}
                      onFocus={e => e.target.style.borderColor = 'var(--pink)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)' }}>Message</label>
                  <textarea rows={4} placeholder="How can we help you?" value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })} required
                    style={{ border: '1.5px solid var(--border)', borderRadius: 12, padding: '10px 16px', fontSize: 13, resize: 'none', transition: 'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor = 'var(--pink)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
                <button type="submit" className="btn-green" style={{ width: '100%', justifyContent: 'center', padding: 13 }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
