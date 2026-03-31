import { useParams, Link } from 'react-router-dom';
import UserCard from '../components/UserCard';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const { id } = useParams();

  // Mock user data
  const users = {
    '1': {
      id: 1,
      name: 'Alex Johnson',
      role: 'Productivity Master',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      tasksCompleted: 127,
      streak: 15,
      points: 2450,
      bio: 'Passionate about productivity and minimalist design. Love using Luxe Tasks to organize my daily workflow.',
      achievements: ['🏆 Early Adopter', '⭐ 100 Tasks', '🔥 Week Streak', '💎 Premium User']
    },
    '2': {
      id: 2,
      name: 'Sarah Chen',
      role: 'Designer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      tasksCompleted: 89,
      streak: 7,
      points: 1890,
      bio: 'UI/UX Designer focused on creating beautiful and functional experiences.',
      achievements: ['🎨 Designer', '⭐ 50 Tasks', '🔥 Week Streak']
    }
  };

  const user = users[id] || users['1'];

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1 className="page-title">
            <span className="gradient-text">User Profile</span>
          </h1>
        </div>

        <div className="profile-content">
          <UserCard user={user} />

          <div className="profile-details">
            <section className="detail-section">
              <h2 className="section-title">About</h2>
              <p className="bio-text">{user.bio}</p>
            </section>

            <section className="detail-section">
              <h2 className="section-title">Achievements</h2>
              <div className="achievements-grid">
                {user.achievements.map((achievement, index) => (
                  <div key={index} className="achievement-badge">
                    {achievement}
                  </div>
                ))}
              </div>
            </section>

            <section className="detail-section">
              <h2 className="section-title">Recent Activity</h2>
              <div className="activity-list">
                <div className="activity-item">
                  <span className="activity-icon">✅</span>
                  <span className="activity-text">Completed "Design review meeting"</span>
                  <span className="activity-time">2 hours ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">📝</span>
                  <span className="activity-text">Added new task</span>
                  <span className="activity-time">5 hours ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">🏆</span>
                  <span className="activity-text">Earned "Week Streak" badge</span>
                  <span className="activity-time">1 day ago</span>
                </div>
              </div>
            </section>

            <div className="profile-actions">
              <Link to="/user/2" className="btn-secondary">
                View Another User
              </Link>
              <Link to="/" className="btn-primary">
                Back to Tasks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;