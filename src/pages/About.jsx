function About() {
  return (
    <div className="about-page">
      
      {/* Hero Section */}
      <section className="about-hero">
        <h2>CyberSecure Dashboard</h2>
        <p>
          A modern React-based cybersecurity dashboard focused on clean UI,
          REST API integration, and scalable state management.
        </p>
      </section>

      {/* Info Cards */}
      <section className="about-cards">
        <div className="info-card">
          <span>🛡️</span>
          <h3>Purpose</h3>
          <p>
            To simulate a real-world cybersecurity monitoring interface
            using modern frontend technologies and best practices.
          </p>
        </div>

        <div className="info-card">
          <span>⚙️</span>
          <h3>Technology</h3>
          <p>
            Built using React, React Router, REST APIs, and modern
            JavaScript with reusable component architecture.
          </p>
        </div>

        <div className="info-card">
          <span>🚀</span>
          <h3>Features</h3>
          <p>
            Dynamic data rendering, search and filtering, loading & error
            handling, and multi-page navigation.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div>
          <h4>10+</h4>
          <p>API Records</p>
        </div>
        <div>
          <h4>4</h4>
          <p>Application Pages</p>
        </div>
        <div>
          <h4>100%</h4>
          <p>React Hooks</p>
        </div>
      </section>

    </div>
  );
}

export default About;
