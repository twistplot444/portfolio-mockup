type Token = {
  name: string;
  hex: string;
  usage: string;
};

const TOKENS: Token[] = [
  { name: "Ink", hex: "#0A0E12", usage: "App background" },
  { name: "Slate", hex: "#12181F", usage: "Panel background" },
  { name: "Raised", hex: "#171F28", usage: "Cards, table rows" },
  { name: "Line", hex: "#1F2933", usage: "Borders, dividers" },
  { name: "Amber", hex: "#F5B544", usage: "Primary actions, brand" },
  { name: "Amber Hover", hex: "#FFC95E", usage: "Hover state" },
  { name: "Up", hex: "#4ADE80", usage: "Positive price movement" },
  { name: "Down", hex: "#F26D6D", usage: "Negative price movement" },
  { name: "Paper", hex: "#E8EDF2", usage: "Primary text" },
  { name: "Mist", hex: "#8A97A6", usage: "Secondary text" },
];

export default function MeridianColorTokens() {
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
