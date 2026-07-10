import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import './ProductDetail.css'

function ProductDetail({ addToCart, handleStart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === parseInt(id))
  const [imgFailed, setImgFailed] = useState(false)

  if (!product) {
    return (
      <div className="container">
        <div className="not-found">
          <h2>Product not found</h2>
          <button onClick={() => { handleStart && handleStart(); navigate('/'); }} className="back-btn">
            Back to home
          </button>
        </div>
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0
  const savings = product.originalPrice - product.price

  const handleAddToCart = () => {
    if (!product.inStock) return
    if (handleStart) {
      handleStart()
    }
    addToCart(product)
  }

  const handleBuyNow = () => {
    if (!product.inStock) return
    if (handleStart) {
      handleStart()
    }
    addToCart(product)
    navigate('/cart')
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="product-detail">
      <div className="detail-container container">
        {/* Image */}
        <div className="images-section">
          {imgFailed ? (
            <div className="detail-image-fallback">{product.name}</div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              className="detail-image"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>

        {/* Details */}
        <div className="details-section">
          <div className="brand-name">{product.brand} · {product.category}</div>
          <h1 className="product-title">{product.name}</h1>

          <div className="rating-section">
            <div className="rating-badge">{product.rating} ★</div>
            <span className="rating-count">{product.reviews.toLocaleString()} ratings</span>
          </div>

          <div className="price-section">
            <span className="current-price">${product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="original-price">${product.originalPrice.toLocaleString()}</span>
                <span className="discount">({discount}% off)</span>
              </>
            )}
          </div>
          {savings > 0 && (
            <div className="savings-badge">You save ${savings.toLocaleString()}</div>
          )}

          <div className={`stock-line ${product.inStock ? 'in' : 'out'}`}>
            {product.inStock ? '● In stock — ships today' : '● Out of stock'}
          </div>

          {/* Actions */}
          <div className="action-buttons">
            <button
              className="add-bag-btn"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              Add to cart
            </button>
            <button
              className="buy-now-btn"
              onClick={handleBuyNow}
              disabled={!product.inStock}
            >
              Buy now
            </button>
          </div>

          {/* Highlights */}
          <div className="highlights-section">
            <h3 className="section-title">Highlights</h3>
            <div className="spec-pill">{product.spec}</div>
            <p className="product-desc">{product.description}</p>
          </div>

          {/* Delivery */}
          <div className="delivery-section">
            <div className="delivery-item">Free 2-day shipping on orders over $50</div>
            <div className="delivery-item">Easy 30-day returns, no questions asked</div>
            <div className="delivery-item">1-year warranty included</div>
          </div>
        </div>
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <div className="similar-section container">
          <h2 className="section-title">More in {product.category}</h2>
          <div className="similar-grid">
            {relatedProducts.map((p) => {
              const rDiscount = p.originalPrice
                ? Math.round((1 - p.price / p.originalPrice) * 100)
                : 0
              return (
                <div
                  key={p.id}
                  className="similar-card"
                  onClick={() => { handleStart && handleStart(); navigate(`/product/${p.id}`); window.scrollTo(0, 0) }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                  />
                  <div className="similar-info">
                    <h4>{p.name}</h4>
                    <div className="similar-price">
                      <span className="price">${p.price.toLocaleString()}</span>
                      {rDiscount > 0 && <span className="discount-badge">{rDiscount}% off</span>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
