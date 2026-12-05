import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/common/Button';
import { ApplicationForm } from '../../components/forms/ApplicationForm';
import { JobDescriptionView } from '../../components/sections/JobDescriptionView';
import { CAREER_ROLES } from '../../data/careersData';
import { CONTACT_EMAIL } from '../../data/navigationData';

export function RoleApplicationPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedRoleKey = searchParams.get('role');
  const activeRoleKey = CAREER_ROLES[requestedRoleKey] ? requestedRoleKey : 'eng';
  const role = CAREER_ROLES[activeRoleKey];

  useDocumentMeta({
    title: `${role.title} — Careers — SHIVYX IT SOLUTIONS`,
    description: role.summary,
  });

  // Initial state MUST display the complete job description first; form appears only after clicking Apply.
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleRoleSwitch = (nextKey) => {
    if (!CAREER_ROLES[nextKey]) return;
    setSearchParams({ role: nextKey });
  };

  const openApplicationForm = () => {
    setShowApplicationForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeApplicationForm = () => {
    setShowApplicationForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="bg-ice-surface border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm flex flex-col gap-gutter-sm lg:gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-gutter-xs font-label text-label-md text-slate-body"
            >
              <Link to="/" className="hover:text-light-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/careers" className="hover:text-light-primary">
                Careers
              </Link>
              <span aria-hidden="true">/</span>
              <span id="role-req-breadcrumb" className="text-light-primary">
                {role.req}
              </span>
            </nav>
            <Link
              to="/careers"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md lg:text-label-lg text-light-primary hover:text-corporate-navy"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="lg:hidden">All Open Positions</span>
              <span className="hidden lg:inline">Back to All Open Positions</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-xs lg:gap-gutter-sm">
                <span
                  id="role-dept"
                  className="px-2 lg:px-2.5 py-0.5 lg:py-1 rounded bg-light-surface border border-border-subtle font-label text-label-md text-light-primary uppercase tracking-wider"
                >
                  {role.dept}
                </span>
                <span id="role-req-id" className="font-mono text-mono-sm text-slate-body tabular-nums">
                  {role.req}
                </span>
                <span className="hidden lg:inline font-mono text-mono-sm text-slate-body">
                  · {role.workModel}
                </span>
              </div>
              <h1
                id="role-title"
                className="font-display text-display-lg-mobile lg:text-display-lg text-corporate-navy text-balance"
              >
                {role.title}
              </h1>
              <p
                id="role-summary"
                className="font-body text-body-sm lg:text-body-lg text-slate-body max-w-prose text-pretty"
              >
                {role.summary}
              </p>
            </div>

            {!showApplicationForm && (
              <div className="lg:col-span-4 flex lg:justify-end gap-gutter-sm">
                <Button
                  id="hero-apply-btn"
                  type="button"
                  variant="primary"
                  fullWidthMobile
                  onClick={openApplicationForm}
                >
                  <span>Apply for This Position</span>
                </Button>
                <Button
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Application - ${role.req}`)}`}
                  variant="secondary"
                  className="hidden lg:inline-flex"
                >
                  <span>Email CV</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-light-surface border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 py-gutter-md grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg">
          <div className="hidden lg:flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-slate-body uppercase tracking-wider">
              Practice Area
            </span>
            <span id="meta-practice" className="font-title text-title-md text-corporate-navy">
              {role.practice}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm lg:text-label-md text-slate-body uppercase tracking-wider">
              Work Model
            </span>
            <span className="font-title text-title-md text-corporate-navy">Hybrid / Remote</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm lg:text-label-md text-slate-body uppercase tracking-wider">
              Experience Band
            </span>
            <span id="meta-exp" className="font-title text-title-md text-corporate-navy tabular-nums">
              {role.exp}
            </span>
          </div>
          <div className="hidden lg:flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-slate-body uppercase tracking-wider">
              Hiring Team
            </span>
            <span className="font-title text-title-md text-corporate-navy">
              Engineering Leadership
            </span>
          </div>
        </div>
      </section>

      {!showApplicationForm ? (
        <JobDescriptionView
          role={role}
          activeRoleKey={activeRoleKey}
          onRoleSwitch={handleRoleSwitch}
        />
      ) : (
        <ApplicationForm
          role={role}
          activeRoleKey={activeRoleKey}
          onRoleSwitch={handleRoleSwitch}
          onBackToJd={closeApplicationForm}
        />
      )}
    </>
  );
}
