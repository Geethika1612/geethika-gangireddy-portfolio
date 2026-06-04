export default function Skills() {
  return (
    <section id="skills" className="section">

      <h2 className="section-title">
        Tech Stack
      </h2>

      <div className="skills-grid">

        <div className="skill-category">
          <h3>Frontend</h3>

          <div className="skills-container">
            <span className="skill-card">⚛ React.js</span>
            <span className="skill-card">🟨 JavaScript</span>
            <span className="skill-card">🌐 HTML5</span>
            <span className="skill-card">🎨 CSS3</span>
            <span className="skill-card">🅱 Bootstrap</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>Backend</h3>

          <div className="skills-container">
       
            <span className="skill-card">🍃 Spring Boot</span>
            <span className="skill-card">🐍 Flask</span>
            <span className="skill-card">🔗 REST APIs</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>Database</h3>

          <div className="skills-container">
            <span className="skill-card">🗄 MySQL</span>
          </div>
        </div>

        <div className="skill-category">
          <h3>Tools & Platforms</h3>

          <div className="skills-container">
            <span className="skill-card">🐙 Git</span>
            <span className="skill-card">💻 GitHub</span>
            <span className="skill-card">▲ Vercel</span>
           
            <span className="skill-card">📝 VS Code</span>
            <span className="skill-card">📊 Google Colab</span>
          </div>
        </div>

      </div>

    </section>
  );
}