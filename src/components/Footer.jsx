import { useEffect, useState } from 'react'
import {
  ArrowUp,
  CheckCircle2,
  Headset,
  Heart,
  Home,
  Instagram,
  LayoutGrid,
  Linkedin,
  Mail,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Youtube,
} from 'lucide-react'
import { faNum } from '../utils.js'
import { Logo } from './Header.jsx'

/* ───────────────────────────── خبرنامه ───────────────────────────── */

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | done
  const [message, setMessage] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const clean = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setStatus('error')
      setMessage('ایمیل را درست وارد کن؛ مثلاً name@example.com')
      return
    }
    setStatus('done')
    setMessage('عضویت انجام شد! اولین خبر خوب به‌زودی برایت می‌رسد.')
    setEmail('')
  }

  return (
    <div className="newsletter">
      <div className="newsletter-copy">
        <span className="newsletter-icon" aria-hidden="true">
          <Mail size={22} />
        </span>
        <div>
          <h3 id="newsletter-title">از تخفیف‌ها زودتر باخبر شو</h3>
          <p>هفته‌ای یک ایمیل کوتاه؛ پیشنهادهای ویژه و خواندنی‌های تازه. بدون پیام اضافه.</p>
        </div>
      </div>

      {status === 'done' ? (
        <div className="newsletter-success" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : (
        <form className="newsletter-form" onSubmit={submit} noValidate>
          <div className="newsletter-field">
            <label htmlFor="newsletter-email" className="sr-only">
              ایمیل برای عضویت در خبرنامه
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status === 'error') {
                  setStatus('idle')
                  setMessage('')
                }
              }}
              placeholder="ایمیل خود را وارد کن"
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
              autoComplete="email"
              dir="ltr"
            />
            <button type="submit">
              عضویت
              <Send size={15} aria-hidden="true" />
            </button>
          </div>
          {status === 'error' && (
            <p id="newsletter-error" className="newsletter-error" role="alert">
              {message}
            </p>
          )}
        </form>
      )}
    </div>
  )
}

/* ───────────────────────────── پاورقی ───────────────────────────── */

const footerGroups = [
  {
    title: 'خرید از ترمه',
    links: [
      { label: 'پیشنهادهای شگفت‌انگیز', section: 'deals' },
      { label: 'پرفروش‌ترین‌ها', section: 'popular' },
      { label: 'برندهای محبوب', section: 'brands' },
      { label: 'مجله ترمه', section: 'magazine' },
    ],
  },
  {
    title: 'خدمات مشتریان',
    links: [
      { label: 'پیگیری سفارش', page: 'order-tracking' },
      { label: 'شرایط بازگشت کالا', page: 'returns' },
      { label: 'راهنمای پرداخت', page: 'payment' },
      { label: 'پرسش‌های متداول', page: 'faq' },
    ],
  },
  {
    title: 'با ترمه',
    links: [
      { label: 'درباره ترمه', page: 'about' },
      { label: 'تماس با ما', page: 'contact' },
      { label: 'فرصت‌های شغلی', page: 'careers' },
    ],
  },
  {
    title: 'راهنمای خرید',
    links: [
      { label: 'نحوه ثبت سفارش', page: 'ordering' },
      { label: 'روش‌های ارسال', page: 'shipping' },
      { label: 'ضمانت اصالت کالا', page: 'authenticity' },
      { label: 'حریم خصوصی', page: 'privacy' },
    ],
  },
]

export default function Footer({ onGoSection, onOpenPage }) {
  return (
    <>
      <section className="newsletter-section" aria-labelledby="newsletter-title">
        <div className="container">
          <Newsletter />
        </div>
      </section>

      <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>
              ترمه یک فروشگاه اینترنتی نمایشی است که با الهام از رنگ‌های طبیعت طراحی
              شده تا خرید آنلاین آرام‌تر، روشن‌تر و دلچسب‌تر باشد.
            </p>
            <div className="footer-contact">
              <Headset size={17} aria-hidden="true" />
              <span>پاسخگویی هر روز، از ۹ صبح تا ۹ شب</span>
            </div>
            <div className="footer-socials" aria-label="شبکه‌های اجتماعی ترمه">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="اینستاگرام">
                <Instagram size={17} />
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="تلگرام">
                <Send size={17} />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="لینکدین">
                <Linkedin size={17} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="یوتیوب">
                <Youtube size={17} />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-col" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() =>
                        link.section
                          ? onGoSection(link.section)
                          : onOpenPage(link.page)
                      }
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© ۱۴۰۵ ترمه. همه حقوق محفوظ است.</span>
          <span className="footer-bottom-note">
            <Sparkles size={14} aria-hidden="true" />
            نسخه نمایشی؛ فروش واقعی انجام نمی‌شود.
          </span>
        </div>
      </div>
      </footer>
    </>
  )
}

/* ─────────────────────── ناوبری پایین موبایل ─────────────────────── */

export function MobileBottomNav({
  cartCount,
  favoritesCount,
  onOpenCart,
  onOpenWishlist,
  onGoCategories,
}) {
  const focusSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.setTimeout(() => document.getElementById('search-input')?.focus(), 350)
  }

  return (
    <nav className="mobile-bottom-nav" aria-label="ناوبری سریع">
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Home size={20} aria-hidden="true" />
        <span>خانه</span>
      </button>
      <button type="button" onClick={onGoCategories}>
        <LayoutGrid size={20} aria-hidden="true" />
        <span>دسته‌بندی</span>
      </button>
      <button type="button" onClick={focusSearch}>
        <Search size={20} aria-hidden="true" />
        <span>جستجو</span>
      </button>
      <button type="button" onClick={onOpenWishlist} aria-label={`علاقه‌مندی‌ها، ${faNum(favoritesCount)} کالا`}>
        <span className="bottom-icon-wrap">
          <Heart size={20} aria-hidden="true" />
          {favoritesCount > 0 && <i className="bottom-badge">{faNum(favoritesCount)}</i>}
        </span>
        <span>علاقه‌مندی</span>
      </button>
      <button type="button" onClick={onOpenCart} aria-label={`سبد خرید، ${faNum(cartCount)} کالا`}>
        <span className="bottom-icon-wrap">
          <ShoppingBag size={20} aria-hidden="true" />
          {cartCount > 0 && <i className="bottom-badge">{faNum(cartCount)}</i>}
        </span>
        <span>سبد خرید</span>
      </button>
    </nav>
  )
}

/* ───────────────────────── بازگشت به بالا ───────────────────────── */

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="بازگشت به بالای صفحه"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={20} />
    </button>
  )
}

