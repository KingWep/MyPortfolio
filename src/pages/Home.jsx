import Hero from "../sections/Hero";
import About from "./About";
import Work from "./Work";
import Contact from "./Contact";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <>
      <SEO title="Home" />
      <Hero />
      <About />
      <Work />
      <Contact />
    </>
  );
}