import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Clock,
  Home,
  Sparkles,
} from 'lucide-react'
import { articles, categories } from '../data.js'
import { faNum } from '../utils.js'
import ArticleRail from './MagazineRail.jsx'

/* ─────────────── فلش‌های جابه‌جایی بین مطالب مجله ─────────────── */

export function ArticleNav({ articleId, onOpenArticle }) {
  const currentIndex = articles.findIndex((item) => item.id === articleId)
  if (currentIndex < 0) return null

  const previous = articles[(currentIndex - 1 + articles.length) % articles.length]
  const next = articles[(currentIndex + 1) % articles.length]

  return (
    <nav className="article-nav" aria-label="جابه‌جایی بین مطالب مجله">
      <button
        type="button"
        className="article-nav-btn"
        onClick={() => onOpenArticle(previous.id)}
        aria-label={`مطلب قبلی: ${previous.title}`}
      >
        <ArrowRight size={17} aria-hidden="true" />
        <span>
          <small>مطلب قبلی</small>
          <strong>{previous.title}</strong>
        </span>
      </button>

      <span className="article-nav-count">
        {faNum(currentIndex + 1)} از {faNum(articles.length)}
      </span>

      <button
        type="button"
        className="article-nav-btn is-next"
        onClick={() => onOpenArticle(next.id)}
        aria-label={`مطلب بعدی: ${next.title}`}
      >
        <span>
          <small>مطلب بعدی</small>
          <strong>{next.title}</strong>
        </span>
        <ArrowLeft size={17} aria-hidden="true" />
      </button>
    </nav>
  )
}

/* ───────────────────────────── صفحه مطلب ───────────────────────────── */

export default function ArticlePage({
  article,
  onGoHome,
  onGoSection,
  onOpenArticle,
  onOpenCategory,
  onOpenTopic,
}) {
  const related = article.relatedCategory
    ? categories.find((item) => item.id === article.relatedCategory)
    : null
  const others = articles.filter((item) => item.id !== article.id)

  return (
    <article className="article-page">
      <section
        className="article-hero"
        style={{ '--article-tint': article.tint }}
        aria-labelledby="article-title"
      >
        <div className="container">
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <button type="button" onClick={onGoHome}>
              <Home size={14} aria-hidden="true" />
              خانه
            </button>
            <ChevronLeft size={14} aria-hidden="true" />
            <button type="button" onClick={() => onGoSection('magazine')}>
              خواندنی‌های زندگی
            </button>
            <ChevronLeft size={14} aria-hidden="true" />
            <span aria-current="page">{article.tag}</span>
          </nav>

          <div className="article-hero-inner">
            <div className="article-hero-copy">
              <span className="article-tag">{article.tag}</span>
              <h1 id="article-title">{article.title}</h1>
              <p className="article-excerpt">{article.excerpt}</p>
              <div className="article-meta">
                <span>
                  <Clock size={14} aria-hidden="true" />
                  {article.readTime}
                </span>
                <span>تحریریه ترمه</span>
                <span>{article.date}</span>
              </div>
            </div>

            <div className="article-hero-art" aria-hidden="true">
              <span className="article-hero-ring" />
              <div className="article-hero-card">
                <img src={article.image} alt={article.alt} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section article-body-section">
        <div className="container">
          <div className="article-main">
            <ArticleNav articleId={article.id} onOpenArticle={onOpenArticle} />

            <p className="article-lead">{article.intro}</p>

            {article.sections.map((section, index) => (
              <section className="article-block" key={section.heading}>
                <h2>
                  <span className="article-block-num">{faNum(index + 1)}</span>
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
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

            {related && (
              <div className="article-cta">
                <div>
                  <span className="article-cta-eyebrow">
                    <Sparkles size={14} aria-hidden="true" />
                    کالاهای مرتبط
                  </span>
                  <strong>انتخابی از {related.title} برای این مطلب</strong>
                  <p>اگر دوست داری این راهنما را در عمل امتحان کنی، از این بخش شروع کن.</p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenCategory(related.id)}
                >
                  دیدن {related.title}
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section article-others-section" aria-labelledby="article-others-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                ادامه خواندن
              </span>
              <h2 id="article-others-title" className="section-title">
                مطالب دیگر خواندنی‌های زندگی
              </h2>
              <p className="section-sub">یکی از مطالب دیگر مجله ترمه را انتخاب کن.</p>
            </div>
            <button type="button" className="section-link" onClick={() => onGoSection('magazine')}>
              همه مطالب مجله
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
          </div>

          <ArticleRail
            items={others}
            onOpenArticle={onOpenArticle}
            onOpenTopic={onOpenTopic}
          />
        </div>
      </section>
    </article>
  )
}
