import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Research from './components/Research';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import ExperienceCircuit from './components/ExperienceCircuit';
import Contact from './components/Contact';
import LapProgress from './components/LapProgress';

function App() {
  return (
    <div className="app">
      <LapProgress />
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="research">
          <Research />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="experience">
          <ExperienceCircuit />
        </section>
        <section id="certifications">
          <Certifications />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <small>&copy; 2026 Vansh Sharma. Built with React & Motion.</small>
          <small className="text-muted">Delhi, India</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
