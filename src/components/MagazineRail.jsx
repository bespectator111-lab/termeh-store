import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft } from 'lucide-react'
import { articleTopics } from '../data.js'
import { faNum } from '../utils.js'

/* دکمه‌های موضوع‌های مجله؛ هر موضوع صفحه‌ی جدا دارد. */

export function TopicChips({ activeId = null, onOpenTopic }) {
  return (
    <div className="topic-chips" role="group" aria-label="موضوع‌های مجله ترمه">
      {articleTopics.map((topic) => {
        const active = topic.id === activeId
        return (
          <button
            key={topic.id}
            type="button"
            className={`topic-chip ${active ? 'active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => onOpenTopic(topic.id)}
          >
            <span
              className="topic-chip-dot"
              style={{ background: topic.accent }}
              aria-hidden="true"
            />
            <span>{topic.title}</span>
            <small>{faNum(topic.count)} مطلب</small>
          </button>
        )
      })}
    </div>
  )
}

/* ریل مطالب مجله با فلش‌های قبلی و بعدی. */

export default function ArticleRail({
  items,
  onOpenArticle,
  onOpenTopic,
  activeTopicId = null,
}) {
  const railRef = useRef(null)
  const [edges, setEdges] = useState({ prev: false, next: false })

  const updateEdges = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const offset = Math.abs(el.scrollLeft)
    setEdges({ prev: offset > 2, next: offset < max - 2 })
  }, [])

  useEffect(() => {
    updateEdges()
    const el = railRef.current
    if (!el) return undefined
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)
    window.addEventListener('resize', updateEdges)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateEdges)
    }
  }, [updateEdges, items.length])

  useEffect(() => {
    const el = railRef.current
    if (el) el.scrollTo({ left: 0 })
    updateEdges()
  }, [items, updateEdges])

  const scrollByCard = (direction) => {
    const el = railRef.current
    if (!el) return
    const card = el.querySelector('.mag-card')
    const step = (card ? card.offsetWidth : 300) + 14
    // در چیدمان راست‌به‌چپ، مطالب بعدی سمت چپ است.
    el.scrollBy({ left: direction === 'next' ? -step : step, behavior: 'smooth' })
  }

  return (
    <>
      <div className="mag-toolbar">
        <TopicChips activeId={activeTopicId} onOpenTopic={onOpenTopic} />
        <div className="rail-arrows">
          <button
            type="button"
            className="rail-arrow"
            onClick={() => scrollByCard('prev')}
            disabled={!edges.prev}
            aria-label="مطلب قبلی"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="rail-arrow"
            onClick={() => scrollByCard('next')}
            disabled={!edges.next}
            aria-label="مطلب بعدی"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mag-grid mag-rail" ref={railRef} onScroll={updateEdges}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="mag-card mag-card-btn"
            onClick={() => onOpenArticle(item.id)}
            aria-label={`خواندن مطلب ${item.title}`}
          >
            <span
              className="mag-art"
              style={{
                background: `radial-gradient(circle at 50% 45%, #ffffff 0%, ${item.tint} 82%)`,
              }}
            >
              <span className="mag-tag">{item.tag}</span>
              <img src={item.image} alt={item.alt} loading="lazy" />
            </span>
            <span className="mag-body">
              <strong className="mag-title">{item.title}</strong>
              <span className="mag-meta">
                <span>تحریریه ترمه</span>
                <span aria-hidden="true">·</span>
                <span>{item.readTime}</span>
              </span>
              <span className="mag-more">
                خواندن مطلب
                <ChevronLeft size={14} aria-hidden="true" />
              </span>
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
