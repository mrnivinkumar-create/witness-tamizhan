import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import LineRevealText from './LineRevealText';
import './Contact.css';

const SUBJECT_OPTIONS = [
  'Membership Enquiry',
  'Personal Training',
  'Classes',
  'General Enquiry',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^(?:\+?\d[\d\s\-()]{6,16}\d)$/;

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  subject: 'Membership Enquiry',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const n8nWebhookUrl = (
    import.meta.env.VITE_N8N_CONTACT_WEBHOOK_URL || ''
  ).trim();
  const gymAddress =
    (import.meta.env.VITE_GYM_ADDRESS || '').trim() || '[GYM ADDRESS]';
  const gymPhone =
    (import.meta.env.VITE_GYM_PHONE || '').trim() || '[GYM PHONE NUMBER]';
  const gymEmail =
    (import.meta.env.VITE_GYM_EMAIL || '').trim() || '[GYM EMAIL ADDRESS]';
  const gymHours =
    (import.meta.env.VITE_GYM_HOURS || '').trim() || '[GYM OPENING HOURS]';
  const mapsEmbedUrl = (
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || ''
  ).trim();

  const socialLinks = [
    {
      id: 'instagram',
      label: 'Instagram',
      href: (import.meta.env.VITE_SOCIAL_INSTAGRAM || '').trim() || '#contact',
      Icon: Instagram,
      configured: Boolean((import.meta.env.VITE_SOCIAL_INSTAGRAM || '').trim()),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: (import.meta.env.VITE_SOCIAL_FACEBOOK || '').trim() || '#contact',
      Icon: Facebook,
      configured: Boolean((import.meta.env.VITE_SOCIAL_FACEBOOK || '').trim()),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: (import.meta.env.VITE_SOCIAL_YOUTUBE || '').trim() || '#contact',
      Icon: Youtube,
      configured: Boolean((import.meta.env.VITE_SOCIAL_YOUTUBE || '').trim()),
    },
  ];

  const infoCards = [
    {
      id: 'location',
      label: 'LOCATION',
      value: gymAddress,
      Icon: MapPin,
      delay: '0.1s',
    },
    {
      id: 'phone',
      label: 'PHONE',
      value: gymPhone,
      Icon: Phone,
      delay: '0.2s',
    },
    {
      id: 'email',
      label: 'EMAIL',
      value: gymEmail,
      Icon: Mail,
      delay: '0.3s',
    },
    {
      id: 'hours',
      label: 'OPENING HOURS',
      value: gymHours,
      Icon: Clock,
      delay: '0.4s',
    },
  ];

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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const validateForm = () => {
    const errors = {};
    const nameTrimmed = formData.name.trim();
    const phoneTrimmed = formData.phone.trim();
    const emailTrimmed = formData.email.trim();
    const messageTrimmed = formData.message.trim();

    if (nameTrimmed.length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = phoneTrimmed.replace(/\D/g, '');
    if (
      !PHONE_REGEX.test(phoneTrimmed) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      errors.phone = 'Please enter a valid phone number (10–15 digits).';
    }

    if (!EMAIL_REGEX.test(emailTrimmed)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!SUBJECT_OPTIONS.includes(formData.subject)) {
      errors.subject = 'Please select an enquiry subject.';
    }

    if (messageTrimmed.length < 5) {
      errors.message = 'Please enter a brief message (at least 5 characters).';
    }

    return errors;
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    if (!n8nWebhookUrl) {
      setStatus({
        type: 'error',
        message:
          'Webhook endpoint is not configured. Set VITE_N8N_CONTACT_WEBHOOK_URL in your .env file to enable live message delivery.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
          source: 'WITNESS TAMIZHAN Website',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook responded with status ${response.status}`);
      }

      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setStatus({
        type: 'success',
        message:
          'Message sent successfully. Our WITNESS TAMIZHAN coaching team will reach out shortly.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now due to a network or webhook error. Please verify your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`wt-contact-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="wt-contact-heading"
    >
      <div className="wt-contact-bg-glow" aria-hidden="true" />

      <div className="wt-contact-container">
        {/* Section Heading */}
        <header className="wt-contact-header">
          <span className="wt-contact-eyebrow">LET&apos;S CONNECT</span>

          <h2 className="wt-contact-heading" id="wt-contact-heading">
            <LineRevealText
              lines={['YOUR JOURNEY', 'STARTS HERE.']}
              accentLineIndex={1}
            />
          </h2>

          <LineRevealText
            as="p"
            className="wt-contact-subtitle"
            lines={[
              'Have questions about membership, training or your fitness journey?',
              "Get in touch with our team. We're ready to help you get stronger.",
            ]}
          />
        </header>

        {/* Two-Column Contact Layout */}
        <div className="wt-contact-grid">
          {/* LEFT SIDE: CONTACT FORM */}
          <div className="wt-contact-form-panel">
            <h3 className="wt-contact-panel-heading">SEND US A MESSAGE</h3>

            <form
              className="wt-contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div
                className="wt-contact-field wt-contact-stagger"
                style={{ '--wt-contact-delay': '0.1s' }}
              >
                <label htmlFor="wt-contact-name">Full Name</label>
                <input
                  id="wt-contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  required
                />
                {fieldErrors.name && (
                  <span className="wt-contact-field-error" role="alert">
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="wt-contact-field-row">
                <div
                  className="wt-contact-field wt-contact-stagger"
                  style={{ '--wt-contact-delay': '0.18s' }}
                >
                  <label htmlFor="wt-contact-phone">Phone Number</label>
                  <input
                    id="wt-contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    required
                  />
                  {fieldErrors.phone && (
                    <span className="wt-contact-field-error" role="alert">
                      {fieldErrors.phone}
                    </span>
                  )}
                </div>

                <div
                  className="wt-contact-field wt-contact-stagger"
                  style={{ '--wt-contact-delay': '0.24s' }}
                >
                  <label htmlFor="wt-contact-email">Email Address</label>
                  <input
                    id="wt-contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    required
                  />
                  {fieldErrors.email && (
                    <span className="wt-contact-field-error" role="alert">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>
              </div>

              <div
                className="wt-contact-field wt-contact-stagger"
                style={{ '--wt-contact-delay': '0.3s' }}
              >
                <label htmlFor="wt-contact-subject">Subject</label>
                <select
                  id="wt-contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                >
                  {SUBJECT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {fieldErrors.subject && (
                  <span className="wt-contact-field-error" role="alert">
                    {fieldErrors.subject}
                  </span>
                )}
              </div>

              <div
                className="wt-contact-field wt-contact-stagger"
                style={{ '--wt-contact-delay': '0.36s' }}
              >
                <label htmlFor="wt-contact-message">Message</label>
                <textarea
                  id="wt-contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your fitness goals or question..."
                  value={formData.message}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  required
                />
                {fieldErrors.message && (
                  <span className="wt-contact-field-error" role="alert">
                    {fieldErrors.message}
                  </span>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`wt-contact-status wt-contact-status--${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} strokeWidth={2.2} aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div
                className="wt-contact-stagger"
                style={{ '--wt-contact-delay': '0.42s' }}
              >
                <button
                  type="submit"
                  className="wt-contact-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        size={18}
                        strokeWidth={2.4}
                        className="wt-contact-spinner"
                        aria-hidden="true"
                      />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <ArrowRight
                        size={18}
                        strokeWidth={2.5}
                        className="wt-contact-submit-arrow"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT SIDE: CONTACT INFORMATION, MAP & SOCIALS */}
          <div className="wt-contact-info-panel">
            <div className="wt-contact-info-grid">
              {infoCards.map(({ id, label, value, Icon, delay }) => (
                <article
                  key={id}
                  className="wt-contact-info-card"
                  style={{ '--wt-contact-delay': delay }}
                >
                  <div className="wt-contact-info-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={2.2} />
                  </div>
                  <div className="wt-contact-info-body">
                    <span className="wt-contact-info-label">{label}</span>
                    <p className="wt-contact-info-value">{value}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Google Maps Location Embed */}
            <div
              className="wt-contact-map-wrap wt-contact-stagger"
              style={{ '--wt-contact-delay': '0.46s' }}
            >
              {mapsEmbedUrl ? (
                <iframe
                  src={mapsEmbedUrl}
                  title="WITNESS TAMIZHAN Gym Location Map"
                  className="wt-contact-map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="wt-contact-map-placeholder">
                  <MapPin size={26} strokeWidth={2} aria-hidden="true" />
                  <span>
                    [GOOGLE MAPS EMBED &mdash; ADD ACTUAL GYM ADDRESS EMBED URL
                    IN VITE_GOOGLE_MAPS_EMBED_URL]
                  </span>
                </div>
              )}
            </div>

            {/* Social Media Links */}
            <div
              className="wt-contact-socials wt-contact-stagger"
              style={{ '--wt-contact-delay': '0.52s' }}
            >
              <span className="wt-contact-socials-label">FOLLOW US</span>
              <div className="wt-contact-socials-list">
                {socialLinks.map(({ id, label, href, Icon, configured }) => (
                  <a
                    key={id}
                    href={href}
                    target={configured ? '_blank' : undefined}
                    rel={configured ? 'noopener noreferrer' : undefined}
                    className="wt-contact-social-link"
                    aria-label={
                      configured
                        ? `WITNESS TAMIZHAN on ${label}`
                        : `${label} link placeholder`
                    }
                  >
                    <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
