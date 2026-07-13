type TypeRow = {
  usage: string;
  family: string;
  sample: string;
  example: string;
  family_class: "type-sample--serif" | "type-sample--sans" | "type-sample--mono";
};

const ROWS: TypeRow[] = [
  {
    usage: "Display & headings",
    family: "Space Grotesk",
    sample: "Aa",
    example: "“Trade the market.”",
    family_class: "type-sample--serif",
  },
  {
    usage: "Body & interface",
    family: "Inter",
    sample: "Aa",
    example: "Institutional-grade execution, transparent fees.",
    family_class: "type-sample--sans",
  },
  {
    usage: "Numbers & data",
    family: "JetBrains Mono",
    sample: "12",
    example: "64,213.40 · +2.41% · $48.2B",
    family_class: "type-sample--mono",
  },
];

export default function MeridianTypeScale() {
  return (
    <div className="type-scale">
      <div className="type-scale__row type-scale__row--head">
        <span />
        <span>Usage</span>
        <span>Family</span>
        <span>In use</span>
      </div>
      {ROWS.map((row) => (
        <div className="type-scale__row" key={row.usage}>
          <span className={`type-sample ${row.family_class}`}>{row.sample}</span>
          <span className="type-scale__usage">{row.usage}</span>
          <span className="type-scale__family">{row.family}</span>
          <span className="type-scale__spec">{row.example}</span>
        </div>
      ))}
    </div>
  );
}
