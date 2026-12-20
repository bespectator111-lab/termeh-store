import { ChevronLeft, Home } from 'lucide-react'
import { articles } from '../data.js'
import { faNum } from '../utils.js'
import ArticleRail from './MagazineRail.jsx'

/* صفحه‌ی هر موضوع مجله: فهرست مطالب همان موضوع */

export default function TopicPage({
  topic,
  onGoHome,
  onGoSection,
  onOpenArticle,
  onOpenTopic,
}) {
  const items = articles.filter((article) => article.topic === topic.id)

  return (
    <article className="topic-page">
      <section
        className="article-hero"
        style={{ '--article-tint': topic.tint }}
        aria-labelledby="topic-title"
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
            <span aria-current="page">{topic.title}</span>
          </nav>

          <div className="topic-hero-copy">
            <span className="article-tag">موضوع مجله</span>
            <h1 id="topic-title">{topic.title}</h1>
            <p className="article-excerpt">{topic.description}</p>
            <div className="article-meta">
              <span>
                {faNum(items.length)} مطلب در این موضوع
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section article-body-section">
        <div className="container">
          <div className="article-main">
            <ArticleRail
              items={items}
              activeTopicId={topic.id}
              onOpenArticle={onOpenArticle}
              onOpenTopic={onOpenTopic}
            />
          </div>
        </div>
      </section>
    </article>
  )
}
