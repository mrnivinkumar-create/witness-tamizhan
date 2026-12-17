import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Crown,
  Dumbbell,
  Flame,
  X,
} from 'lucide-react';
import LineRevealText from './LineRevealText';
import './Membership.css';

const MEMBERSHIP_PLANS = [
  {
    id: 'basic',
    name: 'BASIC MEMBERSHIP',
    price: '₹999',
    period: 'MONTH',
    delay: '0.1s',
    featured: false,
    Icon: Dumbbell,
    features: [
      'Gym access',
      'Standard workout equipment',
      'Locker access',
      'General fitness guidance',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM MEMBERSHIP',
    price: '₹1,499',
    period: 'MONTH',
    delay: '0.25s',
    featured: true,
    badge: 'MOST POPULAR',
    Icon: Flame,
    features: [
      'Full gym access',
      'Personal workout guidance',
      'Fitness progress tracking',
      'Group workout sessions',
      'Priority support',
    ],
  },
  {
    id: 'elite',
    name: 'ELITE PERSONAL TRAINING',
    price: '₹2,499',
    period: 'MONTH',
    delay: '0.4s',
    featured: false,
    Icon: Crown,
    features: [
      'Full gym access',
      'Personal trainer guidance',
      'Customized workout plan',
      'Progress monitoring',
      'Dedicated fitness support',
    ],
  },
];

export default function Membership({ onNavigate }) {
  const sectionRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    goal: '',
  });
  const [submittedPlan, setSubmittedPlan] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedPlan) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPlan(null);
        setSubmittedPlan(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPlan]);

  const handleOpenEnquiry = (plan) => {
    setSubmittedPlan(null);
    setSelectedPlan(plan);
  };

  const handleCloseModal = () => {
    setSelectedPlan(null);
    setSubmittedPlan(null);
  };

  const handleSubmitEnquiry = (event) => {
    event.preventDefault();
    if (!selectedPlan) return;
    setSubmittedPlan({
      planName: selectedPlan.name,
      price: `${selectedPlan.price} / ${selectedPlan.period}`,
      applicant: formState.fullName.trim(),
    });
    setFormState({ fullName: '', phone: '', email: '', goal: '' });
  };

  const handleGoToContact = (event) => {
    handleCloseModal();
    if (typeof onNavigate === 'function') {
      onNavigate(event, 'contact');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="membership"
      className={`wt-membership-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="wt-membership-heading"
    >
      <div className="wt-membership-bg-glow" aria-hidden="true" />

      <div className="wt-membership-container">
        <a
          href="/"
          className="wt-page-back-link"
          onClick={(event) => onNavigate(event, 'home')}
        >
          <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>BACK TO HOME</span>
        </a>

        {/* Section Heading */}
        <header className="wt-membership-header">
          <span className="wt-membership-eyebrow">INVEST IN YOURSELF</span>

          <h1 className="wt-membership-heading" id="wt-membership-heading">
            <LineRevealText
              lines={['CHOOSE YOUR', 'STRENGTH.']}
              accentLineIndex={1}
            />
          </h1>

          <LineRevealText
            as="p"
            className="wt-membership-subtitle"
            lines={[
              'One goal. Different journeys.',
              'Find the membership that fits your fitness journey.',
            ]}
          />
        </header>

        {/* Three Membership Pricing Cards */}
        <div className="wt-membership-grid">
          {MEMBERSHIP_PLANS.map((plan) => {
            const { Icon } = plan;
            return (
              <article
                key={plan.id}
                className={`wt-membership-card ${
                  plan.featured ? 'wt-membership-card--featured' : ''
                }`}
                style={{ '--wt-card-delay': plan.delay }}
              >
                {plan.badge && (
                  <span className="wt-membership-popular-badge">
                    {plan.badge}
                  </span>
                )}

                <div className="wt-membership-card-top">
                  <div className="wt-membership-plan-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2.2} />
                  </div>
                  <h3 className="wt-membership-plan-name">{plan.name}</h3>
                </div>

                <div className="wt-membership-price-row">
                  <span className="wt-membership-price">{plan.price}</span>
                  <span className="wt-membership-period">
                    / {plan.period}
                  </span>
                </div>

                <div className="wt-membership-divider" aria-hidden="true" />

                <ul className="wt-membership-features">
                  {plan.features.map((feature) => (
                    <li key={feature} className="wt-membership-feature-item">
                      <span className="wt-membership-check" aria-hidden="true">
                        <Check size={15} strokeWidth={2.75} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="wt-membership-card-action">
                  <button
                    type="button"
                    className="wt-membership-join-btn"
                    onClick={() => handleOpenEnquiry(plan)}
                  >
                    <span>JOIN NOW</span>
                    <ArrowRight
                      size={18}
                      strokeWidth={2.4}
                      className="wt-membership-btn-arrow"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Membership Enquiry Modal */}
      {selectedPlan && (
        <div
          className="wt-membership-modal-backdrop"
          onClick={handleCloseModal}
        >
          <div
            className="wt-membership-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wt-membership-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="wt-membership-modal-header">
              <div>
                <span className="wt-membership-modal-tag">
                  {selectedPlan.name} &middot; {selectedPlan.price} /{' '}
                  {selectedPlan.period}
                </span>
                <h3
                  id="wt-membership-modal-title"
                  className="wt-membership-modal-title"
                >
                  MEMBERSHIP ENQUIRY
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="wt-membership-modal-close"
                onClick={handleCloseModal}
                aria-label="Close membership enquiry modal"
              >
                <X size={20} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            {submittedPlan ? (
              <div className="wt-membership-modal-success" role="status">
                <CheckCircle2
                  size={34}
                  strokeWidth={2}
                  className="wt-membership-success-icon"
                  aria-hidden="true"
                />
                <h4>ENQUIRY READY</h4>
                <p>
                  Thank you{submittedPlan.applicant ? `, ${submittedPlan.applicant}` : ''}. Your interest in{' '}
                  <strong>{submittedPlan.planName}</strong> ({submittedPlan.price})
                  has been noted.
                </p>
                <div className="wt-membership-modal-actions">
                  <a
                    href="#contact"
                    className="wt-membership-join-btn"
                    onClick={handleGoToContact}
                  >
                    <span>GO TO CONTACT</span>
                    <ArrowRight
                      size={17}
                      strokeWidth={2.4}
                      className="wt-membership-btn-arrow"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            ) : (
              <form
                className="wt-membership-modal-form"
                onSubmit={handleSubmitEnquiry}
              >
                <div className="wt-membership-field">
                  <label htmlFor="wt-m-name">Full Name</label>
                  <input
                    id="wt-m-name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Enter your full name"
                    value={formState.fullName}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        fullName: event.target.value,
                      }))
                    }
                  />
                </div>

                <div className="wt-membership-field-row">
                  <div className="wt-membership-field">
                    <label htmlFor="wt-m-phone">Phone Number</label>
                    <input
                      id="wt-m-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formState.phone}
                      onChange={(event) =>
                        setFormState((prev) => ({
                          ...prev,
                          phone: event.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="wt-membership-field">
                    <label htmlFor="wt-m-email">Email Address</label>
                    <input
                      id="wt-m-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(event) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: event.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="wt-membership-field">
                  <label htmlFor="wt-m-goal">Primary Goal (Optional)</label>
                  <input
                    id="wt-m-goal"
                    type="text"
                    placeholder="e.g. Strength, Muscle Gain, Fat Loss"
                    value={formState.goal}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        goal: event.target.value,
                      }))
                    }
                  />
                </div>

                <button type="submit" className="wt-membership-join-btn">
                  <span>CONFIRM ENQUIRY</span>
                  <ArrowRight
                    size={18}
                    strokeWidth={2.4}
                    className="wt-membership-btn-arrow"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="#contact"
                  className="wt-membership-contact-link"
                  onClick={handleGoToContact}
                >
                  Or scroll to Contact section &rarr;
                </a>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
