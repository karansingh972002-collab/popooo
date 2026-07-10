import { useNavigate } from 'react-router-dom'
import './Cart.css'

const SHIPPING_THRESHOLD = 50
const SHIPPING_FEE = 5.99

function Cart({ cart, updateQuantity, removeFromCart, cartTotal, onClose, isSidebar, handleStart }) {
  const navigate = useNavigate()

  const shipping = cartTotal > SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : SHIPPING_FEE
  const total = cartTotal + shipping

  const handleCheckout = () => {
    handleStart && handleStart()
    if (onClose) onClose()
    navigate('/checkout')
  }

  const goHome = () => {
    handleStart && handleStart()
    if (onClose) onClose()
    navigate('/')
  }

  if (cart.length === 0) {
    return (
      <div className={`cart-page ${isSidebar ? 'cart-sidebar-content' : ''}`}>
        {isSidebar && (
          <div className="cart-header">
            <h2>Your cart</h2>
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>
        )}
        <div className="empty-cart">
          <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>
          <h2>Your cart is empty</h2>
          <p>Great tech is a click away.</p>
          <button className="continue-shopping-btn" onClick={goHome}>
            Browse deals
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`cart-page ${isSidebar ? 'cart-sidebar-content' : ''}`}>
      {isSidebar ? (
        <div className="cart-header">
          <h2>Your cart ({cart.length})</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
      ) : (
        <div className="container">
          <h1 className="page-title">Your cart</h1>
        </div>
      )}

      <div className={isSidebar ? 'cart-content-sidebar' : 'container cart-layout'}>
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
                onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
              />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-category">{item.brand} · {item.category}</p>
                <p className="cart-item-price">${item.price.toLocaleString()}</p>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => { handleStart && handleStart(); updateQuantity(item.id, item.quantity - 1); }}>−</button>
                  <span className="quantity">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => { handleStart && handleStart(); updateQuantity(item.id, item.quantity + 1); }}>+</button>
                </div>

                <div className="cart-item-total">
                  ${(item.price * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => { handleStart && handleStart(); removeFromCart(item.id); }}
                  aria-label="Remove item"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            {shipping === 0 ? (
              <span className="free-shipping">FREE</span>
            ) : (
              <span>${shipping.toFixed(2)}</span>
            )}
          </div>

          {shipping > 0 && (
            <p className="shipping-hint">
              Add ${(SHIPPING_THRESHOLD - cartTotal).toFixed(2)} more for free shipping
            </p>
          )}

          <div className="summary-divider"></div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to checkout
          </button>

          <button className="continue-shopping-link" onClick={goHome}>
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
