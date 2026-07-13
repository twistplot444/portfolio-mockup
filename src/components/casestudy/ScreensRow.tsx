type Screen = {
  src: string;
  caption: string;
};

type ScreensRowProps = {
  screens: Screen[];
};

export default function ScreensRow({ screens }: ScreensRowProps) {
  return (
    <div className="screens-row">
      {screens.map((screen) => (
        <figure className="screens-row__item" key={screen.caption}>
          <img src={screen.src} alt={`All Market — ${screen.caption} screen`} loading="lazy" />
          <figcaption>{screen.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
