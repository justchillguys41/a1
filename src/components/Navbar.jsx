import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
          <span className="brand-icon">📊</span>
          <span className="brand-text">ATS Analyzer</span>
        </div>

        <div className="navbar-links">
          <button className="nav-link" onClick={() => navigate('/dashboard')}>
            Dashboard
          </button>
          <button className="nav-link" onClick={() => navigate('/upload')}>
            Upload
          </button>
          <button className="nav-link" onClick={() => navigate('/analyze')}>
            Analyze
          </button>
          <button className="nav-link" onClick={() => navigate('/compare')}>
            Compare
          </button>
          <button className="nav-link" onClick={() => navigate('/coach')}>
            AI Coach
          </button>
        </div>

        <div className="navbar-user">
          <span className="user-name">{user?.name}</span>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
