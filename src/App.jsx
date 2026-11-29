
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
import Projects from "./components/Project";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <section id="home" className="hero">
        
        <p className="hero-tag">
          WELCOME TO MY WEBSITE
        </p>

        <h1>
          Hi, I'm <span>Gopika</span>
        </h1>

        <h2>Computer Science Student</h2>

        <p className="hero-description">
          I am passionate about programming,
          web development, and artificial intelligence.
          I enjoy learning new technologies and
          building creative solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            View My Projects
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>
      </section>
      <About />
<Skills />
<Projects />
<Contact />
<Footer />
    </div>
  );
}

export default App;
