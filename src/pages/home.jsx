
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      <div className="hero-content">

        <p className="hero-tag">
          ✦ WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Gopika</span>
        </h1>

        <h2>
          Aspiring Developer & Computer Science Student
        </h2>

        <p className="hero-description">
          I'm a passionate Computer Science student interested
          in technology, programming and web development.
          I enjoy learning new skills, exploring creative ideas
          and building meaningful digital experiences.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-button">
            Explore My Work →
          </Link>

          <Link to="/contact" className="secondary-button">
            Let's Talk
          </Link>
        </div>

        <div className="hero-social">
          <span>Creative Thinker</span>
          <span className="social-dot">✦</span>
          <span>Continuous Learner</span>
        </div>

      </div>

      <div className="hero-visual">

        <div className="hero-glow"></div>

        <div className="hero-avatar">
          <img
            src="/profile.jpg"
            alt="Gopika's profile"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="avatar-letter">G</span>
        </div>

        <div className="floating-card">
          <span>✦</span> Learning. Building. Growing.
        </div>

        <div className="floating-dot dot-one"></div>
        <div className="floating-dot dot-two"></div>

      </div>

    </main>
  );
}

export default Home;
