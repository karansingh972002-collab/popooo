import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import './Home.css'

const PRICE_RANGES = [
  { label: 'Any price', value: 'all', test: () => true },
  { label: 'Under $100', value: 'under-100', test: (p) => p.price < 100 },
  { label: '$100 – $500', value: '100-500', test: (p) => p.price >= 100 && p.price < 500 },
  { label: '$500 – $1000', value: '500-1000', test: (p) => p.price >= 500 && p.price < 1000 },
  { label: '$1000+', value: '1000-plus', test: (p) => p.price >= 1000 },
]

const TILE_CATEGORIES = ['Phones', 'Laptops', 'Audio', 'Gaming', 'Accessories']

function Home({ addToCart, handleStart }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const dealsParam = searchParams.get('deals')
  const searchParam = searchParams.get('search')

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    setSelectedCategory(categoryParam && categories.includes(categoryParam) ? categoryParam : 'All')
  }, [categoryParam])

  const dealsOnly = dealsParam === '1'

  const filteredProducts = useMemo(() => {
    const rangeTest = PRICE_RANGES.find((r) => r.value === priceRange)?.test ?? (() => true)
    const query = (searchParam || '').trim().toLowerCase()

    return products.filter((product) => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchPrice = rangeTest(product)
      const matchDeal = !dealsOnly || product.originalPrice > product.price
      const matchSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      return matchCategory && matchPrice && matchDeal && matchSearch
    })
  }, [selectedCategory, priceRange, dealsOnly, searchParam])

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts]
    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.price - b.price)
      case 'price-high':
        return list.sort((a, b) => b.price - a.price)
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating)
      default:
        return list
    }
  }, [filteredProducts, sortBy])

  const dealProducts = useMemo(
    () =>
      products
        .filter((p) => p.originalPrice > p.price)
        .sort((a, b) => (1 - a.price / a.originalPrice < 1 - b.price / b.originalPrice ? 1 : -1))
        .slice(0, 8),
    []
  )

  const selectCategory = (category) => {
    setSelectedCategory(category)
    const next = new URLSearchParams(searchParams)
    if (category === 'All') {
      next.delete('category')
    } else {
      next.set('category', category)
    }
    next.delete('deals')
    setSearchParams(next)
  }

  const resetFilters = () => {
    setSelectedCategory('All')
    setPriceRange('all')
    setSortBy('featured')
    setSearchParams({})
  }

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero container">
        <div className="hero-content">
          <span className="hero-eyebrow">New season, lower prices</span>
          <h1 className="hero-title">The tech you want,<br />priced to move.</h1>
          <p className="hero-subtitle">
            Phones, laptops, audio and more from the brands you trust. Free 2-day shipping over $50, backed by a 1-year warranty on everything.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => { handleStart && handleStart(); selectCategory('Phones'); }}>
              Shop phones
            </button>
            <button className="btn-ghost" onClick={() => { handleStart && handleStart(); document.querySelector('.shop-section')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Browse all
            </button>
          </div>
        </div>
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=760&h=680&fit=crop"
            alt=""
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        </div>
      </section>

      {/* Category tiles */}
      <section className="category-tiles container">
        {TILE_CATEGORIES.map((category) => (
          <button
            key={category}
            className={`category-tile ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => { handleStart && handleStart(); selectCategory(category); }}
          >
            {category}
          </button>
        ))}
      </section>

      {/* Deals row */}
      {dealProducts.length > 0 && (
        <section className="deals-section container">
          <div className="section-head">
            <h2 className="section-title">Deals of the week</h2>
            <span className="section-note">Limited-time savings</span>
          </div>
          <div className="deals-row">
            {dealProducts.map((product) => (
              <div className="deals-item" key={product.id}>
                <ProductCard product={product} addToCart={addToCart} handleStart={handleStart} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Product grid with chip filters */}
      <section className="shop-section container">
        <div className="filter-bar">
          <div className="filter-chips">
            {categories.map((category) => (
              <button
                key={category}
                className={`chip ${selectedCategory === category ? 'chip-active' : ''}`}
                onClick={() => { handleStart && handleStart(); selectCategory(category); }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <select
              className="filter-select"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              aria-label="Filter by price"
            >
              {PRICE_RANGES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>

            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div className="results-meta">
          {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
          {searchParam ? <> for “{searchParam}”</> : null}
        </div>

        {sortedProducts.length > 0 ? (
          <div className="products-grid">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} handleStart={handleStart} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <p>No products match your filters.</p>
            <button className="reset-btn" onClick={() => { handleStart && handleStart(); resetFilters(); }}>Clear filters</button>
          </div>
        )}
      </section>

      {/* Trust strip */}
      <section className="trust-strip">
        <div className="trust-inner container">
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-1" /><circle cx="7.5" cy="18.5" r="1.5" /><circle cx="17.5" cy="18.5" r="1.5" />
            </svg>
            <div>
              <strong>Fast, free shipping</strong>
              <span>2-day delivery on orders over $50</span>
            </div>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" />
            </svg>
            <div>
              <strong>1-year warranty</strong>
              <span>Every product, covered</span>
            </div>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" />
            </svg>
            <div>
              <strong>Easy 30-day returns</strong>
              <span>No questions asked</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner container">
          <div className="footer-brand">
            <span className="logo-hope">hope</span><span className="logo-box">box</span>
            <p>Good tech. Great prices.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Shop</h4>
              {TILE_CATEGORIES.map((c) => (
                <button key={c} onClick={() => { handleStart && handleStart(); selectCategory(c); }}>{c}</button>
              ))}
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <span>Contact us</span>
              <span>Shipping</span>
              <span>Returns</span>
              <span>Warranty</span>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <span>About</span>
              <span>Careers</span>
              <span>Privacy</span>
              <span>Terms</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom container">
          © 2026 HopeBox. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Home
