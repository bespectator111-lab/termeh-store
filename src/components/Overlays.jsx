import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  Heart,
  LogOut,
  Mail,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react'
import { categories } from '../data.js'
import { categoryIcons } from '../icons.js'
import {
  discountPercent,
  faDigits,
  faNum,
  toEnglishDigits,
} from '../utils.js'
import { Logo } from './Header.jsx'

function useEscape(handler) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') handler()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [handler])
}

/* ─────────────────────────── جزئیات محصول ─────────────────────────── */

export function ProductModal({
  product,
  onClose,
  onAdd,
  isFavorite,
  onToggleFavorite,
}) {
  const [qty, setQty] = useState(1)
  const closeRef = useRef(null)
  useEscape(onClose)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  const category = categories.find((item) => item.id === product.category)
  const CategoryIcon = categoryIcons[product.category]
  const discount = discountPercent(product.price, product.oldPrice)
  const description = `${product.tagline}. این کالا با تضمین اصالت از سوی ترمه عرضه می‌شود، پیش از ارسال کیفیت آن بررسی می‌شود و تا ۷ روز امکان بازگشت دارد.`

  return (
    <div
      className="overlay product-modal-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="pm-close"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
        >
          <X size={20} />
        </button>

        <div
          className="pm-art"
          style={{
            background: `radial-gradient(circle at 50% 45%, #ffffff 0%, ${category?.tint || '#f1ece2'} 82%)`,
          }}
        >
          {product.badge && <span className="pm-badge">{product.badge}</span>}
          <button
            type="button"
            className={`fav-btn pm-fav ${isFavorite ? 'active' : ''}`}
            onClick={() => onToggleFavorite(product.id)}
            aria-label={
              isFavorite
                ? 'حذف از علاقه‌مندی‌ها'
                : 'افزودن به علاقه‌مندی‌ها'
            }
            aria-pressed={isFavorite}
          >
            <Heart size={19} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
          <img src={product.image} alt={product.title} />
        </div>

        <div className="pm-info">
          <div className="pm-cat-row">
            <span
              className="pm-cat"
              style={{ background: category?.tint, color: category?.accent }}
            >
              <CategoryIcon size={14} aria-hidden="true" />
              {category?.title}
            </span>
            <span className="pm-brand">{product.brand}</span>
          </div>

          <h2 id="pm-title" className="pm-title">
            {product.title}
          </h2>
          <p className="pm-tagline">{product.tagline}</p>

          <div className="pm-rating">
            <span className="rating" aria-label={`امتیاز ${faNum(product.rating)} از ۵`}>
              <Star size={15} fill="currentColor" aria-hidden="true" />
              {faNum(product.rating)}
            </span>
            <span className="reviews">({faNum(product.reviews)} دیدگاه)</span>
            <span className="pm-stock">
              <CheckCircle2 size={15} aria-hidden="true" />
              موجود در انبار ترمه
            </span>
          </div>

          <p className="pm-desc">{description}</p>

          <div className="pm-buy">
            <div className="pm-price-row">
              <div className="pm-price">
                {discount > 0 && (
                  <span className="old-price">{faNum(product.oldPrice)} تومان</span>
                )}
                <span className="pm-current">
                  {faNum(product.price)}
                  <small>تومان</small>
                </span>
              </div>
              {discount > 0 && (
                <span className="discount-pill">{faNum(discount)}٪ تخفیف</span>
              )}
            </div>

            <div className="pm-actions">
              <div className="qty qty-lg" role="group" aria-label="تعداد">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  disabled={qty <= 1}
                  aria-label="کاهش تعداد"
                >
                  <Minus size={15} />
                </button>
                <span aria-live="polite">{faNum(qty)}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="افزایش تعداد"
                >
                  <Plus size={15} />
                </button>
              </div>
              <button
                type="button"
                className="btn-primary pm-add-btn"
                onClick={() => onAdd(product.id, qty, true)}
              >
                <ShoppingBag size={18} aria-hidden="true" />
                افزودن به سبد خرید
              </button>
            </div>
          </div>

          <div className="pm-trust">
            <span>
              <Truck size={17} aria-hidden="true" />
              ارسال سریع
            </span>
            <span>
              <ShieldCheck size={17} aria-hidden="true" />
              ضمانت اصالت
            </span>
            <span>
              <RotateCcw size={17} aria-hidden="true" />
              ۷ روز بازگشت
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────────── سبد خرید ───────────────────────────── */

const FREE_SHIPPING_LIMIT = 2000000

export function CartDrawer({
  items,
  onClose,
  onQtyChange,
  onRemove,
  onGoShop,
  onContinueShopping,
  onCheckout,
  subtotal,
  discountTotal,
  shipping,
  total,
}) {
  const [orderCode, setOrderCode] = useState(null)
  useEscape(onClose)

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const goodsTotal = subtotal - discountTotal
  const remaining = Math.max(0, FREE_SHIPPING_LIMIT - goodsTotal)
  const shipPercent = Math.min(100, Math.round((goodsTotal / FREE_SHIPPING_LIMIT) * 100))

  const handleCheckout = () => {
    const code = `TRM-${Math.floor(10000 + Math.random() * 90000)}`
    setOrderCode(code)
    onCheckout()
  }

  return (
    <div
      className="overlay drawer-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-head">
          <div>
            <h2 id="cart-title">{orderCode ? 'سفارش نمایشی' : 'سبد خرید شما'}</h2>
            {!orderCode && (
              <p>{count > 0 ? `${faNum(count)} کالا در سبد` : 'آماده انتخاب‌های خوب'}</p>
            )}
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="بستن سبد خرید">
            <X size={20} />
          </button>
        </div>

        {orderCode ? (
          <div className="cart-success">
            <span className="success-icon" aria-hidden="true">
              <CheckCircle2 size={42} />
            </span>
            <h3>سفارش نمایشی ثبت شد!</h3>
            <p className="success-code">
              شماره سفارش: <strong dir="ltr">{orderCode}</strong>
            </p>
            <p className="cart-success-note">
              این یک نسخه نمایشی است؛ پرداختی انجام نشد و سفارشی برای ارسال ثبت نشد.
              در فروشگاه واقعی، این‌جا به درگاه پرداخت منتقل می‌شدی.
            </p>
            <button type="button" className="btn-primary" onClick={onContinueShopping}>
              ادامه خرید
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">
              <ShoppingBag size={34} />
            </span>
            <h3>سبدت هنوز خالی است</h3>
            <p>از میان کالاهای منتخب ترمه انتخاب کن؛ بقیه‌اش را ما راحت می‌کنیم.</p>
            <button type="button" className="btn-primary" onClick={onGoShop}>
              شروع خرید
            </button>
          </div>
        ) : (
          <>
            <div className="cart-body">
              {items.map(({ product, qty }) => {
                const category = categories.find((item) => item.id === product.category)
                return (
                  <div className="cart-item" key={product.id}>
                    <span
                      className="cart-item-art"
                      style={{ background: category?.tint || '#f1ece2' }}
                    >
                      <img src={product.image} alt="" />
                    </span>
                    <div className="cart-item-info">
                      <p className="cart-item-title">{product.title}</p>
                      <span className="cart-item-brand">{product.brand}</span>
                      <div className="cart-item-bottom">
                        <div className="qty" role="group" aria-label={`تعداد ${product.title}`}>
                          <button
                            type="button"
                            onClick={() => onQtyChange(product.id, -1)}
                            aria-label="کاهش تعداد"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{faNum(qty)}</span>
                          <button
                            type="button"
                            onClick={() => onQtyChange(product.id, 1)}
                            aria-label="افزایش تعداد"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span className="cart-item-price">
                          {faNum(product.price * qty)}
                          <small> تومان</small>
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => onRemove(product.id)}
                      aria-label={`حذف ${product.title} از سبد خرید`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="cart-foot">
              <div className="ship-note">
                <Truck size={17} aria-hidden="true" />
                <div className="ship-note-body">
                  <strong>
                    {remaining === 0
                      ? 'ارسال این سفارش رایگان است.'
                      : `${faNum(remaining)} تومان تا ارسال رایگان مانده است.`}
                  </strong>
                  <div className="ship-bar" aria-hidden="true">
                    <span className="ship-fill" style={{ width: `${shipPercent}%` }} />
                  </div>
                </div>
              </div>

              <div className="sum-row">
                <span>جمع کالاها</span>
                <span>{faNum(subtotal)} تومان</span>
              </div>
              {discountTotal > 0 && (
                <div className="sum-row discount">
                  <span>تخفیف ترمه</span>
                  <span>− {faNum(discountTotal)} تومان</span>
                </div>
              )}
              <div className="sum-row">
                <span>هزینه ارسال</span>
                <span>{shipping === 0 ? 'رایگان' : `${faNum(shipping)} تومان`}</span>
              </div>
              <div className="sum-row total">
                <span>مبلغ قابل پرداخت</span>
                <span>{faNum(total)} تومان</span>
              </div>

              <button type="button" className="btn-primary checkout-btn" onClick={handleCheckout}>
                <CreditCard size={19} aria-hidden="true" />
                ثبت سفارش و پرداخت
              </button>
              <p className="cart-demo-note">
                نسخه نمایشی است؛ پرداخت واقعی انجام نمی‌شود.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

/* ─────────────────────────── ورود / ثبت‌نام ─────────────────────────── */

const DEMO_CODE = '1234'

export function AuthModal({ onClose, onLogin }) {
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const closeRef = useRef(null)
  const phoneRef = useRef(null)
  const codeRef = useRef(null)
  useEscape(onClose)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    if (step === 'code') codeRef.current?.focus()
    else phoneRef.current?.focus()
  }, [step])

  const digitsOfPhone = () => toEnglishDigits(phone).replace(/\D/g, '')

  const submitPhone = (event) => {
    event.preventDefault()
    const clean = digitsOfPhone()
    if (!/^09\d{9}$/.test(clean)) {
      setError('شماره موبایل را درست وارد کن؛ مثلاً ۰۹۱۲۳۴۵۶۷۸۹.')
      return
    }
    setError('')
    setPhone(clean)
    setStep('code')
  }

  const submitCode = (event) => {
    event.preventDefault()
    const clean = toEnglishDigits(code).replace(/\D/g, '')
    if (clean !== DEMO_CODE) {
      setError('کد واردشده درست نیست. برای نمایش، ۱۲۳۴ را وارد کن.')
      return
    }
    onLogin(digitsOfPhone())
  }

  const prettyPhone = faDigits(
    digitsOfPhone().replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3'),
  )

  return (
    <div
      className="overlay modal-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="auth-close"
          onClick={onClose}
          aria-label="بستن پنجره ورود"
        >
          <X size={19} />
        </button>

        <div className="auth-head">
          <Logo />
          <h2 id="auth-title">
            {step === 'phone' ? 'ورود یا ثبت‌نام در ترمه' : 'کد تأیید را وارد کن'}
          </h2>
          <p>
            {step === 'phone'
              ? 'خوش آمدی! شماره‌ات را وارد کن تا خریدهایت را پیگیری کنی.'
              : 'کد ۴ رقمی به شماره‌ات پیامک شد؛ برای نمایش، کد زیر را وارد کن.'}
          </p>
        </div>

        {step === 'phone' ? (
          <form className="auth-form" onSubmit={submitPhone} noValidate>
            <label htmlFor="auth-phone">شماره موبایل</label>
            <div className={`auth-input-wrap ${error ? 'has-error' : ''}`}>
              <Smartphone size={18} aria-hidden="true" />
              <input
                ref={phoneRef}
                id="auth-phone"
                type="tel"
                inputMode="tel"
                dir="ltr"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value)
                  if (error) setError('')
                }}
                placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'auth-error' : undefined}
                autoComplete="tel"
              />
            </div>
            {error && (
              <p id="auth-error" className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary auth-submit">
              دریافت کد تأیید
            </button>
            <p className="auth-demo">
              نسخه نمایشی است: هر شماره موبایل معتبری پذیرفته می‌شود و کد تأیید
              <strong> ۱۲۳۴ </strong>
              است.
            </p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={submitCode} noValidate>
            <div className="auth-phone-row">
              <span>
                کد به شماره <strong dir="ltr">{prettyPhone}</strong> فرستاده شد.
              </span>
              <button
                type="button"
                onClick={() => {
                  setStep('phone')
                  setCode('')
                  setError('')
                }}
              >
                ویرایش شماره
              </button>
            </div>
            <label htmlFor="auth-code">کد ۴ رقمی</label>
            <input
              ref={codeRef}
              id="auth-code"
              className={`auth-code-input ${error ? 'has-error' : ''}`}
              type="text"
              inputMode="numeric"
              maxLength={4}
              dir="ltr"
              value={code}
              onChange={(event) => {
                setCode(faDigits(toEnglishDigits(event.target.value).replace(/\D/g, '')).slice(0, 4))
                if (error) setError('')
              }}
              placeholder="----"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'auth-error' : undefined}
              autoComplete="one-time-code"
            />
            {error && (
              <p id="auth-error" className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary auth-submit">
              ورود به ترمه
            </button>
            <p className="auth-demo">
              کد نمایشی: <strong>۱۲۳۴</strong>
            </p>
          </form>
        )}

        <p className="auth-terms">
          با ورود، <span>قوانین استفاده</span> و <span>حریم خصوصی</span> ترمه را می‌پذیری.
        </p>
      </div>
    </div>
  )
}

/* ─────────────────────────── منوی موبایل ─────────────────────────── */

const mobileSections = [
  { id: 'deals', label: 'پیشنهاد شگفت‌انگیز امروز' },
  { id: 'popular', label: 'پرفروش‌ترین‌ها' },
  { id: 'brands', label: 'برندهای محبوب' },
  { id: 'magazine', label: 'مجله ترمه' },
]

const mobileInfoLinks = [
  { id: 'about', label: 'درباره ترمه' },
  { id: 'faq', label: 'پرسش‌های متداول' },
  { id: 'returns', label: 'شرایط بازگشت کالا' },
  { id: 'contact', label: 'تماس با ما' },
]

export function MobileDrawer({
  onClose,
  onSelectCategory,
  onGoSection,
  onOpenPage,
  onLoginClick,
  onLogout,
  user,
}) {
  useEscape(onClose)

  return (
    <div
      className="overlay drawer-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <aside className="mobile-drawer" role="dialog" aria-modal="true" aria-label="منوی موبایل">
        <div className="drawer-head">
          <Logo />
          <button type="button" className="drawer-close" onClick={onClose} aria-label="بستن منو">
            <X size={20} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          <div className="mobile-account">
            <span className="mobile-account-icon" aria-hidden="true">
              <User size={20} />
            </span>
            <div>
              <strong>{user ? 'کاربر ترمه' : 'به ترمه خوش آمدی'}</strong>
              <small>
                {user
                  ? faDigits(user.phone.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3'))
                  : 'برای پیگیری سفارش‌ها وارد شو'}
              </small>
            </div>
            {user ? (
              <button type="button" className="mobile-account-btn" onClick={onLogout}>
                <LogOut size={15} aria-hidden="true" />
                خروج
              </button>
            ) : (
              <button type="button" className="mobile-account-btn" onClick={onLoginClick}>
                ورود
              </button>
            )}
          </div>

          <div className="mobile-group">
            <span className="mobile-group-title">دسته‌بندی‌ها</span>
            {categories.map((category) => {
              const Icon = categoryIcons[category.id]
              return (
                <button
                  key={category.id}
                  type="button"
                  className="mobile-cat"
                  onClick={() => onSelectCategory(category.id)}
                >
                  <span
                    className="mobile-cat-icon"
                    style={{ background: category.tint, color: category.accent }}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span>{category.title}</span>
                  <ChevronLeft size={16} className="chev" aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <div className="mobile-group">
            <span className="mobile-group-title">ترمه</span>
            {mobileSections.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-link"
                onClick={() => onGoSection(item.id)}
              >
                {item.label}
                <ChevronLeft size={16} className="chev" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="mobile-group">
            <span className="mobile-group-title">خدمات و راهنما</span>
            {mobileInfoLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-link"
                onClick={() => onOpenPage(item.id)}
              >
                {item.label}
                <ChevronLeft size={16} className="chev" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="mobile-support">
            <Mail size={16} aria-hidden="true" />
            <span>
              پشتیبانی نمایشی: <span dir="ltr">hello@termeh.example</span>
            </span>
          </div>
        </div>
      </aside>
    </div>
  )
}

/* ───────────────────────────── پیام کوتاه ───────────────────────────── */

export function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className="toast" role="status" aria-live="polite" key={toast.id}>
      <CheckCircle2 size={19} aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  )
}
