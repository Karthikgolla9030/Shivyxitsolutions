import { useState } from 'react';

export function FaqAccordion({ items }) {
  const [openIndices, setOpenIndices] = useState(() => new Set([0]));

  const toggleIndex = (idx) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div
      data-component-id="accordion-group"
      data-component-type="accordion"
      data-component-variant="group"
      data-animate="stagger-group"
      className="flex flex-col gap-gutter-sm"
    >
      {items.map((item, idx) => {
        const isOpen = openIndices.has(idx);
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-trigger-${idx}`;

        return (
          <div
            key={item.question}
            data-animate="stagger-item"
            className={`rounded border border-border-subtle transition-colors duration-surface-enter ease-surface-enter ${
              isOpen ? 'bg-ice-container' : 'bg-light-surface hover:border-brand-blue'
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleIndex(idx)}
              className="w-full flex items-center justify-between gap-gutter-sm lg:gap-gutter-md px-gutter-md lg:px-gutter-lg py-gutter-md text-left cursor-pointer font-title text-title-md text-corporate-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
            >
              <span>{item.question}</span>
              <span
                className={`material-symbols-outlined text-light-primary text-title-lg shrink-0 transition-transform duration-surface-enter ease-surface-enter ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-surface-enter ease-surface-enter ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-gutter-md lg:px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-border-subtle">
                  <p className="font-body text-body-sm lg:text-body-md text-slate-body">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
