type DeviceMockupProps = {
  variant: "tablet" | "phone";
};

const GRADIENT_ID = "screenGradient";

function ScreenGradient() {
  return (
    <defs>
      <linearGradient id={GRADIENT_ID} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8fd6c1" />
        <stop offset="45%" stopColor="#3f8fb0" />
        <stop offset="100%" stopColor="#1b3b63" />
      </linearGradient>
    </defs>
  );
}

function TabletMockup() {
  return (
    <svg
      className="device-mockup device-mockup--tablet"
      viewBox="0 0 420 260"
      role="img"
      aria-label="Tablet device placeholder held by two hands"
    >
      <ScreenGradient />
      <path
        d="M40 250 C30 210 34 175 60 150 C70 140 78 150 78 165 L78 210 C78 230 66 246 48 252 Z"
        className="device-mockup__hand"
      />
      <path
        d="M380 250 C390 210 386 175 360 150 C350 140 342 150 342 165 L342 210 C342 230 354 246 372 252 Z"
        className="device-mockup__hand"
      />
      <rect x="70" y="20" width="280" height="176" rx="16" className="device-mockup__bezel" />
      <rect
        x="82"
        y="32"
        width="256"
        height="152"
        rx="8"
        fill={`url(#${GRADIENT_ID})`}
      />
    </svg>
  );
}

function PhoneMockup() {
  return (
    <svg
      className="device-mockup device-mockup--phone"
      viewBox="0 0 220 300"
      role="img"
      aria-label="Phone device placeholder held by one hand"
    >
      <ScreenGradient />
      <path
        d="M60 300 C40 260 42 220 60 195 C90 170 150 170 168 200 C180 220 178 260 158 300 Z"
        className="device-mockup__hand"
      />
      <rect x="66" y="20" width="88" height="196" rx="16" className="device-mockup__bezel" />
      <rect
        x="76"
        y="30"
        width="68"
        height="176"
        rx="6"
        fill={`url(#${GRADIENT_ID})`}
      />
    </svg>
  );
}

export default function DeviceMockup({ variant }: DeviceMockupProps) {
  return variant === "tablet" ? <TabletMockup /> : <PhoneMockup />;
}
