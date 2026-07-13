type MetaItem = {
  label: string;
  value: string;
};

type CaseStudyHeroProps = {
  title: string;
  subtitle: string;
  meta: MetaItem[];
};

export default function CaseStudyHero({ title, subtitle, meta }: CaseStudyHeroProps) {
  return (
    <header className="cs-hero">
      <p className="cs-eyebrow">Case study</p>
      <h1 className="cs-hero__title">{title}</h1>
      <p className="cs-hero__subtitle">{subtitle}</p>
      <dl className="cs-hero__meta">
        {meta.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
