import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  Flame,
  Heart,
  LayoutGrid,
  LogOut,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { categories, popularSearches, products } from '../data.js'
import { categoryIcons } from '../icons.js'
import { faNum, matchesSearch } from '../utils.js'

export function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo-light' : ''}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" role="img" aria-label="نشان ترمه">
        <rect width="48" height="48" rx="14" fill="#0f5d4e" />
        <circle cx="33.5" cy="13.5" r="3.5" fill="#f2a93b" />
        <path
          d="M24 8.5c2.6 7 8 9.4 8 15.1 0 4.7-3.6 8.2-8 8.2s-8-3.5-8-8.2c0-5.7 5.4-8.1 8-15.1z"
          fill="#f2a93b"
        />
        <path
          d="M12.5 34.5c5.8-.7 9.7-3.4 11.5-7.8 1.8 4.4 5.7 7.1 11.5 7.8"
          fill="none"
          stroke="#fbf8f2"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M24 27v9"
          fill="none"
          stroke="#fbf8f2"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo-text">
        <strong>ترمه</strong>
        <small>فروشگاه آنلاین زندگی</small>
      </span>
    </span>
  )
}

const navLinks = [
  { id: 'deals', label: 'شگفت‌انگیزها', deal: true },
  { id: 'popular', label: 'پرفروش‌ترین‌ها' },
  { id: 'home', label: 'خانه و آشپزخانه', categoryId: 'home' },
  { id: 'fashion', label: 'مد و پوشاک', categoryId: 'fashion' },
  { id: 'beauty', label: 'زیبایی و عطر', categoryId: 'beauty' },
  { id: 'grocery', label: 'سوپرمارکت', categoryId: 'grocery' },
  { id: 'magazine', label: 'مجله ترمه' },
]

export default function Header({
  query,
  onQueryChange,
  onSearchSubmit,
  onOpenProduct,
  onPopularSearch,
  onLogoClick,
  onSelectCategory,
  onGoSection,
  onOpenCart,
  onOpenWishlist,
  onLoginClick,
  onLogout,
  onOpenMobileMenu,
  cartCount,
  favoritesCount,
  user,
}) {
  const [megaOpen, setMegaOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const searchWrapRef = useRef(null)
  const megaWrapRef = useRef(null)
  const inputRef = useRef(null)

  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    return products.filter((product) => matchesSearch(product, query)).slice(0, 5)
  }, [query])

  useEffect(() => {
    const handlePointer = (event) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target)) {
        setSearchFocused(false)
      }
      if (megaWrapRef.current && !megaWrapRef.current.contains(event.target)) {
        setMegaOpen(false)
      }
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false)
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const closeSearch = () => {
    setSearchFocused(false)
    inputRef.current?.blur()
  }

  const submitSearch = (event) => {
    event.preventDefault()
    closeSearch()
    onSearchSubmit()
  }

  const openSuggestion = (product) => {
    closeSearch()
    onOpenProduct(product)
  }

  const handlePopular = (term) => {
    onQueryChange(term)
    closeSearch()
    onPopularSearch(term)
  }

  const handleNav = (link) => {
    setMegaOpen(false)
    if (link.categoryId) onSelectCategory(link.categoryId)
    else onGoSection(link.id)
  }

  return (
    <>
      <div className="announcement">
        <div className="container announcement-inner">
          <Sparkles size={15} aria-hidden="true" />
          <span>ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان</span>
          <span className="announcement-sep" aria-hidden="true" />
          <span className="announcement-soft">۷ روز ضمانت بازگشت کالا</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-main">
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={onOpenMobileMenu}
            aria-label="باز کردن منو"
          >
            <Menu size={22} />
          </button>

          <button
            type="button"
            className="logo-btn"
            onClick={onLogoClick}
            aria-label="ترمه، بازگشت به صفحه اصلی"
          >
            <Logo />
          </button>

          <div className="header-search" ref={searchWrapRef}>
            <form className="search-box" onSubmit={submitSearch} role="search">
              <button type="submit" className="search-icon-btn" aria-label="جستجو در محصولات">
                <Search size={19} />
              </button>
              <input
                id="search-input"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder="جستجو در ترمه؛ مثلاً ایرپاد، عطر، کتانی..."
                aria-label="جستجو در محصولات ترمه"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => {
                    onQueryChange('')
                    inputRef.current?.focus()
                  }}
                  aria-label="پاک کردن جستجو"
                >
                  <X size={15} />
                </button>
              )}
              {!query && <span className="search-hint" aria-hidden="true">Enter</span>}
            </form>

            {searchFocused && (
              <div className="search-panel">
                {query.trim() ? (
                  suggestions.length > 0 ? (
                    <>
                      <div className="search-panel-head">
                        <span>پیشنهادهای جستجو</span>
                        <small>{faNum(suggestions.length)} کالا</small>
                      </div>
                      {suggestions.map((product) => {
                        const category = categories.find((item) => item.id === product.category)
                        return (
                          <button
                            key={product.id}
                            type="button"
                            className="suggestion"
                            onClick={() => openSuggestion(product)}
                          >
                            <span
                              className="suggestion-art"
                              style={{ background: category?.tint }}
                            >
                              <img src={product.image} alt="" />
                            </span>
                            <span className="suggestion-info">
                              <strong>{product.title}</strong>
                              <small>{product.brand}</small>
                            </span>
                            <span className="suggestion-price">
                              {faNum(product.price)}
                              <small>تومان</small>
                            </span>
                          </button>
                        )
                      })}
                      <button
                        type="button"
                        className="search-all"
                        onClick={submitSearch}
                      >
                        دیدن همه نتیجه‌ها برای «{query.trim()}»
                        <ChevronLeft size={16} />
                      </button>
                    </>
                  ) : (
                    <div className="search-empty">
                      <Search size={22} aria-hidden="true" />
                      <strong>نتیجه‌ای پیدا نکردیم</strong>
                      <span>کلمه دیگری را امتحان کن؛ مثلاً «عطر» یا «کتانی».</span>
                    </div>
                  )
                ) : (
                  <>
                    <div className="search-panel-head">
                      <span>جستجوهای پرطرفدار</span>
                    </div>
                    <div className="popular-searches">
                      {popularSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className="popular-chip"
                          onClick={() => handlePopular(term)}
                        >
                          <Search size={13} aria-hidden="true" />
                          {term}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="login-btn"
              onClick={onLoginClick}
              aria-label={user ? 'حساب کاربری' : 'ورود یا ثبت‌نام'}
            >
              <User size={18} aria-hidden="true" />
              <span>{user ? 'کاربر ترمه' : 'ورود | ثبت‌نام'}</span>
            </button>

            {user && (
              <button
                type="button"
                className="icon-btn logout-btn"
                onClick={onLogout}
                aria-label="خروج از حساب"
                title="خروج از حساب"
              >
                <LogOut size={18} />
              </button>
            )}

            <button
              type="button"
              className="icon-btn wishlist-btn"
              onClick={onOpenWishlist}
              aria-label={`علاقه‌مندی‌ها، ${faNum(favoritesCount)} کالا`}
              title="علاقه‌مندی‌ها"
            >
              <Heart size={20} />
              {favoritesCount > 0 && (
                <span className="icon-badge">{faNum(favoritesCount)}</span>
              )}
            </button>

            <button
              type="button"
              className="cart-btn"
              onClick={onOpenCart}
              aria-label={`سبد خرید، ${faNum(cartCount)} کالا`}
            >
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="cart-label">سبد خرید</span>
              {cartCount > 0 && <span className="cart-count">{faNum(cartCount)}</span>}
            </button>
          </div>
        </div>

        <nav className="header-nav" aria-label="منوی اصلی">
          <div className="container nav-row">
            <div className="mega-wrap" ref={megaWrapRef}>
              <button
                type="button"
                className="mega-btn"
                onClick={() => setMegaOpen((open) => !open)}
                aria-expanded={megaOpen}
                aria-haspopup="true"
              >
                <LayoutGrid size={16} aria-hidden="true" />
                دسته‌بندی کالاها
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  style={{ transform: megaOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}
                />
              </button>

              {megaOpen && (
                <div className="mega-panel">
                  <div className="mega-head">
                    <strong>دسته‌بندی کالاها</strong>
                    <span>۶ گروه، {faNum(products.length)} کالای منتخب</span>
                  </div>
                  <div className="mega-grid">
                    {categories.map((category) => {
                      const Icon = categoryIcons[category.id]
                      const count = products.filter((item) => item.category === category.id).length
                      return (
                        <button
                          key={category.id}
                          type="button"
                          className="mega-item"
                          onClick={() => {
                            setMegaOpen(false)
                            onSelectCategory(category.id)
                          }}
                        >
                          <span
                            className="mega-icon"
                            style={{ background: category.tint, color: category.accent }}
                          >
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span className="mega-copy">
                            <strong>{category.title}</strong>
                            <small>
                              {faNum(category.subcategories.length)} زیردسته · {faNum(count)} کالا
                            </small>
                          </span>
                          <ChevronLeft size={16} className="mega-chevron" aria-hidden="true" />
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    className="mega-promo"
                    onClick={() => {
                      setMegaOpen(false)
                      onGoSection('deals')
                    }}
                  >
                    <span className="mega-promo-icon">
                      <Flame size={20} aria-hidden="true" />
                    </span>
                    <span className="mega-promo-copy">
                      <strong>پیشنهاد شگفت‌انگیز امروز</strong>
                      <small>تا ۲۳٪ تخفیف روی کالاهای منتخب، فقط تا پایان امشب</small>
                    </span>
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${link.deal ? 'is-deal' : ''}`}
                onClick={() => handleNav(link)}
              >
                {link.deal && <Flame size={15} aria-hidden="true" />}
                {link.label}
              </button>
            ))}

            <span className="nav-spacer" />
            <span className="nav-location">
              <MapPin size={14} aria-hidden="true" />
              ارسال به سراسر ایران
            </span>
          </div>
        </nav>
      </header>
    </>
  )
}
