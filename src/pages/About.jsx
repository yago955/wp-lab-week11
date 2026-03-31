import '../styles/About.css';

const About = () => {
  const features = [
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Apple-inspired interface with smooth animations and elegant transitions'
    },
    {
      icon: '🌓',
      title: 'Dark Mode',
      description: 'Seamless theme switching with persistent preferences'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Built with Vite and optimized React hooks for maximum performance'
    },
    {
      icon: '🔄',
      title: 'State Management',
      description: 'Advanced useReducer implementation for complex state logic'
    },
    {
      icon: '🗂️',
      title: 'Smart Organization',
      description: 'Filter and manage tasks with intelligent categorization'
    },
    {
      icon: '📱',
      title: 'Responsive',
      description: 'Perfect experience on all devices and screen sizes'
    }
  ];

  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-hero">
          <h1 className="hero-title">
            <span className="gradient-text">About Luxe Tasks</span>
          </h1>
          <p className="hero-subtitle">
            A premium task management experience designed for productivity enthusiasts
          </p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-text">
              We believe that productivity tools should be both powerful and beautiful. 
              Luxe Tasks combines cutting-edge React technology with an Apple-inspired 
              design philosophy to create an experience that makes task management feel effortless.
            </p>
          </section>

          <section className="features-section">
            <h2 className="section-title">Features</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="tech-section">
            <h2 className="section-title">Built With</h2>
            <div className="tech-stack">
              <div className="tech-item">
                <span className="tech-name">React 18</span>
                <span className="tech-badge">Latest</span>
              </div>
              <div className="tech-item">
                <span className="tech-name">React Router</span>
                <span className="tech-badge">v6</span>
              </div>
              <div className="tech-item">
                <span className="tech-name">Vite</span>
                <span className="tech-badge">Fast</span>
              </div>
              <div className="tech-item">
                <span className="tech-name">Context API</span>
                <span className="tech-badge">State</span>
              </div>
              <div className="tech-item">
                <span className="tech-name">useReducer</span>
                <span className="tech-badge">Hook</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;