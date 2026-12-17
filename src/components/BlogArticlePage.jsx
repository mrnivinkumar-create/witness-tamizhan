import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogArticles';

export default function BlogArticlePage({ article, onBackToJournal, onOpenArticle }) {
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    setHeroImgError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id]);

  const relatedArticles = BLOG_ARTICLES.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <article className="wt-article-page" aria-labelledby="article-page-title">
      <div className="wt-article-hero">
        {!heroImgError && (
          <img
            src={article.image}
            alt={article.imageAlt}
            className="wt-article-hero-image"
            style={{ objectPosition: article.imagePosition || 'center center' }}
            width={1200}
            height={750}
            loading="eager"
            decoding="async"
            onError={() => setHeroImgError(true)}
          />
        )}
        <div className="wt-article-hero-overlay" aria-hidden="true" />

        <div className="wt-blog-container wt-article-hero-inner">
          <button
            type="button"
            className="wt-article-back-btn"
            onClick={onBackToJournal}
          >
            <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
            <span>BACK TO THE FITNESS JOURNAL</span>
          </button>

          <span className="wt-blog-badge wt-article-badge">{article.category}</span>

          <h1 className="wt-article-title" id="article-page-title">
            {article.title}
          </h1>

          <div className="wt-article-meta-bar">
            <span className="wt-article-meta-item">
              <User size={15} strokeWidth={2} aria-hidden="true" />
              <span>{article.author}</span>
            </span>
            <span className="wt-article-meta-item">
              <Calendar size={15} strokeWidth={2} aria-hidden="true" />
              <time dateTime={article.date}>{article.date}</time>
            </span>
            <span className="wt-article-meta-item">
              <Clock size={15} strokeWidth={2} aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="wt-blog-container wt-article-layout">
        <div className="wt-article-body">
          <p className="wt-article-lead">{article.excerpt}</p>

          {article.sections.map((section) => (
            <section key={section.heading} className="wt-article-block">
              <h2 className="wt-article-subheading">{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="wt-article-paragraph">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="wt-article-sidebar" aria-label="Key takeaways">
          <div className="wt-article-takeaways">
            <h2 className="wt-article-sidebar-title">KEY TAKEAWAYS</h2>
            <ul className="wt-article-takeaway-list">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="wt-article-takeaway-item">
                  <CheckCircle2
                    size={18}
                    strokeWidth={2.2}
                    className="wt-article-check-icon"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="wt-article-related" aria-label="More from the journal">
        <div className="wt-blog-container">
          <div className="wt-article-related-head">
            <span className="wt-blog-kicker">KEEP READING</span>
            <h2 className="wt-article-related-title">MORE FROM THE JOURNAL</h2>
          </div>

          <div className="wt-article-related-grid">
            {relatedArticles.map((item) => (
              <a
                key={item.id}
                href={`/blog/${item.id}`}
                className="wt-article-related-card"
                onClick={(event) => onOpenArticle(event, item.id)}
              >
                <span className="wt-blog-badge">{item.category}</span>
                <h3>{item.title}</h3>
                <span className="wt-article-related-date">{item.date}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
