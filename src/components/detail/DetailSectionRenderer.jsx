import { CapabilityGrid } from './CapabilityGrid';
import { ChecklistFocusSection } from './ChecklistFocusSection';
import { DeliverablesSection } from './DeliverablesSection';
import { IndustryChallengeSection } from './IndustryChallengeSection';
import { OutcomesSection } from './OutcomesSection';
import { OverviewSplitSection } from './OverviewSplitSection';
import { ProcessSection } from './ProcessSection';
import { RelatedLinksSection } from './RelatedLinksSection';
import { TechnologySection } from './TechnologySection';
import { UseCasesSection } from './UseCasesSection';
import { WorkflowArchitectureSection } from './WorkflowArchitectureSection';

const SECTION_REGISTRY = {
  overviewSplit: OverviewSplitSection,
  capabilities: CapabilityGrid,
  challenges: IndustryChallengeSection,
  workflow: WorkflowArchitectureSection,
  process: ProcessSection,
  useCases: UseCasesSection,
  focusList: ChecklistFocusSection,
  outcomes: OutcomesSection,
  deliverables: DeliverablesSection,
  technology: TechnologySection,
  relatedLinks: RelatedLinksSection,
};

/**
 * Dynamically renders an ordered list of configured sections for any detail topic,
 * alternating surfaces gracefully while letting each topic define unique composition.
 */
export function DetailSectionRenderer({ sections = [] }) {
  return (
    <>
      {sections.map((section, idx) => {
        const Component = SECTION_REGISTRY[section.type];
        if (!Component) return null;

        const { type, ...sectionProps } = section;
        const key = section.id || `${type}-${idx}`;

        return <Component key={key} {...sectionProps} />;
      })}
    </>
  );
}
