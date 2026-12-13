type MetaItem = {
  label: string;
  value: string;
};

type CaseStudyHeroProps = {
  title: string;
  subtitle: string;
  meta: MetaItem[];
  liveUrl?: string;
  liveLabel?: string;
};

export default function CaseStudyHero({ title, subtitle, meta, liveUrl, liveLabel }: CaseStudyHeroProps) {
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
      {liveUrl && (
        <a
          href={liveUrl}
          className="pill pill--outline cs-hero__live"
          target="_blank"
          rel="noopener noreferrer"
        >
          {liveLabel ?? "Visit the website"} ↗
        </a>
      )}
    </header>
  );
}
