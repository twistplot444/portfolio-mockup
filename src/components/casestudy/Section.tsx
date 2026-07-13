import type { ReactNode } from "react";

type SectionProps = {
  index: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
};

export default function Section({ index, title, intro, children }: SectionProps) {
  return (
    <section className="cs-section">
      <div className="cs-section__head">
        <p className="cs-eyebrow">{index}</p>
        <h2 className="cs-section__title">{title}</h2>
        {intro && <div className="cs-section__intro">{intro}</div>}
      </div>
      {children}
    </section>
  );
}
