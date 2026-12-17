import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Dumbbell,
  Eye,
  Flame,
  Target,
  Users,
} from 'lucide-react';
import LineRevealText from './LineRevealText';
import './About.css';

const HIGHLIGHTS = [
  {
    id: 'strength',
    title: 'STRENGTH',
    description: 'Build physical power.',
    Icon: Dumbbell,
  },
  {
    id: 'discipline',
    title: 'DISCIPLINE',
    description: 'Stay focused every day.',
    Icon: Flame,
  },
  {
    id: 'community',
    title: 'COMMUNITY',
    description: 'Grow stronger together.',
    Icon: Users,
  },
];

export default function About({ onNavigate }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMembershipClick = (event) => {
    if (typeof onNavigate === 'function') {
      onNavigate(event, 'membership');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`wt-about-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="wt-about-heading"
    >
      <div className="wt-about-bg-glow" aria-hidden="true" />
      <div className="wt-about-streak" aria-hidden="true" />

      <div className="wt-about-container">
        <header className="wt-about-header">
          <span className="wt-about-eyebrow">GET TO KNOW US</span>
          <h2 className="wt-about-heading" id="wt-about-heading">
            <LineRevealText
              lines={['MORE THAN A GYM.', "IT'S A MINDSET."]}
              accentLineIndex={1}
            />
          </h2>
        </header>

        <div className="wt-about-split">
          <figure className="wt-about-media">
            {!imgError ? (
              <img
                src="/images/about-gym.jpg"
                alt="Dark industrial bodybuilding gym floor at Witness Tamizhan with racks, barbells, and dramatic lighting"
                className="wt-about-img"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className="wt-about-img-fallback"
                role="img"
                aria-label="Dark industrial bodybuilding gym environment"
              >
                <Dumbbell size={34} strokeWidth={1.8} aria-hidden="true" />
                <span>WITNESS TAMIZHAN TRAINING FLOOR</span>
              </div>
            )}

            <div className="wt-about-img-overlay" aria-hidden="true" />

            <div className="wt-about-media-caption">
              <span className="wt-about-badge">
                BUILT DIFFERENT. BUILT STRONGER.
              </span>
              <figcaption className="wt-about-caption-text">
                STRENGTH &bull; DISCIPLINE &bull; DEDICATION.
              </figcaption>
            </div>
          </figure>

          <div className="wt-about-content">
            <span className="wt-about-story-kicker">OUR STORY</span>
            <h3 className="wt-about-story-heading">
              <LineRevealText
                lines={['WHERE STRENGTH', 'MEETS CHARACTER.']}
                accentLineIndex={1}
              />
            </h3>

            <LineRevealText
              as="div"
              className="wt-about-description"
              lineClassName="wt-about-desc-line"
              lines={[
                'Witness Tamizhan is more than just a fitness destination.',
                'It is a community built on strength, discipline, dedication and transformation.',
                'We believe every individual has the potential to become stronger.',
                'Through consistent training, the right mindset and hard work, we help you push beyond your limits.',
              ]}
            />

            <div className="wt-about-cards">
              <article className="wt-about-card">
                <div className="wt-about-card-icon" aria-hidden="true">
                  <Target size={22} strokeWidth={2.2} />
                </div>
                <h4 className="wt-about-card-title">OUR MISSION</h4>
                <p className="wt-about-card-text">
                  To inspire and guide individuals towards a healthier, stronger
                  and more confident lifestyle through fitness and discipline.
                </p>
              </article>

              <article className="wt-about-card">
                <div className="wt-about-card-icon" aria-hidden="true">
                  <Eye size={22} strokeWidth={2.2} />
                </div>
                <h4 className="wt-about-card-title">OUR VISION</h4>
                <p className="wt-about-card-text">
                  To build a powerful fitness community where strength,
                  confidence and consistency become a way of life.
                </p>
              </article>
            </div>

            <div className="wt-about-cta-wrap">
              <a
                href="/membership"
                className="wt-about-cta"
                onClick={handleMembershipClick}
              >
                <span>START YOUR JOURNEY</span>
                <ArrowUpRight
                  size={19}
                  strokeWidth={2.5}
                  className="wt-about-cta-icon"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="wt-about-highlights" aria-label="Core pillars">
          {HIGHLIGHTS.map(({ id, title, description, Icon }) => (
            <div key={id} className="wt-about-highlight">
              <span className="wt-about-highlight-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={2.2} />
              </span>
              <div className="wt-about-highlight-body">
                <h4 className="wt-about-highlight-title">{title}</h4>
                <p className="wt-about-highlight-desc">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
