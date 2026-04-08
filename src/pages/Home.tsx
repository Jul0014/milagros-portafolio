import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Process from "../components/sections/Process";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";
import "../styles/home.css";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Process />
      <Projects />
      <Contact />
    </>
  );
}

export default Home;