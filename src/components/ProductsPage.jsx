import { ChevronDown, ChevronLeft, Home, Search, Sparkles } from 'lucide-react'
import { categories } from '../data.js'
import { faNum } from '../utils.js'
import ProductCard from './ProductCard.jsx'

/* صفحه‌ی همه‌ی کالاها */

const sortOptions = [
  { value: 'featured', label: 'پیشنهاد ترمه' },
  { value: 'popular', label: 'محبوب‌ترین' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
  { value: 'discount', label: 'بیشترین تخفیف' },
]

export default function ProductsPage({
  filteredProducts,
  query,
  category,
  sort,
  onSortChange,
  onSelectCategory,
  onOpen,
  onAdd,
  favorites,
  onToggleFavorite,
  onClearFilters,
  onGoHome,
}) {
  const activeCategory = categories.find((item) => item.id === category)
  const hasFilters = Boolean(query.trim()) || Boolean(activeCategory)

  let title = 'همه محصولات'
  let intro =
    'همه‌ی کالاهای ترمه با قیمت شفاف و ضمانت اصالت؛ با فیلترها و مرتب‌سازی سریع‌تر پیدایش کن.'
  if (query.trim()) {
    title = 'نتیجه جستجو'
    intro = `کالاهایی که با «${query.trim()}» هم‌خوانی دارند.`
  } else if (activeCategory) {
    title = activeCategory.title
    intro = `${activeCategory.desc}؛ انتخاب‌شده از میان کالاهای ترمه.`
  }

  return (
    <div className="products-page">
      <section className="info-hero" aria-labelledby="products-title">
        <div className="container">
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <button type="button" onClick={onGoHome}>
              <Home size={14} aria-hidden="true" />
              خانه
            </button>
            <ChevronLeft size={14} aria-hidden="true" />
            <span aria-current="page">همه محصولات</span>
          </nav>

          <span className="article-tag">فروشگاه ترمه</span>
          <h1 id="products-title">{title}</h1>
          <p className="info-intro">{intro}</p>
          <div className="article-meta">
            <span>{faNum(filteredProducts.length)} کالا</span>
          </div>
        </div>
      </section>

      <section className="section products-section" aria-label="فهرست محصولات">
        <div className="container">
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

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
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
          ) : (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                <Search size={30} />
              </span>
              <h3>چیزی پیدا نکردیم</h3>
              <p>عبارت دیگری را امتحان کن یا فیلترها را پاک کن تا همه کالاها را ببینی.</p>
              <button type="button" className="btn-primary" onClick={onClearFilters}>
                {hasFilters ? 'پاک کردن فیلترها' : 'دیدن همه محصولات'}
                <Sparkles size={15} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
