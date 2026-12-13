import Section from "./Section";

type BriefSectionProps = {
  brief: string;
  constraints: string;
  answer: string;
};

/**
 * Opens a case study with the brief, the constraints it came with, and how
 * the design answered it, so the work can be judged against what was asked.
 */
export default function BriefSection({ brief, constraints, answer }: BriefSectionProps) {
  return (
    <Section index="The brief" title="What was asked, and how the design answered it">
      <div className="insight-grid">
        <div className="insight-card">
          <h3>The brief</h3>
          <p>{brief}</p>
        </div>
        <div className="insight-card">
          <h3>Constraints</h3>
          <p>{constraints}</p>
        </div>
        <div className="insight-card">
          <h3>How the design answered it</h3>
          <p>{answer}</p>
        </div>
      </div>
    </Section>
  );
}
