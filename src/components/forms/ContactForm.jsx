import { useState } from 'react';
import { CONTACT_EMAIL } from '../../data/navigationData';
import { submitContactEnquiry } from '../../services/formService';
import { buildContactMailto, INPUT_LIMITS, validateContactForm } from '../../utils/validation';
import { Button } from '../common/Button';

const SERVICE_OPTIONS = [
  'Software Development',
  'Web & Portal Development',
  'Mobile App Development',
  'Product Engineering',
  'Cloud & DevOps',
  'Data Analytics & BI',
  'AI & Automation',
  'Digital Marketing',
  'Legacy System Modernization',
];

const ENGAGEMENT_OPTIONS = [
  'Schedule a Discovery Call',
  'Request a Project Proposal',
  'Dedicated Engineering Team',
  'Technical Advisory',
];

export function ContactForm() {
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    company: '',
    service: SERVICE_OPTIONS[0],
    engagementType: ENGAGEMENT_OPTIONS[0],
    preferredDate: '',
    overview: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setConfirmation(null);

    const validationErrors = validateContactForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await submitContactEnquiry(formValues);
      setConfirmation({
        mode: result.mode,
        mailtoHref: buildContactMailto(formValues),
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : `Unable to submit enquiry. Please email ${CONTACT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs border-b border-border-subtle pb-gutter-md">
        <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
          Project Enquiry &amp; Consultation Request
        </h2>
        <p className="font-body text-body-sm text-slate-body">
          Complete the details below and an engineering lead will respond within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <label
          data-component-id="input-field-text"
          data-component-type="input-field"
          data-component-variant="text"
          className="flex flex-col gap-gutter-xs"
        >
          <span className="font-label text-label-md text-corporate-navy">
            Full name <span className="text-light-primary">*</span>
          </span>
          <input
            type="text"
            required
            maxLength={INPUT_LIMITS.fullName}
            autoComplete="name"
            value={formValues.fullName}
            onChange={(e) => {
              setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
            placeholder="Enter your full name"
            className={`form-input-corporate ${errors.fullName ? 'form-input-error' : ''}`}
          />
          {errors.fullName && (
            <span id="contact-name-error" className="font-body text-body-sm text-light-error">
              {errors.fullName}
            </span>
          )}
        </label>

        <label
          data-component-id="input-field-icon"
          data-component-type="input-field"
          data-component-variant="with-icon"
          className="flex flex-col gap-gutter-xs"
        >
          <span className="font-label text-label-md text-corporate-navy">
            Work email <span className="text-light-primary">*</span>
          </span>
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined text-light-outline text-title-md absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              mail
            </span>
            <input
              type="email"
              required
              inputMode="email"
              maxLength={INPUT_LIMITS.email}
              autoComplete="email"
              value={formValues.email}
              onChange={(e) => {
                setFormValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              placeholder="name@company.com"
              className={`form-input-corporate pl-10 ${errors.email ? 'form-input-error' : ''}`}
            />
          </div>
          {errors.email && (
            <span id="contact-email-error" className="font-body text-body-sm text-light-error">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-corporate-navy">
            Company / Organization
          </span>
          <input
            type="text"
            maxLength={INPUT_LIMITS.company}
            autoComplete="organization"
            value={formValues.company}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, company: e.target.value }))
            }
            placeholder="Your company name"
            className="form-input-corporate"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-corporate-navy">
            Service or Solution Interest
          </span>
          <select
            value={formValues.service}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, service: e.target.value }))
            }
            className="form-input-corporate"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-corporate-navy">
            Engagement Type
          </span>
          <select
            value={formValues.engagementType}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, engagementType: e.target.value }))
            }
            className="form-input-corporate"
          >
            {ENGAGEMENT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-corporate-navy">
            Preferred Consultation Date
          </span>
          <input
            type="date"
            value={formValues.preferredDate}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, preferredDate: e.target.value }))
            }
            className="form-input-corporate"
          />
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-corporate-navy">
          Project Overview &amp; Objectives
        </span>
        <textarea
          rows={4}
          maxLength={INPUT_LIMITS.overview}
          value={formValues.overview}
          onChange={(e) =>
            setFormValues((prev) => ({ ...prev, overview: e.target.value }))
          }
          placeholder="Share your business goals, target timeline, or existing system context..."
          className="form-input-corporate"
        />
      </label>

      {submitError && (
        <div
          role="alert"
          className="rounded-md bg-light-error-container border border-light-error p-gutter-md font-body text-body-sm text-light-on-error-container"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
        <span className="font-body text-body-sm text-slate-body">
          Confidentiality &amp; NDA available upon request.
        </span>
        <Button type="submit" variant="primary" fullWidthMobile disabled={isSubmitting}>
          <span>{isSubmitting ? 'Preparing Enquiry...' : 'Submit Enquiry'}</span>
        </Button>
      </div>

      {confirmation && (
        <div
          id="form-confirmation"
          role="status"
          className="rounded-md bg-ice-surface border border-brand-blue p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-success text-title-lg shrink-0"
              aria-hidden="true"
            >
              check_circle
            </span>
            <p className="font-body text-body-sm text-corporate-navy">
              {confirmation.mode === 'api'
                ? `Thank you. Your consultation request has been submitted to our engineering team at ${CONTACT_EMAIL}.`
                : `Thank you. Your consultation request has been validated and prepared for our engineering team at ${CONTACT_EMAIL}. Because no backend email API is currently connected to this static site, please click below to send your prepared enquiry via your email client.`}
            </p>
          </div>
          {confirmation.mode !== 'api' && (
            <div>
              <a
                href={confirmation.mailtoHref}
                className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-corporate-navy"
              >
                Send Prepared Email to {CONTACT_EMAIL}
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
