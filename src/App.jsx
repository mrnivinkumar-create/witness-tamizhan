import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Membership from './components/Membership';
import Classes from './components/Classes';
import BlogSection from './components/BlogSection';
import BlogArticlePage from './components/BlogArticlePage';
import Footer from './components/Footer';
import { BLOG_ARTICLES } from './data/blogArticles';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/#about' },
  { id: 'membership', label: 'Membership', path: '/membership' },
  { id: 'classes', label: 'Classes', path: '/classes' },
  { id: 'blog', label: 'Blog', path: '/blog' },
  { id: 'contact', label: 'Contact', path: '/#contact' },
];

function resolveRouteFromLocation() {
  const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const hash = window.location.hash || '';

  if (path === '/membership') {
    return { page: 'membership', articleId: null, sectionId: null };
  }
  if (path === '/classes') {
    return { page: 'classes', articleId: null, sectionId: null };
  }
  if (path === '/blog') {
    return { page: 'blog', articleId: null, sectionId: null };
  }
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    if (BLOG_ARTICLES.some((article) => article.id === slug)) {
      return { page: 'article', articleId: slug, sectionId: null };
    }
    return { page: 'blog', articleId: null, sectionId: null };
  }

  // Backward compatibility for #blog/<slug> hashes
  if (hash.startsWith('#blog/')) {
    const slug = hash.slice('#blog/'.length);
    if (BLOG_ARTICLES.some((article) => article.id === slug)) {
      return { page: 'article', articleId: slug, sectionId: null };
    }
  }

  if (hash === '#about') {
    return { page: 'home', articleId: null, sectionId: 'about' };
  }
  if (hash === '#contact') {
    return { page: 'home', articleId: null, sectionId: 'contact' };
  }

  return { page: 'home', articleId: null, sectionId: null };
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [route, setRoute] = useState(resolveRouteFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveRouteFromLocation();
      setRoute(next);
      setIsMenuOpen(false);
      if (next.sectionId) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(next.sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (route.page === 'home' && route.sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(route.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [route.page, route.sectionId]);

  const handleNavigate = useCallback((event, targetId) => {
    if (event) event.preventDefault();
    setIsMenuOpen(false);

    if (targetId === 'membership' || targetId === 'classes' || targetId === 'blog') {
      const nextUrl = `/${targetId}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      setRoute({ page: targetId, articleId: null, sectionId: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetId === 'about' || targetId === 'contact') {
      const nextUrl = `/#${targetId}`;
      if (window.location.pathname !== '/' || window.location.hash !== `#${targetId}`) {
        window.history.pushState(null, '', nextUrl);
      }
      setRoute({ page: 'home', articleId: null, sectionId: targetId });
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }

    // Home -> top of homepage
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    setRoute({ page: 'home', articleId: null, sectionId: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenArticle = useCallback((event, articleId) => {
    if (event) event.preventDefault();
    setIsMenuOpen(false);
    const nextUrl = `/blog/${articleId}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    setRoute({ page: 'article', articleId, sectionId: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToJournal = useCallback(() => {
    window.history.pushState(null, '', '/blog');
    setRoute({ page: 'blog', articleId: null, sectionId: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeArticle =
    route.page === 'article' && route.articleId
      ? BLOG_ARTICLES.find((item) => item.id === route.articleId)
      : null;

  const activeNavKey =
    route.page === 'article'
      ? 'blog'
      : route.sectionId
      ? route.sectionId
      : route.page;

  return (
    <div className="wt-app">
      <Navbar
        navItems={NAV_ITEMS}
        activeRoute={activeNavKey}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onCloseMenu={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      <main key={`${route.page}-${route.articleId || ''}`} className="wt-page-shell">
        {route.page === 'membership' && (
          <Membership onNavigate={handleNavigate} />
        )}

        {route.page === 'classes' && (
          <Classes onNavigate={handleNavigate} />
        )}

        {route.page === 'blog' && (
          <BlogSection
            onOpenArticle={handleOpenArticle}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'article' && activeArticle && (
          <BlogArticlePage
            article={activeArticle}
            onBackToJournal={handleBackToJournal}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {route.page === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <About onNavigate={handleNavigate} />
            <Contact />
          </>
        )}
      </main>

      <Footer navItems={NAV_ITEMS} onNavigate={handleNavigate} />
    </div>
  );
}
