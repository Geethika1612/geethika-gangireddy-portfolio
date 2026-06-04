export default function About() {
    return (
        <section id="about" className="section">
            <h2 className="section-title">About Me</h2>

            <div className="about-container">

                <div className="about-card">

                    <p>
                        I am a Computer Science undergraduate at SRM University AP
                        passionate about Software Engineering, Web Development,
                        and building impactful digital products.
                    </p>

                    <p className="about-paragraph">
                        I enjoy transforming ideas into practical applications,
                        from modern web platforms to AI-powered solutions.
                        Through projects and internship experience, I have worked
                        with React.js, Java, Spring Boot, Flask, MySQL, and
                        modern development tools to create scalable and
                        user-focused applications.
                    </p>

                    <p className="about-paragraph">
                        Currently, I am focused on strengthening my software
                        development skills, exploring emerging technologies,
                        and contributing to innovative engineering teams.
                    </p>

                    <div className="stats-row">
                        <span>✓ 4+ Projects Built</span>
                        <span>✓ Internship Experience</span>
                        <span>✓ Full Stack Developer</span>
                        <span>✓ AI & Web Applications</span>
                    </div>



                </div>

                <div className="about-highlights">

                    <div className="highlight-card">
                        <h3>🎓 Education</h3>
                        <p>Bachelor of Technology</p>
                        <p>Computer Science & Engineering</p>
                        <p>SRM University AP</p>
                        <p>2022 – 2026</p>
                    </div>

                    <div className="highlight-card">
                        <h3>💼 Experience</h3>
                        <p>Software Developer Intern</p>
                        <p>Edubot Software & Services</p>
                        <p>May 2024 – Aug 2024</p>
                    </div>



                    <div className="highlight-card">
                        <h3>💻 Focus</h3>

                        <p>Software Engineering</p>
                        <p>Full Stack Development</p>
                        <p>Frontend Development</p>
                        <p>Machine Learning</p>
                    </div>

                </div>

            </div>

        </section>
    );
}