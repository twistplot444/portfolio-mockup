import figurineStill from "../../assets/figurine-still.png";
import figurineVideo from "../../assets/bolutife-potfolio-video-animated.mp4";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__stage">
        <h1 className="hero__wordmark" aria-label="Product Designer">
          <span>Product</span>
          <span>Designer</span>
        </h1>
        <video
          className="hero__figurine"
          src={figurineVideo}
          poster={figurineStill}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Looping 3D figurine animation"
        />
      </div>
    </section>
  );
}
