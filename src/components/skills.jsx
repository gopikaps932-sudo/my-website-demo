
import { Link } from "react-router-dom";

function Skills() {
  const skillGroups = [
    {
      icon: "💻",
      title: "Programming Languages",
      description: "Programming fundamentals and problem solving.",
      skills: ["C", "Python"],
      level: "FOUNDATION"
    },
    {
      icon: "🌐",
      title: "Web Development",
      description: "Learning to build responsive and interactive websites.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      level: "LEARNING"
    },
    {
      icon: "🗄️",
      title: "Database & Concepts",
      description: "Understanding data management and computer science concepts.",
      skills: ["SQL", "DBMS", "Data Structures"],
      level: "FOUNDATION"
    },
    {
      icon: "🛠️",
      title: "Tools & Technologies",
      description: "Tools I use while learning and developing projects.",
      skills: ["VS Code", "Git", "GitHub", "Python IDLE"],
      level: "EXPLORING"
    }
  ];

  return (
    <main className="skills-page">

      {/* HEADER */}
      <section className="skills-hero">
        <p className="skills-tag">✦ MY TECHNICAL BACKGROUND</p>
        <h1>My <span>Skills</span></h1>
        <p>
          Technologies and concepts I have learned, practised
          and continue to explore as a Computer Science student.
        </p>
        <div className="skills-decoration">✦</div>
      </section>

      {/* SKILL CARDS */}
      <section className="skills-content">
        <div className="skills-section-heading">
          <div>
            <p className="skills-tag">✦ WHAT I KNOW</p>
            <h2>Technical <span>Expertise</span></h2>
          </div>
          <p>Learning, practising and growing every day.</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-category-card" key={index}>
              <div className="skill-card-top">
                <div className="skill-icon">{group.icon}</div>
                <span className="skill-level">{group.level}</span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-description">{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CURRENT LEARNING */}
      <section className="learning-section">
        <div className="learning-text">
          <p className="skills-tag">✦ CURRENTLY EXPLORING</p>
          <h2>My Learning <span>Journey</span></h2>
          <p>
            I am continuously improving my technical knowledge
            through practice and projects. My current interests
            include modern web development, Python and Artificial
            Intelligence.
          </p>
          <Link to="/projects" className="skills-button">
            Explore My Projects →
          </Link>
        </div>

        <div className="learning-list">
          <div className="learning-item">
            <span>01</span>
            <div>
              <h3>React Development</h3>
              <p>Building interactive user interfaces</p>
            </div>
            <span className="learning-status">Learning</span>
          </div>

          <div className="learning-item">
            <span>02</span>
            <div>
              <h3>Python & Data Science</h3>
              <p>Exploring programming and data analysis</p>
            </div>
            <span className="learning-status">Learning</span>
          </div>

          <div className="learning-item">
            <span>03</span>
            <div>
              <h3>Artificial Intelligence</h3>
              <p>Understanding fundamental AI concepts</p>
            </div>
            <span className="learning-status">Exploring</span>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Skills;
