import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import SkillsShowcase from "./components/SkillsShowcase.jsx";
import WhatsIncluded from "./components/WhatsIncluded.jsx";
import Pricing from "./components/Pricing.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import useLenis from "./hooks/useLenis.js";

export default function App() {
  useLenis();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <SkillsShowcase />
        <WhatsIncluded />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
