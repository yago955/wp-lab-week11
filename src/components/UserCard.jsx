import '../styles/UserProfile.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-avatar">
        <img src={user.avatar} alt={user.name} />
        <div className="status-indicator"></div>
      </div>
      <h2 className="user-name">{user.name}</h2>
      <p className="user-role">{user.role}</p>
      <div className="user-stats">
        <div className="stat">
          <span className="stat-value">{user.tasksCompleted}</span>
          <span className="stat-label">Tasks Done</span>
        </div>
        <div className="stat">
          <span className="stat-value">{user.streak}</span>
          <span className="stat-label">Day Streak</span>
        </div>
        <div className="stat">
          <span className="stat-value">{user.points}</span>
          <span className="stat-label">Points</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;