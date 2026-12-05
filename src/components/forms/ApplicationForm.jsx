import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_ROLES } from '../../data/careersData';
import { CONTACT_EMAIL } from '../../data/navigationData';
import { submitRoleApplication } from '../../services/formService';
import { buildApplicationMailto, INPUT_LIMITS, validateApplicationForm } from '../../utils/validation';
import { Button } from '../common/Button';

export function ApplicationForm({ role, activeRoleKey, onRoleSwitch, onBackToJd }) {
  const [submittedState, setSubmittedState] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    roleKey: activeRoleKey,
    experienceYears: '5–8 years',
    portfolioUrl: '',
    noticePeriod: '15–30 days',
    resumeFile: null,
    coverNote: '',
  });

  useEffect(() => {
    setFormValues((prev) => ({ ...prev, roleKey: activeRoleKey }));
  }, [activeRoleKey]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateApplicationForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await submitRoleApplication({
        ...formValues,
        requisitionId: role.req,
        roleTitle: role.title,
      });
      setSubmittedState({
        mode: result.mode,
        mailtoHref: buildApplicationMailto(formValues, role),
        applicantName: formValues.fullName,
        resumeName: formValues.resumeFile?.name,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : `Unable to submit application. Please email ${CONTACT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="application-form-view"
      className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle animate-view-enter"
    >
      <div className="max-w-3xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackToJd}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md lg:text-label-lg text-light-primary hover:text-corporate-navy cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Job Description</span>
          </button>
          <span
            id="form-req-badge"
            className="px-2.5 py-1 rounded bg-ice-surface border border-border-subtle font-mono text-mono-sm text-corporate-navy"
          >
            {role.req}
          </span>
        </div>

        <div className="bg-light-surface border border-border-subtle rounded-lg overflow-hidden">
          <div className="bg-ice-surface border-b border-border-subtle px-gutter-md lg:px-gutter-lg py-gutter-sm lg:py-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              Candidate Application Form
            </span>
            <h2
              id="form-role-title"
              className="font-headline text-title-lg lg:text-headline-md text-corporate-navy"
            >
              {role.title}
            </h2>
            <p className="font-body text-body-sm text-slate-body">
              Complete the details below. Our engineering leadership team reviews every application directly.
            </p>
          </div>

          <div className="p-gutter-md lg:p-gutter-xl">
            {!submittedState ? (
              <form
                id="application-form"
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-md"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="applicant-name"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      Full Name <span className="text-light-primary">*</span>
                    </label>
                    <input
                      id="applicant-name"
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
                      aria-describedby={errors.fullName ? 'applicant-name-error' : undefined}
                      placeholder="Enter your full name"
                      className={`form-input-corporate lg:py-3 ${errors.fullName ? 'form-input-error' : ''}`}
                    />
                    {errors.fullName && (
                      <p id="applicant-name-error" className="font-body text-body-sm text-light-error">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="applicant-email"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      Email Address <span className="text-light-primary">*</span>
                    </label>
                    <input
                      id="applicant-email"
                      type="email"
                      required
                      maxLength={INPUT_LIMITS.email}
                      autoComplete="email"
                      value={formValues.email}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'applicant-email-error' : undefined}
                      placeholder="name@domain.com"
                      className={`form-input-corporate lg:py-3 ${errors.email ? 'form-input-error' : ''}`}
                    />
                    {errors.email && (
                      <p id="applicant-email-error" className="font-body text-body-sm text-light-error">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="role-select"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      Position
                    </label>
                    <select
                      id="role-select"
                      value={formValues.roleKey}
                      onChange={(e) => onRoleSwitch(e.target.value)}
                      className="form-input-corporate pl-gutter-md pr-10 lg:py-3"
                    >
                      {Object.values(CAREER_ROLES).map((r) => (
                        <option key={r.key} value={r.key}>
                          {r.short}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="experience-years"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      Years of Experience
                    </label>
                    <select
                      id="experience-years"
                      value={formValues.experienceYears}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, experienceYears: e.target.value }))
                      }
                      className="form-input-corporate pl-gutter-md pr-10 lg:py-3"
                    >
                      <option value="3–5 years">3–5 years</option>
                      <option value="5–8 years">5–8 years</option>
                      <option value="8+ years">8+ years</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="portfolio-url"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      LinkedIn or GitHub URL
                    </label>
                    <input
                      id="portfolio-url"
                      type="url"
                      maxLength={INPUT_LIMITS.portfolioUrl}
                      autoComplete="url"
                      value={formValues.portfolioUrl}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, portfolioUrl: e.target.value }));
                        if (errors.portfolioUrl)
                          setErrors((prev) => ({ ...prev, portfolioUrl: '' }));
                      }}
                      aria-invalid={Boolean(errors.portfolioUrl)}
                      aria-describedby={errors.portfolioUrl ? 'portfolio-url-error' : undefined}
                      placeholder="https://linkedin.com/in/your-profile"
                      className={`form-input-corporate lg:py-3 ${errors.portfolioUrl ? 'form-input-error' : ''}`}
                    />
                    {errors.portfolioUrl && (
                      <p id="portfolio-url-error" className="font-body text-body-sm text-light-error">
                        {errors.portfolioUrl}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="notice-period"
                      className="font-label text-label-md text-corporate-navy"
                    >
                      Notice Period / Availability
                    </label>
                    <select
                      id="notice-period"
                      value={formValues.noticePeriod}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, noticePeriod: e.target.value }))
                      }
                      className="form-input-corporate pl-gutter-md pr-10 lg:py-3"
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="15–30 days">15–30 days</option>
                      <option value="60+ days">60+ days</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="resume-upload"
                    className="font-label text-label-md text-corporate-navy"
                  >
                    Resume / CV (PDF or DOCX) <span className="text-light-primary">*</span>
                  </label>
                  <label
                    htmlFor="resume-upload"
                    className={`flex items-center justify-between gap-gutter-md rounded-lg border border-dashed bg-ice-surface px-gutter-md py-gutter-md cursor-pointer hover:border-brand-blue ${
                      errors.resumeFile ? 'border-light-error' : 'border-border-subtle'
                    }`}
                  >
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className="material-symbols-outlined text-brand-blue text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        upload_file
                      </span>
                      <span
                        id="resume-filename"
                        className="font-body text-body-sm text-slate-body truncate"
                      >
                        {formValues.resumeFile
                          ? formValues.resumeFile.name
                          : 'Attach your resume file (max 10 MB)'}
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-primary shrink-0">
                      Browse
                    </span>
                    <input
                      id="resume-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setFormValues((prev) => ({ ...prev, resumeFile: file }));
                        if (errors.resumeFile) setErrors((prev) => ({ ...prev, resumeFile: '' }));
                      }}
                    />
                  </label>
                  {errors.resumeFile && (
                    <p id="resume-upload-error" className="font-body text-body-sm text-light-error">
                      {errors.resumeFile}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="cover-note"
                    className="font-label text-label-md text-corporate-navy"
                  >
                    Technical Summary
                  </label>
                  <textarea
                    id="cover-note"
                    rows={4}
                    maxLength={INPUT_LIMITS.coverNote}
                    value={formValues.coverNote}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, coverNote: e.target.value }))
                    }
                    placeholder="Briefly describe a production system, architecture decision, or engineering outcome you led..."
                    className="form-input-corporate lg:py-3"
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-md bg-light-error-container border border-light-error p-gutter-md font-body text-body-sm text-light-on-error-container"
                  >
                    {submitError}
                  </div>
                )}

                <div className="pt-gutter-sm flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-gutter-sm sm:gap-gutter-md border-t border-border-subtle">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={onBackToJd}
                    className="w-full sm:w-auto"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto sm:px-gutter-xl"
                  >
                    <span>{isSubmitting ? 'Preparing Application...' : 'Submit Application'}</span>
                  </Button>
                </div>
              </form>
            ) : (
              <div
                id="application-success"
                role="status"
                className="flex flex-col gap-gutter-md py-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-success text-headline-md"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <h3 className="font-title text-title-lg text-corporate-navy">
                    {submittedState.mode === 'api'
                      ? 'Application Submitted'
                      : 'Application Prepared for Direct Submission'}
                  </h3>
                </div>
                {submittedState.mode === 'api' ? (
                  <p className="font-body text-body-md text-slate-body text-pretty">
                    Thank you, {submittedState.applicantName}. Your application for {role.title} ({role.req}) has been submitted. Our engineering leadership team will review your profile and respond within 3 business days.
                  </p>
                ) : (
                  <div className="flex flex-col gap-gutter-sm">
                    <p className="font-body text-body-md text-slate-body text-pretty">
                      Your application details for <strong>{role.title}</strong> ({role.req}) and resume (<strong>{submittedState.resumeName}</strong>) have been validated and prepared.
                    </p>
                    <p className="font-body text-body-sm text-slate-body text-pretty">
                      Because this static frontend does not have a recruitment backend connected yet, your file has not been automatically transmitted. Click below to open an email addressed to{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-light-primary font-label hover:underline"
                      >
                        {CONTACT_EMAIL}
                      </a>{' '}
                      and attach your resume file before sending.
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  {submittedState.mode !== 'api' && (
                    <a
                      href={submittedState.mailtoHref}
                      className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-corporate-navy"
                    >
                      Send via Email ({CONTACT_EMAIL})
                    </a>
                  )}
                  <Button type="button" variant="secondary" onClick={onBackToJd}>
                    Back to Job Description
                  </Button>
                  <Link
                    to="/careers"
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-border-subtle bg-light-surface text-corporate-navy font-label text-label-lg hover:border-brand-blue"
                  >
                    All Open Roles
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
