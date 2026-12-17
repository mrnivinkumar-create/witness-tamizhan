import React, { useState } from 'react';
import { ArrowRight, Calendar, Dumbbell } from 'lucide-react';

export default function BlogCard({ article, index, onOpenArticle }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className="wt-blog-card"
      style={{ '--card-delay': `${index * 90}ms` }}
    >
      <a
        href={`/blog/${article.id}`}
        className="wt-blog-image-link"
        onClick={(event) => onOpenArticle(event, article.id)}
        aria-label={`Read article: ${article.title}`}
      >
        <div className="wt-blog-media">
          {!imgError ? (
            <img
              src={article.image}
              alt={article.imageAlt}
              className="wt-blog-image"
              style={{ objectPosition: article.imagePosition || 'center center' }}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="wt-blog-image-fallback" role="img" aria-label={article.imageAlt}>
              <Dumbbell size={28} strokeWidth={1.8} aria-hidden="true" />
              <span>{article.imageAlt}</span>
            </div>
          )}
          <span className="wt-blog-badge">{article.category}</span>
          <div className="wt-blog-image-fade" aria-hidden="true" />
        </div>
      </a>

      <div className="wt-blog-card-body">
        <div className="wt-blog-meta">
          <Calendar size={14} strokeWidth={2} aria-hidden="true" />
          <time dateTime={article.date}>{article.date}</time>
          <span className="wt-blog-meta-sep" aria-hidden="true">&middot;</span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="wt-blog-card-title">
          <a
            href={`/blog/${article.id}`}
            onClick={(event) => onOpenArticle(event, article.id)}
          >
            {article.title}
          </a>
        </h3>

        <p className="wt-blog-card-excerpt">{article.excerpt}</p>

        <a
          href={`/blog/${article.id}`}
          className="wt-blog-readmore"
          onClick={(event) => onOpenArticle(event, article.id)}
        >
          <span>READ MORE</span>
          <ArrowRight
            size={16}
            strokeWidth={2.4}
            className="wt-blog-readmore-arrow"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
