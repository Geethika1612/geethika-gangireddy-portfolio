export default function Projects() {
  return (
    <section id="projects" className="section">

      <h2 className="section-title">
        Featured Projects
      </h2>

      <div className="projects-grid">

        {/* Placement Tracker Pro */}
        <div className="project-card">

          <h3>🚀 Placement Tracker Pro</h3>

          <p>
            A production-ready web application that helps students track
            internship and job applications through a centralized dashboard.
          </p>

          <br />

          <p>
            ✓ CRUD Operations <br />
            ✓ Search & Filtering <br />
            ✓ Analytics Dashboard <br />
            ✓ Application Status Tracking <br />
            ✓ Local Storage Persistence <br />
            ✓ Responsive Design
          </p>

          <div className="tech">
            React.js • JavaScript • HTML5 • CSS3 • Git • GitHub • Vercel
          </div>

          <div className="hero-buttons">
            <a
              href="https://placement-tracker-pro.vercel.app"
              target="_blank"
              className="btn"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/Geethika1612/placement-tracker-pro"
              target="_blank"
              className="btn"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* AI Content Summarizer */}
        <div className="project-card">

          <h3>🤖 AI Content Summarizer</h3>

          <p>
            Backend application that summarizes long-form text using REST APIs
            and modern server-side architecture.
          </p>

          <br />

          <p>
            ✓ AI-Powered Summarization <br />
            ✓ REST API Development <br />
            ✓ Express.js Backend <br />
            ✓ JSON Response Handling <br />
            ✓ Scalable API Design
          </p>

          <div className="tech">
            Node.js • Express.js • REST APIs • JavaScript
          </div>

          <div className="hero-buttons">
            <a
              href="https://github.com/Geethika1612/ai-content-summarizer"
              target="_blank"
              className="btn"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* Sentiment Analysis */}
        <div className="project-card">

          <h3>🧠 Sentiment Analysis using LSTM</h3>

          <p>
            Deep learning model for classifying IMDb movie reviews as positive
            or negative using Natural Language Processing techniques.
          </p>

          <br />

          <p>
            ✓ IMDb Review Classification <br />
            ✓ Text Preprocessing <br />
            ✓ Word Embeddings <br />
            ✓ Deep Learning with LSTM <br />
            ✓ 87% Validation Accuracy
          </p>

          <div className="tech">
            Python • TensorFlow • Keras • NLTK • Deep Learning
          </div>
          <div className="hero-buttons">
            <a
              href="https://github.com/Geethika1612/Sentiment-Analysis-on-Movie-Reviews"
              target="_blank"
              className="btn"
            >
              GitHub
            </a>
          </div>

        </div>

        {/* Excel Dashboard */}
        <div className="project-card">

          <h3>📊 Excel Automation Sales Dashboard</h3>

          <p>
            Automated business intelligence dashboard built using Excel tools
            for sales analysis and KPI monitoring.
          </p>

          <br />

          <p>
            ✓ Automated Reporting <br />
            ✓ KPI Tracking <br />
            ✓ Sales Analytics <br />
            ✓ Interactive Dashboard <br />
            ✓ Business Intelligence Insights
          </p>

          <div className="tech">
            Excel • Power Query • Power Pivot • Data Analysis
          </div>

          <div className="hero-buttons">
            <a
              href="https://github.com/Geethika1612/Excel-Automation-Sales-Dashboard"
              target="_blank"
              className="btn"
            >
              GitHub
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}