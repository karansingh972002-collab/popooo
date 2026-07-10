import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Header.css'

const NAV_CATEGORIES = ['Deals', 'Phones', 'Laptops', 'Audio', 'Gaming', 'Accessories']

const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
  </svg>
)
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" />
  </svg>
)
const IconHeart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 14c1.5-1.5 3-3.3 3-5.5A5.5 5.5 0 0 0 12 5 5.5 5.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z" />
  </svg>
)
const IconCart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L23 6H6" />
  </svg>
)

function Header({ cartCount, onCartClick, handleStart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const checkUser = () => {
      const user = localStorage.getItem('currentUser')
      setCurrentUser(user ? JSON.parse(user) : null)
    }
    checkUser()
    window.addEventListener('storage', checkUser)
    return () => window.removeEventListener('storage', checkUser)
  }, [location])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      handleStart && handleStart()
      navigate(`/?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleNavClick = (category) => {
    handleStart && handleStart()
    setIsMenuOpen(false)
    if (category === 'Deals') {
      navigate('/?deals=1')
    } else {
      navigate(`/?category=${encodeURIComponent(category)}`)
    }
  }

  const handleCartClick = () => {
    handleStart && handleStart()
    // Open the slide-in cart if available; otherwise fall back to the cart page.
    if (onCartClick) {
      onCartClick()
    } else {
      navigate('/cart')
    }
  }

  const handleLogout = () => {
    handleStart && handleStart()
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
    setShowProfileMenu(false)
    navigate('/')
  }

  return (
    <header className="header">
      <div className="utility-bar">
        <span>Free shipping over $50</span>
        <span className="utility-dot">·</span>
        <span>30-day returns</span>
        <span className="utility-dot">·</span>
        <span>1-year warranty on everything</span>
      </div>

      <div className="header-main">
        <div className="header-container">
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>

          <Link to="/" className="logo" onClick={() => { handleStart && handleStart(); setIsMenuOpen(false); }}>
            <span className="logo-hope">hope</span>
            <span className="logo-box">box</span>
          </Link>

          <form className="search-container" onSubmit={handleSearch}>
            <span className="search-icon"><IconSearch /></span>
            <input
              type="text"
              className="search-input"
              placeholder="Search phones, laptops, audio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="header-actions">
            <div
              className="action-item profile-wrapper"
              onMouseEnter={() => setShowProfileMenu(true)}
              onMouseLeave={() => setShowProfileMenu(false)}
            >
              <button className="action-btn">
                <span className="action-icon"><IconUser /></span>
                <span className="action-label">
                  {currentUser ? currentUser.name.split(' ')[0] : 'Account'}
                </span>
              </button>
              {showProfileMenu && (
                <div className="profile-dropdown">
                  {currentUser ? (
                    <>
                      <div className="dropdown-section user-info">
                        <div className="user-name">{currentUser.name}</div>
                        <div className="user-email">{currentUser.email}</div>
                      </div>
                      <div className="dropdown-divider"></div>
                      <div className="dropdown-section">
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/') }}>Orders</button>
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/') }}>Wishlist</button>
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/') }}>Support</button>
                      </div>
                      <div className="dropdown-divider"></div>
                      <div className="dropdown-section">
                        <button className="dropdown-item logout-btn" onClick={handleLogout}>Log out</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="dropdown-section">
                        <button className="dropdown-item primary-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/login') }}>
                          <strong>Log in</strong>
                        </button>
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/signup') }}>
                          New here? Sign up
                        </button>
                      </div>
                      <div className="dropdown-divider"></div>
                      <div className="dropdown-section">
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/') }}>Orders</button>
                        <button className="dropdown-item" onClick={() => { handleStart && handleStart(); setShowProfileMenu(false); navigate('/') }}>Support</button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              className="action-item action-btn"
              onClick={() => {
                handleStart && handleStart()
                if (currentUser) {
                  navigate('/')
                } else {
                  navigate('/login')
                }
              }}
            >
              <span className="action-icon"><IconHeart /></span>
              <span className="action-label">Wishlist</span>
            </button>

            <button className="action-item action-btn cart-btn" onClick={handleCartClick}>
              <span className="action-icon"><IconCart /></span>
              <span className="action-label">Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          {NAV_CATEGORIES.map((category) => (
            <button
              key={category}
              className={`nav-link ${category === 'Deals' ? 'nav-link-deals' : ''}`}
              onClick={() => handleNavClick(category)}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
