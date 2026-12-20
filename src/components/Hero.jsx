import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Headset,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { categories, heroSlides, products } from '../data.js'
import { categoryIcons } from '../icons.js'
import { faNum } from '../utils.js'

const trustItems = [
  {
    icon: Truck,
    title: 'ارسال سریع و مطمئن',
    text: 'تحویل اکسپرس در شهرهای بزرگ',
  },
  {
    icon: RotateCcw,
    title: '۷ روز ضمانت بازگشت',
    text: 'اگر راضی نبودی، مرجوع کن',
  },
  {
    icon: ShieldCheck,
    title: 'تضمین اصالت کالا',
    text: 'مستقیم از برند یا نمایندگی',
  },
  {
    icon: Headset,
    title: 'پشتیبانی ۷ روز هفته',
    text: 'هر روز، از ۹ صبح تا ۹ شب',
  },
]

function TrustBar() {
  return (
    <div className="trust-bar" aria-label="مزیت‌های خرید از ترمه">
      {trustItems.map(({ icon: Icon, title, text }) => (
        <div className="trust-item" key={title}>
          <span className="trust-icon">
            <Icon size={21} aria-hidden="true" />
          </span>
          <span className="trust-copy">
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Hero({ onSelectCategory }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = heroSlides.length

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % total)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused, total])

  const goNext = () => setIndex((current) => (current + 1) % total)
  const goPrev = () => setIndex((current) => (current - 1 + total) % total)

  return (
    <section className="hero-section" aria-label="پیشنهادهای ویژه ترمه">
      <div className="container hero-layout">
        <aside className="hero-side" aria-label="دسته‌بندی کالاها">
          <div className="hero-side-title">
            <span className="hero-side-mark" aria-hidden="true" />
            دسته‌بندی کالاها
          </div>
          <div className="hero-side-list">
            {categories.map((category) => {
              const Icon = categoryIcons[category.id]
              const count = products.filter((item) => item.category === category.id).length
              return (
                <button
                  key={category.id}
                  type="button"
                  className="hero-side-link"
                  onClick={() => onSelectCategory(category.id)}
                >
                  <span
                    className="hero-side-icon"
                    style={{ background: category.tint, color: category.accent }}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="hero-side-text">{category.title}</span>
                  <ChevronLeft size={15} className="chev" aria-hidden="true" />
                </button>
              )
            })}
          </div>
          <div className="hero-side-foot">
            <Truck size={16} aria-hidden="true" />
            <span>ارسال رایگان بالای ۲ میلیون تومان</span>
          </div>
        </aside>

        <div
          className="hero-carousel"
          role="region"
          aria-roledescription="اسلایدر"
          aria-label="پیشنهادهای ویژه"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="hero-slides">
            {heroSlides.map((slide, slideIndex) => {
              const active = slideIndex === index
              return (
                <article
                  key={slide.id}
                  className={`hero-slide theme-${slide.theme} ${active ? 'active' : ''}`}
                  aria-hidden={!active}
                >
                  <div className="hero-content">
                    <span className="hero-eyebrow">{slide.eyebrow}</span>
                    <h1 className="hero-title">
                      {slide.titleTop}
                      <em>{slide.titleAccent}</em>
                    </h1>
                    <p className="hero-desc">{slide.desc}</p>
                    <div className="hero-cta-row">
                      <button
                        type="button"
                        className="hero-cta"
                        onClick={() => onSelectCategory(slide.category)}
                        tabIndex={active ? 0 : -1}
                      >
                        {slide.cta}
                        <ArrowLeft size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="hero-note">
                      <ShieldCheck size={15} aria-hidden="true" />
                      {slide.note}
                    </p>
                  </div>

                  <div className="hero-visual" aria-hidden="true">
                    <span className="hero-blob" />
                    <span className="hero-ring" />
                    <div className="hero-card-main">
                      <img
                        src={slide.main.image}
                        alt=""
                        draggable="false"
                        loading={slideIndex === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                    <div className="hero-card-float">
                      <span className="hero-float-art">
                        <img src={slide.float.image} alt="" draggable="false" loading="lazy" />
                      </span>
                      <span className="hero-float-copy">
                        <strong>{slide.float.title}</strong>
                        <small>
                          {faNum(slide.float.price)}
                          <span> تومان</span>
                        </small>
                      </span>
                    </div>
                    <div className="hero-sticker">{slide.sticker}</div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="hero-dots" role="tablist" aria-label="انتخاب اسلاید">
            {heroSlides.map((slide, dotIndex) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                className={dotIndex === index ? 'active' : ''}
                aria-label={`اسلاید ${faNum(dotIndex + 1)}: ${slide.eyebrow}`}
                aria-selected={dotIndex === index}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>

          <div className="hero-arrows">
            <button type="button" onClick={goPrev} aria-label="اسلاید قبلی">
              <ChevronRight size={19} />
            </button>
            <button type="button" onClick={goNext} aria-label="اسلاید بعدی">
              <ChevronLeft size={19} />
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <TrustBar />
      </div>
    </section>
  )
}
