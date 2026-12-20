import { ArrowLeft, ChevronLeft, Clock, Home, Sparkles } from 'lucide-react'
import { infoPages } from '../data.js'

/* صفحه‌های اطلاعاتی سایت (درباره ما، پرسش‌های متداول و ...) */

export default function InfoPage({ page, onGoHome, onOpenPage }) {
  const related = infoPages.filter(
    (item) => item.group === page.group && item.id !== page.id,
  )
  const ctaTarget = page.id === 'contact' ? 'faq' : 'contact'
  const ctaPage = infoPages.find((item) => item.id === ctaTarget)

  return (
    <article className="info-page">
      <section className="info-hero" aria-labelledby="info-title">
        <div className="container">
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <button type="button" onClick={onGoHome}>
              <Home size={14} aria-hidden="true" />
              خانه
            </button>
            <ChevronLeft size={14} aria-hidden="true" />
            <span>{page.group}</span>
            <ChevronLeft size={14} aria-hidden="true" />
            <span aria-current="page">{page.title}</span>
          </nav>

          <span className="article-tag">{page.group}</span>
          <h1 id="info-title">{page.title}</h1>
          <p className="info-intro">{page.intro}</p>
          {page.updated && (
            <div className="article-meta">
              <span>
                <Clock size={14} aria-hidden="true" />
                آخرین به‌روزرسانی: {page.updated}
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="section info-body-section">
        <div className="container">
          <div className="info-main">
            {page.sections.map((section) => (
              <section className="info-block" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="article-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {ctaPage && (
              <div className="article-cta">
                <div>
                  <span className="article-cta-eyebrow">
                    <Sparkles size={14} aria-hidden="true" />
                    نیاز به راهنمایی بیشتر؟
                  </span>
                  <strong>جواب سوالت را پیدا نکردی؟</strong>
                  <p>تیم پشتیبانی ترمه هر روز از ۹ صبح تا ۹ شب پاسخ می‌دهد.</p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenPage(ctaPage.id)}
                >
                  {ctaPage.title}
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section info-related" aria-labelledby="info-related-title">
          <div className="container">
            <div className="info-main">
              <div className="section-head">
                <div>
                  <span className="section-eyebrow">
                    <Sparkles size={14} aria-hidden="true" />
                    ادامه‌ی راهنما
                  </span>
                  <h2 id="info-related-title" className="section-title">
                    صفحه‌های مرتبط
                  </h2>
                </div>
              </div>
              <div className="info-links">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="info-link"
                    onClick={() => onOpenPage(item.id)}
                  >
                    <span>{item.title}</span>
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
