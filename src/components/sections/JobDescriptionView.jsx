import { CAREER_ROLES, INTERVIEW_STAGES, ROLE_BENEFITS } from '../../data/careersData';

export function JobDescriptionView({ role, activeRoleKey, onRoleSwitch }) {
  return (
    <section
      id="job-description-view"
      className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle animate-view-enter"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              About the Role &amp; Practice
            </h2>
            {role.aboutParagraphs.map((para) => (
              <p
                key={para}
                className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              Key Responsibilities
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-gutter-xs lg:gap-gutter-sm font-body text-body-sm lg:text-body-md text-slate-body marker:text-brand-blue">
              {role.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              Required Qualifications
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-gutter-xs lg:gap-gutter-sm font-body text-body-sm lg:text-body-md text-slate-body marker:text-brand-blue">
              {role.qualifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              Core Technology Stack
            </h2>
            <div className="flex flex-wrap gap-gutter-xs lg:gap-gutter-sm">
              {role.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-gutter-sm lg:px-gutter-md py-gutter-xs rounded-full bg-ice-surface border border-border-subtle font-mono text-mono-sm text-corporate-navy"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <h2 className="font-headline text-title-lg lg:text-headline-md text-corporate-navy">
              Hiring &amp; Interview Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xs md:gap-gutter-md items-stretch">
              {INTERVIEW_STAGES.map((st) => (
                <div
                  key={st.stage}
                  className="bg-light-surface border border-border-subtle rounded-lg p-gutter-md flex md:flex-col items-center md:items-start justify-between gap-gutter-xs h-full"
                >
                  <span className="hidden md:inline font-mono text-mono-sm text-light-primary">
                    {st.stage}
                  </span>
                  <h3 className="font-title text-title-md text-corporate-navy">
                    <span className="md:hidden">{st.mobileLabel}</span>
                    <span className="hidden md:inline">{st.title}</span>
                  </h3>
                  <span className="md:hidden font-mono text-mono-sm text-light-primary">
                    {st.duration}
                  </span>
                  <p className="hidden md:block font-body text-body-sm text-slate-body text-pretty">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-gutter-lg lg:sticky lg:top-28">
          <div className="bg-light-surface border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-md text-light-primary uppercase tracking-wider">
              What We Offer
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-slate-body">
              {ROLE_BENEFITS.map((b) => (
                <li key={b.text} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-brand-blue text-title-md shrink-0"
                    aria-hidden="true"
                  >
                    {b.icon}
                  </span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-light-surface border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <label
              htmlFor="jd-role-switcher"
              className="font-label text-label-md text-light-primary uppercase tracking-wider"
            >
              Switch Open Role
            </label>
            <select
              id="jd-role-switcher"
              aria-label="Switch open role"
              value={activeRoleKey}
              onChange={(e) => onRoleSwitch(e.target.value)}
              className="w-full rounded border border-border-subtle bg-light-surface pl-gutter-md pr-10 py-2.5 font-body text-body-sm text-corporate-navy focus:border-brand-blue focus:ring-brand-blue"
            >
              {Object.values(CAREER_ROLES).map((r) => (
                <option key={r.key} value={r.key}>
                  {r.short}
                </option>
              ))}
            </select>
          </div>
        </aside>
      </div>
    </section>
  );
}
