import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  Home,
  Search,
  Sparkles,
} from 'lucide-react'
import { categories, products } from '../data.js'
import { categoryIcons, subcategoryIcons } from '../icons.js'
import { discountPercent, faNum } from '../utils.js'
import ProductCard from './ProductCard.jsx'

const sortOptions = [
  { value: 'featured', label: 'پیشنهاد ترمه' },
  { value: 'popular', label: 'محبوب‌ترین' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
]

function sortProducts(list, sort) {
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
}

export default function CategoryPage({
  category,
  subId,
  onGoHome,
  onOpenCategory,
  onOpenSubcategory,
  onGoHomeSection,
  onOpenProduct,
  onAdd,
  favorites,
  onToggleFavorite,
}) {
  const [sort, setSort] = useState('featured')
  const CategoryIcon = categoryIcons[category.id]
  const activeSub = category.subcategories.find((sub) => sub.id === subId) || null
  const categoryProducts = useMemo(
    () => products.filter((product) => product.category === category.id),
    [category.id],
  )
  const subCount = (subcategoryId) =>
    categoryProducts.filter((product) => product.sub === subcategoryId).length
  const lowestPrice = categoryProducts.reduce(
    (min, product) => Math.min(min, product.price),
    Infinity,
  )
  const visibleProducts = useMemo(() => {
    const list = activeSub
      ? categoryProducts.filter((product) => product.sub === activeSub.id)
      : categoryProducts
    return sortProducts(list, sort)
  }, [activeSub, categoryProducts, sort])

  const scrollToProducts = () => {
    document
      .getElementById('category-products')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="category-page">
      <section
        className="cat-page-hero"
        style={{ '--cat-tint': category.tint, '--cat-accent': category.accent }}
        aria-labelledby="cat-page-title"
      >
        <div className="container">
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <button type="button" onClick={onGoHome}>
              <Home size={14} aria-hidden="true" />
              خانه
            </button>
            <ChevronLeft size={14} aria-hidden="true" />
            {activeSub ? (
              <>
                <button type="button" onClick={() => onOpenSubcategory(category.id, null)}>
                  {category.title}
                </button>
                <ChevronLeft size={14} aria-hidden="true" />
                <span aria-current="page">{activeSub.title}</span>
              </>
            ) : (
              <span aria-current="page">{category.title}</span>
            )}
          </nav>

          <div className="cat-hero-inner">
            <div className="cat-hero-copy">
              <span className="cat-hero-eyebrow">
                <CategoryIcon size={15} aria-hidden="true" />
                دسته‌بندی کالاها
              </span>
              <h1 id="cat-page-title">{category.title}</h1>
              <p className="cat-hero-intro">{category.intro || category.desc}</p>

              <div className="cat-hero-meta">
                <span>
                  <strong>{faNum(categoryProducts.length)}</strong>
                  کالای منتخب
                </span>
                <span>
                  <strong>{faNum(category.subcategories.length)}</strong>
                  زیردسته
                </span>
                {Number.isFinite(lowestPrice) && (
                  <span>
                    از <strong>{faNum(lowestPrice)}</strong> تومان
                  </span>
                )}
              </div>

              <div className="cat-hero-actions">
                <button type="button" className="cat-hero-btn is-primary" onClick={scrollToProducts}>
                  دیدن محصولات
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cat-hero-btn is-ghost"
                  onClick={() =>
                    document
                      .getElementById('subcategories')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                >
                  انتخاب زیردسته
                </button>
              </div>
            </div>

            <div className="cat-hero-art" aria-hidden="true">
              <span className="cat-hero-ring" />
              <div className="cat-hero-art-card">
                <img src={category.image} alt="" />
              </div>
              <span className="cat-hero-chip">
                <Sparkles size={15} />
                {faNum(category.subcategories.length)} گروه کالایی
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="subcategories"
        className="section cat-subs-section"
        aria-labelledby="subs-title"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                زیردسته‌ها
              </span>
              <h2 id="subs-title" className="section-title">
                دسته‌بندی‌های {category.title}
              </h2>
              <p className="section-sub">
                یکی از گروه‌ها را انتخاب کن تا کالاهای همان بخش را ببینی.
              </p>
            </div>
            {activeSub && (
              <button
                type="button"
                className="section-link"
                onClick={() => onOpenSubcategory(category.id, null)}
              >
                نمایش همه کالاها
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className={`subcat-grid ${category.subcategories.length >= 5 ? 'cols-5' : ''}`}
          >
            {category.subcategories.map((sub) => {
              const Icon = subcategoryIcons[sub.icon] || Sparkles
              const isActive = activeSub?.id === sub.id
              const count = subCount(sub.id)
              return (
                <button
                  key={sub.id}
                  type="button"
                  className={`subcat-card ${isActive ? 'active' : ''}`}
                  style={{ '--sub-tint': category.tint, '--sub-accent': category.accent }}
                  onClick={() => onOpenSubcategory(category.id, sub.id)}
                  aria-pressed={isActive}
                  aria-label={`مشاهده ${sub.title}، ${faNum(count)} کالا`}
                >
                  <span className="subcat-top">
                    <span className="subcat-art" style={{ background: category.tint }}>
                      <img src={sub.image} alt="" loading="lazy" />
                    </span>
                    <span className="subcat-icon" style={{ color: category.accent }}>
                      <Icon size={17} aria-hidden="true" />
                    </span>
                  </span>
                  <strong className="subcat-title">{sub.title}</strong>
                  <span className="subcat-desc">{sub.desc}</span>
                  <span className="subcat-foot">
                    <span className="subcat-count">{faNum(count)} کالا</span>
                    <span className="subcat-state">
                      {isActive ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          در حال مشاهده
                        </>
                      ) : (
                        <>
                          مشاهده کالاها
                          <ChevronLeft size={15} aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="category-products"
        className="section cat-products-section"
        aria-labelledby="cat-products-title"
      >
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                {activeSub ? 'زیردسته انتخاب‌شده' : 'همه محصولات'}
              </span>
              <h2 id="cat-products-title" className="section-title">
                {activeSub ? activeSub.title : `همه محصولات ${category.title}`}
              </h2>
              <p className="section-sub">
                {activeSub
                  ? `${activeSub.desc}؛ ${faNum(visibleProducts.length)} کالا در این گروه.`
                  : `${category.desc}؛ ${faNum(visibleProducts.length)} کالای منتخب برای تو.`}
              </p>
            </div>
            <button
              type="button"
              className="section-link"
              onClick={() => onGoHomeSection('shop')}
            >
              فروشگاه اصلی
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="shop-toolbar">
            <div className="chips-row" role="group" aria-label="فیلتر زیردسته‌ها">
              <button
                type="button"
                className={`chip ${!activeSub ? 'active' : ''}`}
                onClick={() => onOpenSubcategory(category.id, null)}
              >
                همه {category.shortTitle}
              </button>
              {category.subcategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  className={`chip ${activeSub?.id === sub.id ? 'active' : ''}`}
                  onClick={() => onOpenSubcategory(category.id, sub.id)}
                >
                  {sub.title}
                </button>
              ))}
            </div>

            <div className="shop-meta">
              <span className="result-count">{faNum(visibleProducts.length)} کالا</span>
              <div className="sort-wrap">
                <select
                  className="sort-select"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="مرتب‌سازی محصولات"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} aria-hidden="true" />
              </div>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={onOpenProduct}
                  onAdd={onAdd}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                <Search size={30} />
              </span>
              <h3>در این زیردسته هنوز کالایی نداریم</h3>
              <p>
                فعلاً می‌توانی همه کالاهای {category.title} را ببینی یا گروه دیگری را
                انتخاب کنی.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onOpenSubcategory(category.id, null)}
              >
                دیدن همه محصولات {category.title}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section cat-others-section" aria-labelledby="other-cats-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                ادامه خرید
              </span>
              <h2 id="other-cats-title" className="section-title">
                دسته‌بندی‌های دیگر
              </h2>
              <p className="section-sub">از این‌جا سری به گروه‌های دیگر ترمه بزن.</p>
            </div>
            <button type="button" className="section-link" onClick={onGoHome}>
              صفحه اصلی
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="other-cats-grid">
            {categories
              .filter((item) => item.id !== category.id)
              .map((item) => {
                const Icon = categoryIcons[item.id]
                const count = products.filter((product) => product.category === item.id).length
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="other-cat"
                    onClick={() => onOpenCategory(item.id)}
                    aria-label={`رفتن به ${item.title}`}
                  >
                    <span
                      className="other-cat-icon"
                      style={{ background: item.tint, color: item.accent }}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="other-cat-copy">
                      <strong>{item.title}</strong>
                      <small>
                        {faNum(item.subcategories.length)} زیردسته · {faNum(count)} کالا
                      </small>
                    </span>
                    <ChevronLeft size={17} className="chev" aria-hidden="true" />
                  </button>
                )
              })}
          </div>
        </div>
      </section>
    </div>
  )
}

export function NotFoundPage({ onGoHome }) {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="container">
        <div className="not-found-panel">
          <span className="not-found-code" aria-hidden="true">
            ۴۰۴
          </span>
          <h1 id="not-found-title">این صفحه را پیدا نکردیم</h1>
          <p>
            شاید آدرس اشتباه باشد یا این دسته‌بندی هنوز ساخته نشده است. بیا برگردیم به
            فروشگاه ترمه.
          </p>
          <button type="button" className="btn-primary" onClick={onGoHome}>
            بازگشت به صفحه اصلی
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
