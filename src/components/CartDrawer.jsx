import { useCart } from '../context/CartContext';
import './CartDrawer.css';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, cartTotal } = useCart();

  return (
    <>
      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-drawer__head">
          <h3>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Cart ({cart.length})
          </h3>
          <button onClick={() => setCartOpen(false)} className="cart-drawer__close">✕</button>
        </div>

        <div className="cart-drawer__items">
          {cart.length === 0 ? (
            <div className="cart-drawer__empty">
              <span style={{ fontSize: '3rem', opacity: 0.3 }}>🛒</span>
              <p>Your cart is empty</p>
              <button className="btn-green" style={{ marginTop: 16 }} onClick={() => setCartOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item__img" style={{ background: item.bg }}>
                  <span style={{ fontSize: '2.2rem' }}>{item.emoji}</span>
                </div>
                <div className="cart-item__info">
                  <p className="cart-item__name">{item.name}</p>
                  <p className="cart-item__price">Rs.{(item.price * item.qty).toLocaleString()}</p>
                  <div className="cart-item__qty">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <button className="cart-item__del" onClick={() => removeFromCart(item.id)}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer__foot">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <strong>Rs.{cartTotal.toLocaleString()}</strong>
            </div>
            <p className="cart-drawer__free-ship">
              {cartTotal >= 2000
                ? '✅ You qualify for free delivery!'
                : `🚚 Add Rs.${(2000 - cartTotal).toLocaleString()} more for free delivery`}
            </p>
            <button className="btn-green" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
              Proceed to Checkout
            </button>
            <button className="cart-drawer__continue" onClick={() => setCartOpen(false)}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
      {cartOpen && <div className="cart-overlay" onClick={() => setCartOpen(false)} />}
    </>
  );
}
