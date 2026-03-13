import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, delay = 0 }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [added, setAdded] = useState(false);
  const [quickView, setQuickView] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (product.soldOut) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const isWished = wishlist.includes(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <>
      <div className="pcard" style={{ animationDelay: `${delay}s`, animation: 'fadeUp 0.5s ease forwards', opacity: 0 }}>
        {/* Image */}
        <div className="pcard__img-wrap" style={{ background: product.bg || '#fce4ec' }}>
          {!imgErr && product.img ? (
            <img src={product.img} alt={product.name} className="pcard__img" onError={() => setImgErr(true)} />
          ) : (
            <div className="pcard__emoji">{product.emoji || '🌿'}</div>
          )}

          {/* Badges */}
          {discount > 0 && (
            <span className="pcard__discount-badge">-{discount}%</span>
          )}
          {product.badge && product.badge !== 'Sale' && (
            <span className={`badge ${product.soldOut ? 'badge-sold' : product.badge === 'Bestseller' || product.badge === 'Top Rated' ? 'badge-green' : 'badge-gold'} pcard__badge`}>
              {product.soldOut ? 'Sold Out' : product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button className={`pcard__wish ${isWished ? 'pcard__wish--active' : ''}`} onClick={() => toggleWishlist(product.id)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill={isWished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          {/* Quick View */}
          <button className="pcard__quickview" onClick={() => setQuickView(true)}>
            Quick view
          </button>
        </div>

        {/* Info */}
        <div className="pcard__body">
          <p className="pcard__cat">{product.category?.replace('-', ' ') || 'Organic'}</p>
          <h3 className="pcard__name">{product.name}</h3>

          {/* Stars */}
          <div className="pcard__rating">
            <div className="stars">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={`star ${i < (product.rating || 5) ? 'on' : ''}`}>★</span>
              ))}
            </div>
            {product.reviews > 0 && <span className="pcard__review-count">({product.reviews})</span>}
          </div>

          {/* Price */}
          <div className="pcard__price-row">
            {product.originalPrice && (
              <span className="pcard__original">₨ {product.originalPrice.toLocaleString()}</span>
            )}
            <span className="pcard__price">₨ {product.price.toLocaleString()}</span>
          </div>

          {/* CTA */}
          <button
            className={`pcard__cta ${product.soldOut ? 'pcard__cta--sold' : added ? 'pcard__cta--added' : ''}`}
            onClick={handleAdd} disabled={product.soldOut}
          >
            {product.soldOut ? 'Sold Out' : added ? '✓ Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div className="quick-modal-overlay" onClick={() => setQuickView(false)}>
          <div className="quick-modal" onClick={e => e.stopPropagation()}>
            <button className="quick-modal__close" onClick={() => setQuickView(false)}>✕</button>
            <div className="quick-modal__inner">
              <div className="quick-modal__img" style={{ background: product.bg || '#fce4ec' }}>
                {!imgErr && product.img
                  ? <img src={product.img} alt={product.name} style={{ width: '75%', height: '75%', objectFit: 'contain' }} onError={() => setImgErr(true)} />
                  : <span style={{ fontSize: '6rem' }}>{product.emoji || '🌿'}</span>
                }
              </div>
              <div className="quick-modal__info">
                <p style={{ fontSize: 11, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
                  {product.category?.replace('-', ' ')}
                </p>
                <h2>{product.name}</h2>
                <div className="stars" style={{ margin: '8px 0' }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={`star ${i < (product.rating || 5) ? 'on' : ''}`}>★</span>
                  ))}
                  <span style={{ fontSize: '12px', color: 'var(--text-light)', marginLeft: 6 }}>{product.reviews} reviews</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '8px 0 14px' }}>
                  {product.originalPrice && (
                    <span style={{ fontSize: 14, color: 'var(--text-light)', textDecoration: 'line-through' }}>₨ {product.originalPrice.toLocaleString()}</span>
                  )}
                  <span className="quick-modal__price">₨ {product.price.toLocaleString()}</span>
                  {discount > 0 && <span className="badge badge-green">-{discount}%</span>}
                </div>
                <p className="quick-modal__desc">{product.description}</p>
                <button
                  className={`btn-green quick-modal__add ${product.soldOut ? 'btn-disabled' : ''}`}
                  onClick={handleAdd} disabled={product.soldOut}
                  style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}
                >
                  {product.soldOut ? 'Sold Out' : added ? '✓ Added!' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
