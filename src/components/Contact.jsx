export default function Contact() {
    return (
        <section
            id="contact"
            className="section"
        >
            <h2 className="section-title">
                Get In Touch
            </h2>

            <div className="contact-grid">

                <div className="contact-card">
                    <h3>📧 Email</h3>

                    <p className="contact-text">
                        geethikagangireddy1612@gmail.com
                    </p>

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=geethikagangireddy1612@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                    >
                        Send Email →
                    </a>
                </div>




                <div className="contact-card">
                    <h3>💻 GitHub</h3>

                    <p>
                        Explore my projects and contributions.
                    </p>

                    <a
                        href="https://github.com/Geethika1612"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        Visit GitHub →
                    </a>
                </div>

                <div className="contact-card">
                    <h3>💼 LinkedIn</h3>

                    <p>
                        Connect with me professionally.
                    </p>

                    <a
                        href="https://www.linkedin.com/in/geethika-gangireddy-909532244/?isSelfProfile=false"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link"
                    >
                        View Profile →
                    </a>
                </div>


                <div className="contact-card">
  <h3>📱 Phone</h3>

  <p>+91-7207469335</p>

  <span className="status-badge">
    Available for Contact
  </span>
</div>


                <div className="contact-card">
                    <h3>📍 Location</h3>

                    <p>
                        Vijayawada,
                        Andhra Pradesh,
                        India
                    </p>

                    <span className="location-badge">
                        Open to Opportunities
                    </span>
                </div>

            </div>
        </section>
    );
}