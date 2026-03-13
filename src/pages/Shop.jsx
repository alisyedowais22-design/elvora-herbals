import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { allProducts } from '../data/data';

const ALL_CATS = [
  { key: 'all', label: 'All Products' },
  { key: 'organic-oils', label: '💧 Organic Oils' },
  { key: 'organic-seeds', label: '🌱 Organic Seeds' },
  { key: 'organic-soaps', label: '🧼 Organic Soaps' },
];

export default function Shop() {
  const { slug } = useParams();
  const [cat, setCat] = useState(slug || 'all');
  const [sort, setSort] = useState('default');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(2000);

  let filtered = allProducts.filter(p => {
    const matchCat = cat === 'all' || p.category === cat ||
      (cat === 'organic-oils' && p.category === 'organic-oils') ||
      (cat === 'organic-seeds' && p.category === 'organic-seeds');
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchSearch && matchPrice;
  });

  if (sort === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => (b.rating||0) - (a.rating||0));

  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #fff0f7 100%)', padding: '40px 0 32px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p className="section-label">Browse</p>
          <h1 className="section-title">All Organic Products</h1>
          <p style={{ color: 'var(--text-light)', fontSize: 13, marginTop: 4 }}>{allProducts.length}+ pure herbal products</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 20px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32 }}>
          {/* Sidebar */}
          <aside>
            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20, marginBottom: 16 }}>
              <h5 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: 12 }}>Categories</h5>
              {ALL_CATS.map(c => (
                <button key={c.key} onClick={() => setCat(c.key)} style={{
                  display: 'flex', justifyContent: 'space-between', width: '100%',
                  background: cat === c.key ? 'linear-gradient(135deg, var(--pink), var(--pink-dark))' : 'transparent',
                  color: cat === c.key ? '#fff' : 'var(--text-mid)',
                  border: 'none', padding: '9px 12px', borderRadius: 50,
                  fontSize: 13, fontWeight: 500, cursor: 'pointer', marginBottom: 4,
                  textAlign: 'left', transition: 'all 0.2s',
                }}>
                  {c.label}
                  <span style={{ fontSize: 11, background: cat === c.key ? 'rgba(255,255,255,0.25)' : 'var(--off-white)', padding: '1px 8px', borderRadius: 10, color: cat === c.key ? '#fff' : 'var(--text-light)' }}>
                    {c.key === 'all' ? allProducts.length : allProducts.filter(p => p.category === c.key).length}
                  </span>
                </button>
              ))}
            </div>

            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
              <h5 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: 12 }}>Filter by Price</h5>
              <input type="range" min="200" max="2000" step="50" value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--pink)', marginBottom: 8 }} />
              <p style={{ fontSize: 12, color: 'var(--text-mid)' }}>Max: <strong style={{ color: 'var(--pink-dark)' }}>₨ {maxPrice.toLocaleString()}</strong></p>
            </div>
          </aside>

          {/* Products */}
          <div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1.5px solid var(--border)', borderRadius: 50, padding: '8px 16px', flex: 1, maxWidth: 320 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ border: 'none', fontSize: 13, flex: 1 }} />
              </div>
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ border: '1.5px solid var(--border)', borderRadius: 50, padding: '8px 16px', fontSize: 13, fontFamily: 'var(--font)', background: '#fff' }}>
                <option value="default">Default Sorting</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <span style={{ fontSize: 13, color: 'var(--text-light)' }}>{filtered.length} products</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.04} />)}
            </div>

            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-light)' }}>
                <div style={{ fontSize: '3rem', opacity: 0.3, marginBottom: 12 }}>🔍</div>
                <p style={{ fontSize: 14 }}>No products found. Try different filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
