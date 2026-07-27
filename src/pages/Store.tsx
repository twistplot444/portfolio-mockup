import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const listings = [
  {
    name: "Nail Salon Landing Page",
    url: "https://nail-salon-landing.vercel.app",
    price: "£350",
    status: "Available",
    visualLabel: "NS",
  },
];

export default function Store() {
  return (
    <>
      <NavBar />
      <main className="store-page">
        <h1 className="section-wordmark">Store</h1>

        <section className="store-intro">
          <p className="about-intro__lede">Websites available for sale.</p>
          <p className="cs-prose">
            This list will grow as I ship more builds. For now, there is one
            website available.
          </p>
        </section>

        <section className="store-list" aria-label="Websites for sale">
          {listings.map((listing) => (
            <article key={listing.url} className="store-item">
              <div className="store-item__layout">
                <div className="store-item__thumb" aria-hidden="true">
                  <span>{listing.visualLabel}</span>
                </div>
                <div className="store-item__content">
                  <div className="store-item__head">
                    <h2 className="store-item__title">{listing.name}</h2>
                    <span className="store-item__price">{listing.price}</span>
                  </div>
                  <p className="store-item__meta">{listing.status}</p>
                  <a
                    className="store-item__link"
                    href={listing.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit website
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
