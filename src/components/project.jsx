
import { Link } from "react-router-dom";

function Projects() {
  const projects = [
    {
      number: "01",
      category: "MACHINE LEARNING · CONCEPT",
      title: "AquaIQ",
      description:
        "A proposed smart platform for ornamental fish farmers, focused on fish farming information, water quality insights and helping farmers connect with buyers.",
      technologies: ["Python", "Machine Learning", "Web Development"],
      status: "Concept",
      symbol: "🐠",
      style: "aqua-project"
    },
    {
      number: "02",
      category: "WEB DEVELOPMENT · IN PROGRESS",
      title: "Personal Portfolio Website",
      description:
        "A personal website created to introduce my background, showcase my technical skills and present my learning journey and projects.",
      technologies: ["React", "JavaScript", "HTML", "CSS"],
      status: "In Progress",
      symbol: "💻",
      style: "portfolio-project"
    }
  ];

  return (
    <main className="projects-page">

      {/* PAGE INTRO */}
      <section className="projects-hero">
        <p className="projects-tag">✦ MY WORK & IDEAS</p>
        <h1>My <span>Projects</span></h1>
        <p>
          A collection of ideas, experiments and projects
          that reflect my learning journey in technology.
        </p>
        <div className="projects-hero-line"></div>
      </section>

      {/* PROJECT GALLERY */}
      <section className="project-gallery">
        <div className="project-section-heading">
          <div>
            <p className="projects-tag">✦ WHAT I'M BUILDING</p>
            <h2>Featured <span>Work</span></h2>
          </div>
          <span className="project-count">02 PROJECTS</span>
        </div>

        <div className="project-cards">
          {projects.map((project) => (
            <article
              className={`project-card ${project.style}`}
              key={project.number}
            >
              <div className="project-visual">
                <span className="project-number">{project.number}</span>
                <div className="project-symbol">{project.symbol}</div>
                <span className="project-visual-text">
                  {project.title}
                </span>
              </div>

              <div className="project-info">
                <p className="project-category">{project.category}</p>

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-status">{project.status}</span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT PHILOSOPHY */}
      <section className="project-cta">
        <div>
          <p className="projects-tag">✦ WHAT'S NEXT?</p>
          <h2>Ideas become better<br />
            <span>through building.</span>
          </h2>
          <p>
            I am looking forward to creating more practical
            projects, learning new technologies and turning
            ideas into useful applications.
          </p>
          <Link to="/contact" className="project-contact-btn">
            Let's Connect →
          </Link>
        </div>

        <div className="project-cta-icon">✦</div>
      </section>

    </main>
  );
}

export default Projects;
