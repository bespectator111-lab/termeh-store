import { Heart, Plus, Star } from 'lucide-react'
import { categories } from '../data.js'
import { discountPercent, faNum } from '../utils.js'

export default function ProductCard({
  product,
  onOpen,
  onAdd,
  isFavorite,
  onToggleFavorite,
  variant = 'regular',
}) {
  const category = categories.find((item) => item.id === product.category)
  const tint = category?.tint || '#f1ece2'
  const discount = discountPercent(product.price, product.oldPrice)
  const isDeal = variant === 'deal'
  const badgeText = isDeal ? `${faNum(discount)}٪ تخفیف` : product.badge
  const stockPercent =
    product.stock != null && product.totalStock
      ? Math.min(100, Math.max(8, Math.round((product.stock / product.totalStock) * 100)))
      : null

  return (
    <article className={`product-card ${isDeal ? 'is-deal' : ''}`}>
      <div
        className="product-art"
        style={{ background: `radial-gradient(circle at 50% 42%, #ffffff 0%, ${tint} 82%)` }}
      >
        {badgeText && (
          <span className={`product-badge ${isDeal ? 'is-saffron' : ''}`}>{badgeText}</span>
        )}
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `حذف ${product.title} از علاقه‌مندی‌ها`
              : `افزودن ${product.title} به علاقه‌مندی‌ها`
          }
          aria-pressed={isFavorite}
        >
          <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="product-art-btn"
          onClick={() => onOpen(product)}
          aria-label={`مشاهده جزئیات ${product.title}`}
        >
          <img src={product.image} alt={product.title} loading="lazy" decoding="async" />
        </button>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-title">
          <button type="button" onClick={() => onOpen(product)}>
            {product.title}
          </button>
        </h3>

        <div className="product-meta">
          <span className="rating" aria-label={`امتیاز ${faNum(product.rating)} از ۵`}>
            <Star size={14} fill="currentColor" aria-hidden="true" />
            {faNum(product.rating)}
          </span>
          <span className="reviews">({faNum(product.reviews)} دیدگاه)</span>
          {!isDeal && discount > 0 && (
            <span className="discount-chip">{faNum(discount)}٪</span>
          )}
        </div>

        <div className="price-row">
          <div className="price">
            {discount > 0 && (
              <span className="old-price">{faNum(product.oldPrice)}</span>
            )}
            <span className="current-price">
              {faNum(product.price)}
              <small>تومان</small>
            </span>
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => onAdd(product.id, 1)}
            aria-label={`افزودن ${product.title} به سبد خرید`}
            title="افزودن به سبد خرید"
          >
            <Plus size={19} aria-hidden="true" />
          </button>
        </div>

        {isDeal && stockPercent != null && (
          <div className="stock">
            <div className="stock-text">فقط {faNum(product.stock)} عدد باقی مانده</div>
            <div
              className="stock-bar"
              role="progressbar"
              aria-label="موجودی باقی‌مانده"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stockPercent}
            >
              <span className="stock-fill" style={{ width: `${stockPercent}%` }} />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
