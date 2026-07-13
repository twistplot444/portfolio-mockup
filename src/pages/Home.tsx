import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import WorkHeading from "../components/WorkHeading";
import ProjectGrid from "../components/ProjectGrid";
import Bio from "../components/Bio";
import ContactWordmark from "../components/ContactWordmark";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <WorkHeading />
        <ProjectGrid />
        <Bio />
        <ContactWordmark />
      </main>
      <Footer />
    </>
  );
}
