type TypeRow = {
  usage: string;
  preset: string;
  family: string;
  sample: string;
};

const ROWS: TypeRow[] = [
  { usage: "Editorial headline", preset: "Headings/Heading 1", family: "Poppins", sample: "Aa" },
  { usage: "Section heading", preset: "Headings/Heading 2", family: "Poppins", sample: "Aa" },
  { usage: "Card & sub-heading", preset: "Headings/Heading 3", family: "Poppins", sample: "Aa" },
  { usage: "Small heading", preset: "Headings/Heading 4", family: "Poppins", sample: "Aa" },
  { usage: "Intro / large body", preset: "Body/Body Large", family: "Poppins", sample: "Aa" },
  { usage: "Default body copy", preset: "Body/Body", family: "Poppins", sample: "Aa" },
  { usage: "Small print, captions", preset: "Body/Body Small", family: "Poppins", sample: "Aa" },
];

export default function WaveheadTypeScale() {
  return (
    <div className="type-scale">
      <div className="type-scale__row type-scale__row--head">
        <span />
        <span>Usage</span>
        <span>Family</span>
        <span>Text style preset</span>
      </div>
      {ROWS.map((row) => (
        <div className="type-scale__row" key={row.preset}>
          <span className="type-sample type-sample--sans">{row.sample}</span>
          <span className="type-scale__usage">{row.usage}</span>
          <span className="type-scale__family">{row.family}</span>
          <span className="type-scale__spec">
            <code>{row.preset}</code>
          </span>
        </div>
      ))}
    </div>
  );
}
