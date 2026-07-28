import Projects from "./Projects";
import Skills from "./Skills";
import Experience from "./Experience";
import Certificates from "./Certificates";

export default function Work() {
  return (
    <section id="work" className="relative pt-24 pb-12">
      {/* Sections */}
      <div className="space-y-12 sm:space-y-0">
        <Experience />
        <Certificates />
        <Skills />
        <Projects />
      </div>
    </section>
  );
}
