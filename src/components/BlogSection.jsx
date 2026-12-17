import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogArticles';
import BlogCard from './BlogCard';
import LineRevealText from './LineRevealText';

export default function BlogSection({ onOpenArticle, onNavigate }) {
  return (
    <section
      className="wt-blog-section"
      id="blog"
      aria-labelledby="fitness-journal-heading"
    >
      <div className="wt-blog-container">
        {typeof onNavigate === 'function' && (
          <a
            href="/"
            className="wt-page-back-link"
            onClick={(event) => onNavigate(event, 'home')}
          >
            <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>BACK TO HOME</span>
          </a>
        )}

        <header className="wt-blog-header">
          <span className="wt-blog-kicker">KNOWLEDGE IS POWER</span>

          <h1 className="wt-blog-heading" id="fitness-journal-heading">
            <LineRevealText
              lines={['THE FITNESS', 'JOURNAL.']}
              accentLineIndex={1}
            />
          </h1>

          <LineRevealText
            as="p"
            className="wt-blog-subtitle"
            lines={[
              'Training insights, nutrition tips and motivation',
              'to help you become stronger every day.',
            ]}
          />
        </header>

        <div className="wt-blog-grid">
          {BLOG_ARTICLES.map((article, index) => (
            <BlogCard
              key={article.id}
              article={article}
              index={index}
              onOpenArticle={onOpenArticle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
