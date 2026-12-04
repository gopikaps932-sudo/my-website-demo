
function Contact() {
  const emailAddress = "YOUR_EMAIL@example.com";

  function handleSubmit(event) {
    event.preventDefault();

    if (emailAddress === "YOUR_EMAIL@example.com") {
      alert("Please add your email address in Contact.jsx first.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="contact-page">

      {/* HEADER */}
      <section className="contact-hero">
        <p className="contact-tag">✦ GET IN TOUCH</p>
        <h1>Let's <span>Connect</span></h1>
        <p>
          Have a question, an idea or an opportunity to share?
          I'd be happy to hear from you.
        </p>
        <div className="contact-hero-decoration">✦</div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-layout">

        <div className="contact-details">
          <p className="contact-tag">✦ CONTACT INFORMATION</p>
          <h2>Let's start a <span>conversation.</span></h2>
          <p className="contact-description">
            Feel free to reach out for project discussions,
            learning opportunities or simply to connect.
          </p>

          <div className="contact-info-card">
            <div className="contact-info-icon">✉</div>
            <div>
              <span>Email</span>
              <h3>{emailAddress === "YOUR_EMAIL@example.com"
                ? "Add your email address"
                : emailAddress}</h3>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">📍</div>
            <div>
              <span>Location</span>
              <h3>Kerala, India</h3>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">🌱</div>
            <div>
              <span>Currently</span>
              <h3>Learning & Building Projects</h3>
            </div>
          </div>

          <div className="contact-note">
            <span>✦</span>
            Open to learning opportunities and meaningful connections.
          </div>
        </div>

        {/* MESSAGE FORM */}
        <div className="contact-form-card">
          <p className="contact-tag">✦ SEND A MESSAGE</p>
          <h2>Drop me a <span>message</span></h2>
          <p className="form-description">
            Fill in the details below and I'll be happy to connect.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            />

            <button type="submit" className="contact-submit-btn">
              Send Message <span>→</span>
            </button>

            <p className="form-note">
              This form opens your email application to send the message.
            </p>
          </form>
        </div>

      </section>

      {/* FOOTER MESSAGE */}
      <section className="contact-footer-message">
        <h2>Thank you for visiting <span>my portfolio!</span></h2>
        <p>Every connection is a new opportunity to learn and grow.</p>
      </section>

    </main>
  );
}

export default Contact;
