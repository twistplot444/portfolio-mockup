type Token = {
  name: string;
  hex: string;
  usage: string;
};

const TOKENS: Token[] = [
  { name: "--color-bg-canvas", hex: "#fafaf7", usage: "Screen background" },
  { name: "--color-bg-surface", hex: "#ffffff", usage: "Card / panel surface" },
  { name: "--color-bg-surface-sunken", hex: "#f4f3ef", usage: "Recessed surface, inputs" },
  { name: "--color-text-primary", hex: "#14130f", usage: "Headlines, body copy" },
  { name: "--color-text-secondary", hex: "#54524c", usage: "Supporting text" },
  { name: "--color-text-tertiary", hex: "#7a7770", usage: "Placeholder, disabled" },
  { name: "--color-action-primary", hex: "#1f6b42", usage: "Buttons, links, brand" },
  { name: "--color-border-default", hex: "#d4d2cb", usage: "Dividers, input borders" },
  { name: "--color-status-success", hex: "#2e7d52", usage: "Confirmations, in stock" },
  { name: "--color-verified", hex: "#2e6fa8", usage: "Verified vendor badge" },
  { name: "--color-discount", hex: "#b83a3a", usage: "Sale price, alerts" },
];

export default function ColorTokens() {
  return (
    <div className="color-tokens">
      {TOKENS.map((token) => (
        <div className="color-tokens__item" key={token.name}>
          <span className="color-tokens__swatch" style={{ backgroundColor: token.hex }} />
          <div className="color-tokens__meta">
            <code>{token.name}</code>
            <span className="color-tokens__usage">{token.usage}</span>
          </div>
          <span className="color-tokens__hex">{token.hex}</span>
        </div>
      ))}
    </div>
  );
}
