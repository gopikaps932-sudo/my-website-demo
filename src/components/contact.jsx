
function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <p className="section-tag">GET IN TOUCH</p>
      <h2>Let's <span>Connect</span></h2>

      <p className="contact-description">
        I'm always open to learning, collaborating and
        exploring new opportunities. Feel free to contact me!
      </p>

      <div className="contact-links">
        <a href="mailto:yourmail@gmail.com" className="contact-button">
          Email Me
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="contact-button secondary-button"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;