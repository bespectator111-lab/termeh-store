import { useEffect, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  Clock,
  Flame,
  Heart,
  Search,
  Sparkles,
} from 'lucide-react'
import { articles, brands, categories, products } from '../data.js'
import { categoryIcons } from '../icons.js'
import { faDigits, faNum } from '../utils.js'
import ProductCard from './ProductCard.jsx'
import ArticleRail from './MagazineRail.jsx'

/* ─────────────────────────── پیشنهاد شگفت‌انگیز ─────────────────────────── */

function getTimeLeft() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const diff = Math.max(0, end.getTime() - now.getTime())
  return {
    hours: Math.floor(diff / 3600000),
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

const pad = (value) => faDigits(String(value).padStart(2, '0'))

export function DealsSection({
  onOpen,
  onAdd,
  favorites,
  onToggleFavorite,
  onGoShop,
}) {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  const dealProducts = products.filter((product) => product.isDeal)

  return (
    <section id="deals" className="section" aria-labelledby="deals-title">
      <div className="container">
        <div className="deals-panel">
          <div className="deals-head">
            <div className="deals-title-wrap">
              <span className="deals-flame" aria-hidden="true">
                <Flame size={24} />
              </span>
              <div>
                <h2 id="deals-title" className="deals-title">
                  پیشنهاد شگفت‌انگیز امروز
                </h2>
                <p className="deals-sub">
                  انتخاب‌های محبوب با قیمتی که فقط تا پایان امشب می‌ماند
                </p>
              </div>
            </div>

            <div className="deals-tools">
              <div
                className="countdown"
                role="timer"
                aria-label={`زمان باقی‌مانده: ${faNum(time.hours)} ساعت، ${faNum(time.minutes)} دقیقه و ${faNum(time.seconds)} ثانیه`}
              >
                <span className="countdown-label">
                  <Clock size={15} aria-hidden="true" />
                  تا پایان پیشنهاد
                </span>
                <span className="count-box">
                  <strong className="count-num">{pad(time.hours)}</strong>
                  <small className="count-unit">ساعت</small>
                </span>
                <span className="count-sep" aria-hidden="true">:</span>
                <span className="count-box">
                  <strong className="count-num">{pad(time.minutes)}</strong>
                  <small className="count-unit">دقیقه</small>
                </span>
                <span className="count-sep" aria-hidden="true">:</span>
                <span className="count-box">
                  <strong className="count-num">{pad(time.seconds)}</strong>
                  <small className="count-unit">ثانیه</small>
                </span>
              </div>

              <button type="button" className="deals-all" onClick={onGoShop}>
                همه پیشنهادها
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="deal-grid">
            {dealProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="deal"
                onOpen={onOpen}
                onAdd={onAdd}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── دسته‌بندی‌ها ───────────────────────────── */

export function CategoriesSection({ onSelectCategory, onGoShop }) {
  return (
    <section id="categories" className="section" aria-labelledby="categories-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              دسته‌بندی‌ها
            </span>
            <h2 id="categories-title" className="section-title">
              خرید بر اساس دسته‌بندی
            </h2>
            <p className="section-sub">
              هر چیزی که برای یک زندگی دلچسب لازم داری، این‌جاست.
            </p>
          </div>
          <button type="button" className="section-link" onClick={onGoShop}>
            همه محصولات
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="cat-grid">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id]
            const count = products.filter((item) => item.category === category.id).length
            return (
              <button
                key={category.id}
                type="button"
                className="cat-card"
                style={{ '--cat-tint': category.tint, '--cat-accent': category.accent }}
                onClick={() => onSelectCategory(category.id)}
                aria-label={`مشاهده ${category.title}، ${faNum(count)} کالا`}
              >
                <span className="cat-art" style={{ background: category.tint }}>
                  <img src={category.image} alt="" loading="lazy" />
                  <span className="cat-icon" style={{ color: category.accent }}>
                    <Icon size={15} aria-hidden="true" />
                  </span>
                </span>
                <span className="cat-name">{category.title}</span>
                <span className="cat-count">{faNum(count)} کالا</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── فروشگاه ─────────────────────────────── */

const sortOptions = [
  { value: 'featured', label: 'پیشنهاد ترمه' },
  { value: 'popular', label: 'محبوب‌ترین' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
]

export function ShopSection({
  filteredProducts,
  query,
  category,
  sort,
  onSortChange,
  onOpenAllProducts,
  onSelectCategory,
  onOpen,
  onAdd,
  favorites,
  onToggleFavorite,
  onClearFilters,
}) {
  const isFavorites = category === 'favorites'
  const activeCategory = categories.find((item) => item.id === category)
  const visible = filteredProducts.slice(0, 8)
  const hasMore = filteredProducts.length > 8

  let title = 'فروشگاه ترمه'
  let subtitle = 'کالاهای منتخب با ضمانت اصالت و ارسال سریع؛ برای هر روزِ زندگی.'
  if (isFavorites) {
    title = 'علاقه‌مندی‌های من'
    subtitle = 'کالاهایی که پسندیدی این‌جا نگه داشته می‌شوند تا بعداً راحت‌تر انتخاب کنی.'
  } else if (query.trim()) {
    title = 'نتیجه جستجو'
    subtitle = `کالاهایی که با «${query.trim()}» هم‌خوانی دارند.`
  } else if (activeCategory) {
    title = activeCategory.title
    subtitle = `${activeCategory.desc}؛ انتخاب‌شده از میان کالاهای ترمه.`
  }

  return (
    <section id="shop" className="section" aria-labelledby="shop-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">
              {isFavorites ? (
                <Heart size={14} aria-hidden="true" />
              ) : (
                <Sparkles size={14} aria-hidden="true" />
              )}
              {isFavorites ? 'انتخاب‌های تو' : 'فروشگاه'}
            </span>
            <h2 id="shop-title" className="section-title">
              {title}
            </h2>
            <p className="section-sub">{subtitle}</p>
          </div>
        </div>

        <div className="shop-toolbar">
          <div className="chips-row" role="group" aria-label="فیلتر دسته‌بندی">
            <button
              type="button"
              className={`chip ${category === 'all' && !query.trim() ? 'active' : ''}`}
              onClick={() => onSelectCategory('all')}
            >
              همه کالاها
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip ${category === item.id ? 'active' : ''}`}
                onClick={() => onSelectCategory(item.id)}
              >
                {item.shortTitle}
              </button>
            ))}
          </div>

          <div className="shop-meta">
            <span className="result-count">{faNum(filteredProducts.length)} کالا</span>
            <div className="sort-wrap">
              <select
                className="sort-select"
                value={sort}
                onChange={(event) => onSortChange(event.target.value)}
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

        {isFavorites && (
          <div className="fav-banner">
            <span>
              <Heart size={16} aria-hidden="true" />
              {favorites.length > 0
                ? `${faNum(favorites.length)} کالا در علاقه‌مندی‌های تو ذخیره شده است.`
                : 'هنوز چیزی به علاقه‌مندی‌ها اضافه نکرده‌ای.'}
            </span>
            <button type="button" onClick={() => onSelectCategory('all')}>
              نمایش همه کالاها
            </button>
          </div>
        )}

        {visible.length > 0 ? (
          <>
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={onOpen}
                  onAdd={onAdd}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>

            {hasMore && (
              <div className="load-more">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={onOpenAllProducts}
                >
                  مشاهده همه {faNum(filteredProducts.length)} کالا
                  <ChevronLeft size={17} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              {isFavorites ? <Heart size={30} /> : <Search size={30} />}
            </span>
            <h3>
              {isFavorites
                ? 'لیست علاقه‌مندی‌هایت خالی است'
                : 'چیزی پیدا نکردیم'}
            </h3>
            <p>
              {isFavorites
                ? 'روی قلب کارت هر کالا بزن تا این‌جا ذخیره شود و بعداً راحت پیدایش کنی.'
                : 'عبارت دیگری را امتحان کن یا فیلترها را پاک کن تا همه کالاها را ببینی.'}
            </p>
            <button type="button" className="btn-primary" onClick={onClearFilters}>
              {isFavorites ? 'دیدن همه محصولات' : 'پاک کردن فیلترها'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

/* ──────────────────────────────── برندها ──────────────────────────────── */

export function BrandsSection({ onSelectBrand }) {
  return (
    <section id="brands" className="section" aria-labelledby="brands-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              برندها
            </span>
            <h2 id="brands-title" className="section-title">
              برندهای محبوب، یک‌جا
            </h2>
            <p className="section-sub">
              روی نام هر برند بزن تا کالاهایش را ببینی.
            </p>
          </div>
        </div>

        <div className="brands-strip">
          {brands.map((brand) => (
            <button
              key={brand.name}
              type="button"
              className="brand-item"
              onClick={() => onSelectBrand(brand.query)}
              aria-label={`مشاهده محصولات ${brand.name}`}
            >
              <span className={`brand-word brand-${brand.style}`} dir="ltr">
                {brand.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────── مجله ترمه ─────────────────────────────── */

export function MagazineSection({ onOpenArticle, onOpenTopic }) {
  return (
    <section id="magazine" className="section" aria-labelledby="magazine-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              مجله ترمه
            </span>
            <h2 id="magazine-title" className="section-title">
              خواندنی‌های زندگی
            </h2>
            <p className="section-sub">
              موضوع دلخواهت را انتخاب کن یا با فلش‌ها بین مطالب بچرخ.
            </p>
          </div>
        </div>

        <ArticleRail
          items={articles}
          onOpenArticle={onOpenArticle}
          onOpenTopic={onOpenTopic}
        />
      </div>
    </section>
  )
}
