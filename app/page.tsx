import Header from "./componentes/header";
import Hero from "./componentes/hero";
import Skills from "./componentes/skills";
import Projects from "./componentes/projects";
import Contact from "./componentes/contact";
import Footer from "./componentes/footer";


export default function Home() {
  return (
    <>
      <Header />
      <Hero />  
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      {/* luego Hero, Projects, etc */}
    </>
  );
}
