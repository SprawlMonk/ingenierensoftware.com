import NavBar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import projects from './data/projects';
import './App.css';

const GITHUB_URL = 'https://github.com/SprawlMonk';

function App() {
  return (
    <>
      <NavBar />
      <main>
        <section id="inicio" className="hero">
          <div className="container">
            <h1>Desarrollo web, Java y aprendizaje automático</h1>
            <p className="lead">
              Ingeniero en software. Construyo interfaces con React, servicios con Java y Spring, y
              modelos de predicción con Python.
            </p>
            <a className="btn btn-dark btn-lg" href="#proyectos">
              Ver proyectos
            </a>
          </div>
        </section>

        <section id="proyectos" className="container section">
          <h2>Proyectos</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div className="col-12 col-md-6" key={project.title}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>

        <section id="sobre-mi" className="container section">
          <h2>Sobre mí</h2>
          <p>
            Estudié Ingeniería en Software y trabajé como becario en un laboratorio de supercómputo,
            donde usé Linux y optimicé el desempeño de programas en paralelo. Hice el diplomado de
            desarrollo con Java y Spring de la DGTIC-UNAM y el curso de React de Coderhouse. Ahora
            estudio la Maestría en Ciencias de la Ingeniería, donde trabajo con series de tiempo y
            aprendizaje automático.
          </p>
        </section>

        <section id="contacto" className="container section">
          <h2>Contacto</h2>
          <p>Mi código está en GitHub.</p>
          <a className="btn btn-outline-dark" href={GITHUB_URL}>
            github.com/SprawlMonk
          </a>
        </section>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} ingenieroensoftware.com</div>
      </footer>
    </>
  );
}

export default App;
