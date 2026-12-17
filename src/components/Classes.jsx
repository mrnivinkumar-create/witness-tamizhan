import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  Shield,
  Users,
  X,
} from 'lucide-react';
import LineRevealText from './LineRevealText';
import './Classes.css';

const CLASSES_DATA = [
  {
    id: 'strength-training',
    number: '01',
    title: 'STRENGTH TRAINING',
    description: 'Develop raw strength, power and muscular endurance.',
    image: '/images/classes/strength-training.jpg',
    imageAlt: 'Athlete lifting heavy barbell on a dark strength training floor',
    imagePosition: 'center 25%',
    duration: '60 – 75 MIN',
    level: 'ALL LEVELS',
    coachFocus: 'Barbell Technique & Progressive Overload',
    overview:
      'Built around foundational compound movements—squat, bench press, deadlift, and overhead press. Every session emphasizes bracing mechanics, clean bar path, and steady weekly load progression.',
    highlights: [
      'Structured warm-ups and mobility prep for heavy lifts',
      'Form checks on deadlifts, squats, and presses',
      'Progressive tracking to build measurable strength',
    ],
  },
  {
    id: 'bodybuilding',
    number: '02',
    title: 'BODYBUILDING',
    description: 'Focus on muscle growth, physique development and definition.',
    image: '/images/classes/bodybuilding.jpg',
    imageAlt: 'Muscular bodybuilder performing dumbbell hypertrophy training',
    imagePosition: 'center 20%',
    duration: '60 MIN',
    level: 'INTERMEDIATE',
    coachFocus: 'Hypertrophy, Symmetry & Mind-Muscle Connection',
    overview:
      'Targeted hypertrophy training combining heavy primary lifts with disciplined isolation sets to sculpt balanced shoulders, back thickness, chest, arms, and legs.',
    highlights: [
      'Controlled eccentric tempo and full range of motion',
      'Targeted split programming for balanced proportions',
      'High-effort working sets designed for lean muscle growth',
    ],
  },
  {
    id: 'functional-training',
    number: '03',
    title: 'FUNCTIONAL TRAINING',
    description: 'Improve mobility, balance, coordination and overall fitness.',
    image: '/images/classes/functional-training.jpg',
    imageAlt: 'Athlete pushing a weighted sled across dark gym turf',
    imagePosition: 'center center',
    duration: '50 MIN',
    level: 'ALL LEVELS',
    coachFocus: 'Turf Conditioning, Sleds & Athletic Stability',
    overview:
      'Dynamic multi-planar training utilizing sled pushes, kettlebells, battle ropes, and bodyweight control so your strength translates into speed, agility, and injury resilience.',
    highlights: [
      'Core stability and rotational power drills',
      'Sled drives, carries, and explosive kettlebell complexes',
      'Joint-friendly movement patterns for everyday athleticism',
    ],
  },
  {
    id: 'cardio-training',
    number: '04',
    title: 'CARDIO TRAINING',
    description: 'Build stamina, endurance and cardiovascular fitness.',
    image: '/images/classes/cardio-training.jpg',
    imageAlt: 'Athlete sprinting on an air bike in a dark gym environment',
    imagePosition: 'center 28%',
    duration: '45 MIN',
    level: 'HIGH INTENSITY',
    coachFocus: 'Interval Output & Aerobic Capacity',
    overview:
      'High-output conditioning rounds combining air bikes, rowers, and timed sprint intervals to raise your work capacity, burn stubborn fat, and sharpen recovery between lifting sets.',
    highlights: [
      'Heart-rate zone intervals tailored to your fitness base',
      'Low-impact ergometer and air-bike conditioning blocks',
      'Improved stamina for longer, harder training sessions',
    ],
  },
  {
    id: 'personal-training',
    number: '05',
    title: 'PERSONAL TRAINING',
    description: 'Get individual coaching and a workout plan based on your goals.',
    image: '/images/classes/personal-training.jpg',
    imageAlt: 'Personal fitness coach guiding an athlete during barbell training',
    imagePosition: 'center 22%',
    duration: '60 MIN (1-ON-1)',
    level: 'CUSTOMIZED',
    coachFocus: 'Dedicated 1-on-1 Coaching & Accountability',
    overview:
      'Work directly with a WITNESS TAMIZHAN coach who designs your training split, corrects every rep in real time, adjusts weights weekly, and keeps you accountable from day one.',
    highlights: [
      'Custom training block built around your body and schedule',
      'Real-time biomechanical cues and injury-safe spotting',
      'Weekly check-ins and nutrition habit guidance',
    ],
  },
  {
    id: 'group-training',
    number: '06',
    title: 'GROUP TRAINING',
    description: 'Experience motivating workouts and train together.',
    image: '/images/classes/group-training.jpg',
    imageAlt: 'Small group of athletes training together in a dark modern gym',
    imagePosition: 'center 30%',
    duration: '50 MIN',
    level: 'COMMUNITY BATCH',
    coachFocus: 'High-Energy Small-Group Coaching',
    overview:
      'Train alongside focused members in coach-led small batches. Shared intensity, structured station circuits, and supportive accountability push you further than training alone.',
    highlights: [
      'Coach-supervised small groups for proper form',
      'Structured strength and conditioning circuit formats',
      'Morning and evening community batches',
    ],
  },
];

function ClassCard({ item, index, onSelect }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className="wt-classes-card"
      style={{ '--wt-classes-delay': `${0.08 * (index + 1)}s` }}
    >
      <button
        type="button"
        className="wt-classes-card-trigger"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.title}`}
      >
        <div className="wt-classes-card-media" aria-hidden="true">
          {!imgError ? (
            <img
              src={item.image}
              alt={item.imageAlt}
              className="wt-classes-card-img"
              style={{ objectPosition: item.imagePosition }}
              loading="eager"
              decoding="async"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="wt-classes-card-fallback">
              <Dumbbell size={32} strokeWidth={1.8} />
            </div>
          )}
          <div className="wt-classes-card-overlay" />
        </div>

        <div className="wt-classes-card-top">
          <span className="wt-classes-card-number">{item.number}</span>
        </div>

        <div className="wt-classes-card-content">
          <h3 className="wt-classes-card-title">{item.title}</h3>
          <p className="wt-classes-card-desc">{item.description}</p>
          <span className="wt-classes-card-link">
            <span>EXPLORE CLASS</span>
            <ArrowRight
              size={18}
              strokeWidth={2.5}
              className="wt-classes-card-arrow"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </article>
  );
}

export default function Classes({ onNavigate }) {
  const sectionRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeClass, setActiveClass] = useState(null);
  const [modalImgError, setModalImgError] = useState(false);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!activeClass) return undefined;

    setModalImgError(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveClass(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeClass]);

  const handleJoinClass = (event, targetId) => {
    setActiveClass(null);
    if (typeof onNavigate === 'function') {
      onNavigate(event, targetId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="classes"
      className={`wt-classes-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="wt-classes-heading"
    >
      <div className="wt-classes-container">
        <a
          href="/"
          className="wt-page-back-link"
          onClick={(event) => onNavigate(event, 'home')}
        >
          <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>BACK TO HOME</span>
        </a>

        {/* Section Heading */}
        <header className="wt-classes-header">
          <span className="wt-classes-eyebrow">TRAIN WITH PURPOSE</span>

          <h1 className="wt-classes-heading" id="wt-classes-heading">
            <LineRevealText
              lines={['BUILT THROUGH', 'DISCIPLINE.']}
              accentLineIndex={1}
            />
          </h1>

          <LineRevealText
            as="p"
            className="wt-classes-subtitle"
            lines={[
              'Every workout has a purpose.',
              'Discover the training programs designed to build strength, confidence and performance.',
            ]}
          />
        </header>

        {/* 3x2 Desktop Grid */}
        <div className="wt-classes-grid">
          {CLASSES_DATA.map((item, index) => (
            <ClassCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setActiveClass}
            />
          ))}
        </div>
      </div>

      {/* Detailed Class Information Modal */}
      {activeClass && (
        <div
          className="wt-classes-modal-backdrop"
          onClick={() => setActiveClass(null)}
        >
          <div
            className="wt-classes-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wt-classes-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="wt-classes-modal-media">
              {!modalImgError ? (
                <img
                  src={activeClass.image}
                  alt={activeClass.imageAlt}
                  className="wt-classes-modal-img"
                  style={{ objectPosition: activeClass.imagePosition }}
                  onError={() => setModalImgError(true)}
                />
              ) : (
                <div className="wt-classes-card-fallback">
                  <Dumbbell size={36} strokeWidth={1.8} />
                </div>
              )}
              <div className="wt-classes-modal-img-overlay" aria-hidden="true" />
              <span className="wt-classes-modal-num">{activeClass.number}</span>

              <button
                ref={closeBtnRef}
                type="button"
                className="wt-classes-modal-close"
                onClick={() => setActiveClass(null)}
                aria-label="Close class details"
              >
                <X size={20} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            <div className="wt-classes-modal-body">
              <div className="wt-classes-modal-pills">
                <span className="wt-classes-pill">
                  <Clock size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>{activeClass.duration}</span>
                </span>
                <span className="wt-classes-pill">
                  <Flame size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>{activeClass.level}</span>
                </span>
                <span className="wt-classes-pill">
                  <Shield size={14} strokeWidth={2.2} aria-hidden="true" />
                  <span>{activeClass.coachFocus}</span>
                </span>
              </div>

              <h3
                id="wt-classes-modal-title"
                className="wt-classes-modal-title"
              >
                {activeClass.title}
              </h3>

              <p className="wt-classes-modal-overview">{activeClass.overview}</p>

              <ul className="wt-classes-modal-list">
                {activeClass.highlights.map((point) => (
                  <li key={point} className="wt-classes-modal-list-item">
                    <CheckCircle2
                      size={17}
                      strokeWidth={2.2}
                      className="wt-classes-modal-check"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="wt-classes-modal-actions">
                <a
                  href="/#contact"
                  className="wt-classes-join-btn"
                  onClick={(event) => handleJoinClass(event, 'contact')}
                >
                  <span>JOIN THIS CLASS</span>
                  <ArrowRight
                    size={18}
                    strokeWidth={2.5}
                    className="wt-classes-join-arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/membership"
                  className="wt-classes-secondary-btn"
                  onClick={(event) => handleJoinClass(event, 'membership')}
                >
                  <Users size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span>VIEW MEMBERSHIP PLANS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
