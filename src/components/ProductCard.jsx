import { Link } from 'react-router-dom'
import { useState } from 'react'
import './ProductCard.css'

const FALLBACK_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23fafaf9'/%3E%3C/svg%3E"

function ProductCard({ product, addToCart, handleStart }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    if (handleStart) {
      handleStart()
    }
    setIsWishlisted(!isWishlisted)
  }

  const handleProductClick = (e) => {
    if (handleStart) {
      handleStart()
    }
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card" onClick={handleProductClick}>
      <div className="product-image-container">
        {imgFailed ? (
          <div className="product-image-fallback">
            <span>{product.name}</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}

        {discount > 0 && <span className="discount-chip">Save {discount}%</span>}

        <button
          className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label="Add to wishlist"
        >
          <svg viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.5-1.5 3-3.3 3-5.5A5.5 5.5 0 0 0 12 5 5.5 5.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z" />
          </svg>
        </button>

        {!product.inStock && <span className="stock-overlay">Out of stock</span>}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          <span className="stars">★</span>
          <span className="rating-value">{product.rating}</span>
          <span className="rating-text">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="product-footer">
          <div className="product-pricing">
            <span className="product-price">${product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            Add
          </button>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
