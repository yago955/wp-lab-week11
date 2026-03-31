import { Link } from 'react-router-dom';
import '../styles/NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="notfound-container">
        <div className="notfound-content">
          <div className="error-code">404</div>
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-description">
            The page you're looking for seems to have vanished into the digital void.
          </p>
          <div className="error-illustration">
            <div className="floating-icon">🔍</div>
            <div className="floating-icon delay-1">📄</div>
            <div className="floating-icon delay-2">❓</div>
          </div>
          <Link to="/" className="home-button">
            <span>Take Me Home</span>
            <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;