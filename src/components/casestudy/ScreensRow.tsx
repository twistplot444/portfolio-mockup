type Screen = {
  src: string;
  caption: string;
};

type ScreensRowProps = {
  screens: Screen[];
  project?: string;
};

export default function ScreensRow({ screens, project }: ScreensRowProps) {
  return (
    <div className="screens-row">
      {screens.map((screen) => (
        <figure className="screens-row__item" key={screen.caption}>
          <img src={screen.src} alt={project ? `${project} — ${screen.caption} screen` : `${screen.caption} screen`} loading="lazy" />
          <figcaption>{screen.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
