
const skills = [
  "C Programming",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "SQL",
  "DBMS",
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <p className="section-tag">WHAT I KNOW</p>
      <h2>My <span>Skills</span></h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
