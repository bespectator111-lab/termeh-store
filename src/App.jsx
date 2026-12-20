import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import CategoryPage, { NotFoundPage } from './components/CategoryPage.jsx'
import ArticlePage from './components/ArticlePage.jsx'
import TopicPage from './components/TopicPage.jsx'
import InfoPage from './components/InfoPage.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import {
  BrandsSection,
  CategoriesSection,
  DealsSection,
  MagazineSection,
  ShopSection,
} from './components/Sections.jsx'
import Footer, {
  BackToTop,
  MobileBottomNav,
} from './components/Footer.jsx'
import {
  AuthModal,
  CartDrawer,
  MobileDrawer,
  ProductModal,
  Toast,
} from './components/Overlays.jsx'
import { articleTopics, articles, categories, infoPages, products } from './data.js'
import { discountPercent, matchesSearch } from './utils.js'

const STORAGE_KEYS = {
  cart: 'termeh-cart',
  favorites: 'termeh-favorites',
  user: 'termeh-user',
}

const SHIPPING_FEE = 89000
const FREE_SHIPPING_LIMIT = 2000000

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // اگر حافظه مرورگر در دسترس نبود، فروشگاه بدون ذخیره‌سازی هم کار می‌کند.
  }
}

// مسیر پایه‌ی انتشار (مثلاً /termeh-store در GitHub Pages)؛ در dev خالی است.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

function stripBase(pathname) {
  if (BASE && (pathname === BASE || pathname.startsWith(`${BASE}/`))) {
    return pathname.slice(BASE.length) || '/'
  }
  return pathname
}

function appPath() {
  return normalizePath(stripBase(window.location.pathname))
}

function parseRoute(pathname) {
  const path = normalizePath(pathname)
  if (path === '/') return { name: 'home' }
  if (path === '/products') return { name: 'products' }
  const topicMatch = path.match(/^\/magazine\/topic\/([^/]+)$/)
  if (topicMatch) {
    const topic = articleTopics.find((item) => item.id === decodeURIComponent(topicMatch[1]))
    return topic ? { name: 'topic', topic } : { name: 'not-found' }
  }
  const pageMatch = path.match(/^\/page\/([^/]+)$/)
  if (pageMatch) {
    const page = infoPages.find((item) => item.id === decodeURIComponent(pageMatch[1]))
    return page ? { name: 'page', page } : { name: 'not-found' }
  }
  const articleMatch = path.match(/^\/magazine\/([^/]+)$/)
  if (articleMatch) {
    const article = articles.find((item) => item.id === decodeURIComponent(articleMatch[1]))
    return article ? { name: 'article', article } : { name: 'not-found' }
  }
  const match = path.match(/^\/category\/([^/]+)(?:\/([^/]+))?$/)
  if (!match) return { name: 'not-found' }
  const category = categories.find((item) => item.id === decodeURIComponent(match[1]))
  if (!category) return { name: 'not-found' }
  if (!match[2]) return { name: 'category', category, subId: null }
  const sub = category.subcategories.find(
    (item) => item.id === decodeURIComponent(match[2]),
  )
  if (!sub) return { name: 'not-found' }
  return { name: 'category', category, subId: sub.id }
}

export default function App() {
  const [pathname, setPathname] = useState(() => stripBase(window.location.pathname))
  const route = useMemo(() => parseRoute(pathname), [pathname])

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')

  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.favorites, [])
    return Array.isArray(saved) ? saved.filter((id) => products.some((p) => p.id === id)) : []
  })
  const [cart, setCart] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.cart, [])
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => item && products.some((p) => p.id === item.id))
      .map((item) => ({ id: item.id, qty: Math.max(1, Number(item.qty) || 1) }))
  })
  const [user, setUser] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.user, null)
    return saved && typeof saved.phone === 'string' ? saved : null
  })

  const [cartOpen, setCartOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const scrollTimerRef = useRef(null)
  const pendingScrollRef = useRef(null)

  useEffect(() => writeStorage(STORAGE_KEYS.favorites, favorites), [favorites])
  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart])
  useEffect(() => writeStorage(STORAGE_KEYS.user, user), [user])

  useEffect(() => {
    if (route.name === 'category') {
      const sub = route.category.subcategories.find((item) => item.id === route.subId)
      document.title = `${sub ? `${sub.title} | ` : ''}${route.category.title} | ترمه`
    } else if (route.name === 'article') {
      document.title = `${route.article.title} | مجله ترمه`
    } else if (route.name === 'topic') {
      document.title = `${route.topic.title} | مجله ترمه`
    } else if (route.name === 'page') {
      document.title = `${route.page.title} | ترمه`
    } else if (route.name === 'products') {
      document.title = 'همه محصولات | ترمه'
    } else if (route.name === 'not-found') {
      document.title = 'صفحه پیدا نشد | ترمه'
    } else {
      document.title = 'ترمه | فروشگاه آنلاین زندگی'
    }
  }, [route])

  useEffect(() => {
    const handlePopState = () => {
      pendingScrollRef.current = null
      setPathname(stripBase(window.location.pathname))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const target = pendingScrollRef.current
    if (!target) return undefined
    pendingScrollRef.current = null
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => window.clearTimeout(timer)
  }, [pathname])

  const overlayOpen = cartOpen || Boolean(modalProduct) || loginOpen || mobileOpen

  useEffect(() => {
    if (!overlayOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [overlayOpen])

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)
    },
    [],
  )

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }, [])

  const scrollToId = useCallback((id) => {
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current)
    scrollTimerRef.current = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }, [])

  /* ───────────── فیلتر، جستجو و مرتب‌سازی فروشگاه ───────────── */

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      if (category === 'favorites' && !favorites.includes(product.id)) return false
      if (category !== 'all' && category !== 'favorites' && product.category !== category) {
        return false
      }
      return matchesSearch(product, query)
    })

    const sorted = [...list]
    if (sort === 'popular') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    } else if (sort === 'cheap') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sort === 'expensive') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sort === 'discount') {
      sorted.sort(
        (a, b) =>
          discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice),
      )
    }
    return sorted
  }, [category, favorites, query, sort])

  /* ───────────────────────────── ناوبری ───────────────────────────── */

  const navigate = useCallback(
    (to, scrollTarget = null) => {
      const current = appPath()
      pendingScrollRef.current = scrollTarget
      if (current !== to) {
        window.history.pushState({}, '', `${BASE}${to}`)
        setPathname(to)
        if (!scrollTarget) window.scrollTo({ top: 0, behavior: 'auto' })
      } else {
        pendingScrollRef.current = null
        if (scrollTarget) scrollToId(scrollTarget)
      }
    },
    [scrollToId],
  )

  const goHome = useCallback(() => {
    setMobileOpen(false)
    if (route.name === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate('/')
  }, [navigate, route.name])

  const openCategory = useCallback(
    (categoryId) => {
      setMobileOpen(false)
      setQuery('')
      setCategory('all')
      setSort('featured')
      const target = `/category/${categoryId}`
      if (appPath() === target) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      navigate(target)
    },
    [navigate],
  )

  const openSubcategory = useCallback(
    (categoryId, subId, { scrollToProducts = true } = {}) => {
      const target = subId
        ? `/category/${categoryId}/${subId}`
        : `/category/${categoryId}`
      if (appPath() === target) {
        if (scrollToProducts) scrollToId('category-products')
        return
      }
      navigate(target, scrollToProducts ? 'category-products' : null)
    },
    [navigate, scrollToId],
  )

  const openArticle = useCallback(
    (articleId) => {
      setMobileOpen(false)
      const target = `/magazine/${articleId}`
      if (appPath() === target) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      navigate(target)
    },
    [navigate],
  )

  const openTopic = useCallback(
    (topicId) => {
      setMobileOpen(false)
      const target = `/magazine/topic/${topicId}`
      if (appPath() === target) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      navigate(target)
    },
    [navigate],
  )

  const openPage = useCallback(
    (pageId) => {
      setMobileOpen(false)
      const target = `/page/${pageId}`
      if (appPath() === target) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      navigate(target)
    },
    [navigate],
  )

  const openAllProducts = useCallback(() => {
    setMobileOpen(false)
    if (category === 'favorites') setCategory('all')
    if (route.name === 'products') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate('/products')
  }, [category, navigate, route.name])

  const selectShopCategory = (id) => {
    setCategory(id)
    setQuery('')
    setSort('featured')
    if (route.name === 'home') scrollToId('shop')
  }

  const goHomeWith = (target, prepare) => {
    if (prepare) prepare()
    if (route.name === 'home') scrollToId(target)
    else navigate('/', target)
  }

  const goSection = (id) => {
    if (id === 'popular') {
      goHomeWith('shop', () => {
        setCategory('all')
        setQuery('')
        setSort('popular')
      })
      return
    }
    if (id === 'shop') {
      goHomeWith('shop', () => {
        setCategory('all')
        setQuery('')
        setSort('featured')
      })
      return
    }
    goHomeWith(id)
  }

  const handleSearchSubmit = () => {
    goHomeWith('shop', () => {
      setCategory('all')
    })
  }

  const handlePopularSearch = (term) => {
    setQuery(term)
    goHomeWith('shop', () => {
      setCategory('all')
    })
  }

  const handleSelectBrand = (brandQuery) => {
    setQuery(brandQuery)
    goHomeWith('shop', () => {
      setCategory('all')
    })
  }

  const openWishlist = () => {
    goHomeWith('shop', () => {
      setCategory('favorites')
      setQuery('')
      setSort('featured')
    })
  }

  const clearFilters = () => {
    setQuery('')
    setCategory('all')
    setSort('featured')
  }

  const goShopFromDeals = () => {
    goHomeWith('shop', () => {
      setCategory('all')
      setQuery('')
      setSort('discount')
    })
  }

  /* ─────────────────────── علاقه‌مندی و سبد خرید ─────────────────────── */

  const toggleFavorite = (id) => {
    const exists = favorites.includes(id)
    setFavorites(exists ? favorites.filter((item) => item !== id) : [...favorites, id])
    showToast(
      exists
        ? 'کالا از علاقه‌مندی‌ها حذف شد.'
        : 'کالا به علاقه‌مندی‌ها اضافه شد.',
    )
  }

  const addToCart = (id, qty = 1, openDrawer = false) => {
    const product = products.find((item) => item.id === id)
    if (!product) return
    setCart((previous) => {
      const found = previous.find((item) => item.id === id)
      if (found) {
        return previous.map((item) =>
          item.id === id ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...previous, { id, qty }]
    })
    if (openDrawer) {
      setModalProduct(null)
      setCartOpen(true)
    } else {
      showToast(`«${product.title}» به سبد خرید اضافه شد.`)
    }
  }

  const updateQty = (id, delta) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item,
      ),
    )
  }

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id))
    showToast('کالا از سبد خرید حذف شد.')
  }

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => ({
          ...item,
          product: products.find((product) => product.id === item.id),
        }))
        .filter((item) => item.product),
    [cart],
  )

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const grossTotal = cartItems.reduce(
    (sum, item) => sum + item.product.oldPrice * item.qty,
    0,
  )
  const discountTotal = cartItems.reduce(
    (sum, item) => sum + (item.product.oldPrice - item.product.price) * item.qty,
    0,
  )
  const goodsTotal = grossTotal - discountTotal
  const shipping = cartItems.length === 0 || goodsTotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE
  const total = goodsTotal + shipping

  const closeCartAndShop = () => {
    setCartOpen(false)
    goHomeWith('shop', () => {
      setCategory('all')
      setQuery('')
      setSort('featured')
    })
  }

  const continueShopping = () => {
    setCartOpen(false)
    goHomeWith('shop')
  }

  /* ───────────────────────────── حساب کاربری ───────────────────────────── */

  const handleLoginClick = () => {
    if (user) {
      showToast('تو وارد حساب کاربری‌ات شده‌ای.')
      return
    }
    setLoginOpen(true)
  }

  const handleLogin = (phone) => {
    setUser({ phone })
    setLoginOpen(false)
    showToast('خوش آمدی! ورودت با موفقیت انجام شد.')
  }

  const handleLogout = () => {
    setUser(null)
    setMobileOpen(false)
    showToast('از حساب کاربری خارج شدی.')
  }

  return (
    <div className="app">
      <Header
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={handleSearchSubmit}
        onOpenProduct={setModalProduct}
        onPopularSearch={handlePopularSearch}
        onLogoClick={goHome}
        onSelectCategory={openCategory}
        onGoSection={goSection}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={openWishlist}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
        onOpenMobileMenu={() => setMobileOpen(true)}
        cartCount={cartCount}
        favoritesCount={favorites.length}
        user={user}
      />

      <main>
        {route.name === 'home' && (
          <>
            <Hero onSelectCategory={openCategory} />

            <DealsSection
              onOpen={setModalProduct}
              onAdd={addToCart}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onGoShop={goShopFromDeals}
            />

            <CategoriesSection
              onSelectCategory={openCategory}
              onGoShop={() => goSection('shop')}
            />

            <ShopSection
              filteredProducts={filteredProducts}
              query={query}
              category={category}
              sort={sort}
              onSortChange={setSort}
              onOpenAllProducts={openAllProducts}
              onSelectCategory={selectShopCategory}
              onOpen={setModalProduct}
              onAdd={addToCart}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onClearFilters={clearFilters}
            />

            <BrandsSection onSelectBrand={handleSelectBrand} />
            <MagazineSection onOpenArticle={openArticle} onOpenTopic={openTopic} />
          </>
        )}

        {route.name === 'category' && (
          <CategoryPage
            key={`${route.category.id}-${route.subId || 'all'}`}
            category={route.category}
            subId={route.subId}
            onGoHome={goHome}
            onOpenCategory={openCategory}
            onOpenSubcategory={openSubcategory}
            onGoHomeSection={goSection}
            onOpenProduct={setModalProduct}
            onAdd={addToCart}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {route.name === 'article' && (
          <ArticlePage
            key={route.article.id}
            article={route.article}
            onGoHome={goHome}
            onGoSection={goSection}
            onOpenArticle={openArticle}
            onOpenCategory={openCategory}
            onOpenTopic={openTopic}
          />
        )}

        {route.name === 'topic' && (
          <TopicPage
            key={route.topic.id}
            topic={route.topic}
            onGoHome={goHome}
            onGoSection={goSection}
            onOpenArticle={openArticle}
            onOpenTopic={openTopic}
          />
        )}

        {route.name === 'page' && (
          <InfoPage
            key={route.page.id}
            page={route.page}
            onGoHome={goHome}
            onOpenPage={openPage}
          />
        )}

        {route.name === 'products' && (
          <ProductsPage
            filteredProducts={filteredProducts}
            query={query}
            category={category === 'favorites' ? 'all' : category}
            sort={sort}
            onSortChange={setSort}
            onSelectCategory={selectShopCategory}
            onOpen={setModalProduct}
            onAdd={addToCart}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onClearFilters={clearFilters}
            onGoHome={goHome}
          />
        )}

        {route.name === 'not-found' && <NotFoundPage onGoHome={goHome} />}
      </main>

      <Footer onGoSection={goSection} onOpenPage={openPage} />

      <MobileBottomNav
        cartCount={cartCount}
        favoritesCount={favorites.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={openWishlist}
        onGoCategories={() => goSection('categories')}
      />

      <BackToTop />

      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onQtyChange={updateQty}
          onRemove={removeFromCart}
          onGoShop={closeCartAndShop}
          onContinueShopping={continueShopping}
          onCheckout={() => setCart([])}
          subtotal={grossTotal}
          discountTotal={discountTotal}
          shipping={shipping}
          total={total}
        />
      )}

      {modalProduct && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAdd={addToCart}
          isFavorite={favorites.includes(modalProduct.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {loginOpen && (
        <AuthModal onClose={() => setLoginOpen(false)} onLogin={handleLogin} />
      )}

      {mobileOpen && (
        <MobileDrawer
          onClose={() => setMobileOpen(false)}
          onSelectCategory={openCategory}
          onGoSection={(id) => {
            setMobileOpen(false)
            goSection(id)
          }}
          onLoginClick={() => {
            setMobileOpen(false)
            setLoginOpen(true)
          }}
          onLogout={handleLogout}
          onOpenPage={openPage}
          user={user}
        />
      )}

      <Toast toast={toast} />
    </div>
  )
}
