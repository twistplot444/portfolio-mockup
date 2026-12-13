export type Token = {
  name: string;
  hex: string;
  usage: string;
};

export default function TokenList({ tokens }: { tokens: Token[] }) {
  return (
    <div className="color-tokens">
      {tokens.map((token) => (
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
