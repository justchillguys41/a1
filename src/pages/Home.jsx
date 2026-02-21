import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <nav className="home-navbar">
        <div className="home-navbar-container">
          <div className="home-brand">
            <span className="home-brand-icon">IH</span>
            <span className="home-brand-text">InternshipHub</span>
          </div>

          <div className="home-nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#notices">Notices</a>
            <a href="#contact">Contact</a>
          </div>

          <button className="btn-login-signup" onClick={() => navigate('/login')}>
            Login / Sign Up
          </button>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Standing Together in Times of Growth</h1>
            <p className="hero-description">
              InternshipHub is a dedicated platform created by educational institutions to
              support students in their professional journey. We believe in the power of
              mentorship and hands-on learning during life's most formative moments.
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <span>👥</span>
                </div>
                <div className="stat-value">5.5K</div>
                <div className="stat-label">Registered Users</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <span>📝</span>
                </div>
                <div className="stat-value">342</div>
                <div className="stat-label">Active Requests</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <span>🎯</span>
                </div>
                <div className="stat-value">99.9%</div>
                <div className="stat-label">Success Rate</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <span>⚡</span>
                </div>
                <div className="stat-value">2.3h</div>
                <div className="stat-label">Avg. Response Time</div>
              </div>
            </div>
          </div>

          <div className="hero-login-card">
            <h2>Log In to Continue</h2>
            <p className="login-subtitle">Access Your Dashboard</p>

            <form className="login-form" onSubmit={(e) => { e.preventDefault(); navigate('/login'); }}>
              <div className="form-group">
                <label>Email ID / Mobile Number</label>
                <input type="text" placeholder="Enter email or mobile number" />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter your password" />
              </div>

              <div className="form-footer">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" className="forgot-link">Forgot Password?</a>
              </div>

              <button type="submit" className="btn-signin">Sign In</button>
            </form>

            <div className="register-prompt">
              <p>Don't have an account?</p>
              <button className="btn-register" onClick={() => navigate('/register')}>
                Register New User
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-card">
          <h3 className="mission-quote">"प्रौद्योगिकी से प्रगति की ओर, हर छात्र के साथ हम"</h3>
          <p className="mission-label">- Our Mission</p>
        </div>
      </section>

      <section className="programs-section" id="about">
        <div className="program-card">
          <h2>Inspire Mentorship Projects</h2>
          <p>
            Join our flagship mentorship program where experienced professionals guide you through real-world projects. Gain hands-on experience in cutting-edge technologies while building your professional network.
          </p>
          <ul className="program-list">
            <li>Physics Projects</li>
            <li>Chemistry Projects</li>
            <li>Mathematics Projects</li>
            <li>Biology Projects</li>
          </ul>
        </div>

        <div className="program-card">
          <h2>Special Research Projects</h2>
          <p>
            Participate in innovative research initiatives led by industry experts and academic institutions. Contribute to groundbreaking work that shapes the future of technology.
          </p>
        </div>
      </section>

      <section className="announcements-section" id="notices">
        <div className="announcements-card">
          <h2>Recent Announcements</h2>
          <div className="announcements-content">
            <div className="announcement-item">
              <p className="announcement-title">No announcements</p>
              <p className="announcement-text">No recent announcements available.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="home-footer" id="contact">
        <div className="footer-container">
          <div className="footer-column">
            <h3>InternshipHub</h3>
            <p className="footer-tagline">Supporting Student Growth</p>
            <p className="footer-description">
              Dedicated to providing financial assistance and mentorship support to students pursuing their academic and professional goals. Together, we stand as one community in times of growth.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#rules">📋 Rules & Guidelines</a></li>
              <li><a href="#submit">📄 Submit Application</a></li>
              <li><a href="#about">❤️ About InternshipHub</a></li>
              <li><a href="#support">📞 Contact Support</a></li>
              <li><a href="#privacy">🔒 Privacy Policy</a></li>
              <li><a href="#terms">📜 Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact Us</h3>
            <div className="contact-info">
              <p>📧 info@internshiphub.edu.in</p>
            </div>
          </div>

          <div className="footer-column">
            <h3>Stay Connected</h3>
            <p className="newsletter-text">
              Subscribe to our newsletter for updates on new features, success stories, and community news.
            </p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit">→</button>
            </div>
            <div className="social-links">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="#facebook">f</a>
                <a href="#instagram">📷</a>
                <a href="#linkedin">in</a>
                <a href="#youtube">▶</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-stats">
            <span>👥 5.5K+ Users</span>
            <span>❤️ 3K+ Students Helped</span>
            <span>🔒 100% Secure</span>
          </div>

          <p className="copyright">© 2024 InternshipHub. All rights reserved.</p>

          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookie">Cookie Policy</a>
          </div>

          <p className="made-with">Made with ❤️ for Student Growth</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
