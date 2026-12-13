import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import WorkShowcase from "../components/WorkShowcase";
import Bio from "../components/Bio";
import ContactWordmark from "../components/ContactWordmark";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <WorkShowcase />
        <Bio />
        <ContactWordmark />
      </main>
      <Footer />
    </>
  );
}
