type Token = {
  name: string;
  hex: string;
  usage: string;
};

const TOKENS: Token[] = [
  { name: "Background/Primary", hex: "#FFFFFF", usage: "Page background" },
  { name: "Background/Secondary", hex: "#F3F6F5", usage: "Cards, panels" },
  { name: "Background/Tertiary", hex: "#13261B", usage: "Footer surface" },
  { name: "Text/Primary", hex: "#13261B", usage: "Headlines, body copy" },
  { name: "Text/Secondary", hex: "#5E6B64", usage: "Supporting text" },
  { name: "Other/Border", hex: "#969696", usage: "Dividers, input borders" },
  { name: "Other/Button Hover", hex: "#A85613", usage: "Hover state accent" },
];

export default function WaveheadColorTokens() {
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
