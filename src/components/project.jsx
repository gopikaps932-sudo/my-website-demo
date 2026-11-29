
const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal website to showcase my skills, projects and background.",
    technology: "React, HTML, CSS",
  },
  {
    title: "Student Management System",
    description:
      "A simple application to manage student information and records.",
    technology: "Python, SQL",
  },
  {
    title: "Data Analysis Project",
    description:
      "An introductory project to explore and analyse data.",
    technology: "Python, Pandas",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <p className="section-tag">MY RECENT WORK</p>
      <h2>My <span>Projects</span></h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.technology}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
