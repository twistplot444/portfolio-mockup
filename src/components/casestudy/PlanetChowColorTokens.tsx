type Token = {
  name: string;
  hex: string;
  usage: string;
};

const TOKENS: Token[] = [
  { name: "Void", hex: "#0A0B0A", usage: "App background, deep space" },
  { name: "Panel", hex: "#14160F", usage: "Card and panel background" },
  { name: "Line", hex: "#232519", usage: "Borders, dividers" },
  { name: "Amber", hex: "#E8A33D", usage: "Festival, Awards & primary CTAs" },
  { name: "Amber Bright", hex: "#F5B95C", usage: "Hover state" },
  { name: "Mint", hex: "#5CF2B0", usage: "Certified & The Drop accent, trust signal" },
  { name: "Mint Bright", hex: "#7FF5C4", usage: "Hover state" },
  { name: "Paper", hex: "#F4EBD9", usage: "Primary text" },
  { name: "Mist", hex: "#A9A499", usage: "Secondary text" },
  { name: "Ink", hex: "#0A0B0A", usage: "Text on accent-filled buttons" },
];

export default function PlanetChowColorTokens() {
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
