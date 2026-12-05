export function SectionEyebrow({ label, centered = false }) {
  return (
    <div
      className={`flex items-center gap-gutter-sm ${
        centered ? 'lg:justify-center' : ''
      }`}
    >
      <span className="w-5 lg:w-6 h-0.5 bg-brand-blue shrink-0" aria-hidden="true" />
      <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
        {label}
      </span>
      {centered && (
        <span className="hidden lg:block w-6 h-0.5 bg-brand-blue shrink-0" aria-hidden="true" />
      )}
    </div>
  );
}
