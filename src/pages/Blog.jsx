import { blogPosts } from '../data/data';

export default function Blog() {
  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #fff0f7 100%)', padding: '40px 0 32px', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">Our News</p>
          <h1 className="section-title">Read Our Articles & News</h1>
          <p style={{ color: 'var(--text-light)', fontSize: 13, marginTop: 4 }}>Herbal tips, wellness guides & product updates</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 20px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {blogPosts.map((post, i) => (
            <article key={post.id} style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
              overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s',
              animation: `fadeUp 0.5s ease ${i * 0.07}s forwards`, opacity: 0,
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
            >
              <div style={{ background: post.bg, aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', position: 'relative' }}>
                {post.emoji}
                <span style={{ position: 'absolute', top: 10, left: 10, background: 'linear-gradient(135deg, var(--pink), var(--pink-dark))', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>
                  {post.category}
                </span>
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <p style={{ fontSize: 11, color: 'var(--text-light)', marginBottom: 6 }}>{post.date} · {post.readTime} read</p>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', lineHeight: 1.45, marginBottom: 14 }}>{post.title}</h3>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--pink)' }}>Read Article →</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
