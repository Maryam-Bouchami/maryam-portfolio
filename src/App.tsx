import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./styles/global.css";
import Visuals from "./components/Visuals";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Visuals />
      <Projects />
      <Resume />
      <Contact />
    </div>
  );
}

export default App;