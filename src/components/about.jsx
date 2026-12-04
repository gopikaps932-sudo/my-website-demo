
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      {/* INTRODUCTION */}
      <section className="about-hero">
        <div className="about-intro">
          <p className="about-tag">✦ GET TO KNOW ME</p>

          <h1>
            About <span>Me</span>
          </h1>

          <h2>Hello, I'm Gopika!</h2>

          <p className="about-description">
            I am a third-year Computer Science student who enjoys
            exploring technology and creating useful applications.
            I am currently learning web development and artificial
            intelligence, and I love improving my programming skills
            through practical projects.
          </p>

          <div className="about-buttons">
            <Link to="/contact" className="about-primary-btn">
              Contact Me →
            </Link>
            <Link to="/skills" className="about-outline-btn">
              Explore My Skills
            </Link>
          </div>
        </div>

        <div className="about-profile">
          <div className="profile-glow"></div>
          <div className="profile-circle">
            <span>G</span>
          </div>
          <div className="profile-label">
            <span>✦</span> Curious Mind. Creative Ideas.
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="about-education">
        <div className="about-heading">
          <p className="about-tag">✦ MY JOURNEY</p>
          <h2>Education & <span>Background</span></h2>
        </div>

        <div className="education-card">
          <div className="education-icon">🎓</div>
          <div>
            <p className="card-small-title">2024 – Present</p>
            <h3>BSc Computer Science</h3>
            <p>Calicut University</p>
            <p className="education-detail">
              Currently pursuing my undergraduate degree and
              developing my knowledge in programming, databases
              and computer science.
            </p>
          </div>
          <span className="education-status">UNDERGRADUATE</span>
        </div>
      </section>

      {/* INTERESTS */}
      <section className="about-interests">
        <div className="about-heading">
          <p className="about-tag">✦ WHAT DRIVES ME</p>
          <h2>My Interests & <span>Focus</span></h2>
          <p>Areas I enjoy exploring and learning about.</p>
        </div>

        <div className="interest-grid">
          <article className="interest-card">
            <div className="interest-icon">💻</div>
            <h3>Web Development</h3>
            <p>
              Creating responsive websites and exploring
              modern web technologies.
            </p>
          </article>

          <article className="interest-card">
            <div className="interest-icon">🤖</div>
            <h3>Artificial Intelligence</h3>
            <p>
              Exploring AI concepts and understanding
              how intelligent systems work.
            </p>
          </article>

          <article className="interest-card">
            <div className="interest-icon">📊</div>
            <h3>Data Science</h3>
            <p>
              Interested in data analysis, Python and
              discovering insights from data.
            </p>
          </article>
        </div>
      </section>

      {/* PERSONAL APPROACH */}
      <section className="about-bottom">
        <div>
          <p className="about-tag">✦ MY APPROACH</p>
          <h2>Always Learning.<br /><span>Always Growing.</span></h2>
        </div>

        <p>
          I believe every project is an opportunity to learn
          something new. My goal is to strengthen my technical
          knowledge, improve my problem-solving abilities and
          build meaningful projects.
        </p>
      </section>

    </main>
  );
}

export default About;
