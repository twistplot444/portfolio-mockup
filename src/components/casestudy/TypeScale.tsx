type TypeRow = {
  usage: string;
  token: string;
  family: string;
  spec: string;
  sample: string;
  family_class: "type-sample--serif" | "type-sample--sans";
};

const ROWS: TypeRow[] = [
  { usage: "Editorial display", token: "display.xl", family: "Fraunces SemiBold", spec: "48/110 · -2%", sample: "Aa", family_class: "type-sample--serif" },
  { usage: "Section headline", token: "display.lg", family: "Fraunces SemiBold", spec: "32/110 · -2%", sample: "Aa", family_class: "type-sample--serif" },
  { usage: "Price", token: "price.lg", family: "Fraunces SemiBold", spec: "24/110 · -1%", sample: "£89", family_class: "type-sample--serif" },
  { usage: "Page heading", token: "heading.xl", family: "Geist SemiBold", spec: "22/125 · -1%", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Card title", token: "heading.lg", family: "Geist SemiBold", spec: "18/130 · -1%", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Primary body text", token: "body.lg", family: "Geist Regular", spec: "16/150", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Default body text", token: "body.md", family: "Geist Regular", spec: "14/150", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Field labels & meta", token: "label.md", family: "Geist Medium", spec: "13/140", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Small print, timestamps", token: "caption", family: "Geist Regular", spec: "12/140", sample: "Aa", family_class: "type-sample--sans" },
  { usage: "Section labels", token: "overline", family: "Geist SemiBold", spec: "11/140 · 8%", sample: "AA", family_class: "type-sample--sans" },
];

export default function TypeScale() {
  return (
    <div className="type-scale">
      <div className="type-scale__row type-scale__row--head">
        <span />
        <span>Usage</span>
        <span>Family</span>
        <span>Size / line / tracking</span>
      </div>
      {ROWS.map((row) => (
        <div className="type-scale__row" key={row.token}>
          <span className={`type-sample ${row.family_class}`}>{row.sample}</span>
          <span className="type-scale__usage">
            {row.usage}
            <code>{row.token}</code>
          </span>
          <span className="type-scale__family">{row.family}</span>
          <span className="type-scale__spec">{row.spec}</span>
        </div>
      ))}
    </div>
  );
}
