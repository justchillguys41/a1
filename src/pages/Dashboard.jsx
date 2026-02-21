import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI } from '../services/api';
import { showToast } from '../components/Toast';
import Navbar from '../components/Navbar';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data);
      if (response.data.length > 0) {
        setSelectedResume(response.data[0]);
      }
    } catch (error) {
      showToast('Failed to fetch resumes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.name}!</h1>
            <p>Here's your resume performance overview</p>
          </div>
          <button className="btn-primary" onClick={() => navigate('/upload')}>
            Upload New Resume
          </button>
        </div>

        {resumes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <h2>No Resumes Yet</h2>
            <p>Upload your first resume to get started with ATS analysis</p>
            <button className="btn-primary" onClick={() => navigate('/upload')}>
              Upload Resume
            </button>
          </div>
        ) : (
          <>
            <div className="resume-selector">
              <label>Select Resume:</label>
              <select
                value={selectedResume?._id}
                onChange={(e) => {
                  const resume = resumes.find(r => r._id === e.target.value);
                  setSelectedResume(resume);
                }}
              >
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {new Date(resume.createdAt).toLocaleDateString()} - Score: {resume.atsScore || 'N/A'}
                  </option>
                ))}
              </select>
            </div>

            {selectedResume && (
              <>
                <div className="metrics-grid">
                  <div className="metric-card score-card">
                    <h3>Overall ATS Score</h3>
                    <div className="score-circle">
                      <svg viewBox="0 0 200 200">
                        <circle
                          cx="100"
                          cy="100"
                          r="80"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="20"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r="80"
                          fill="none"
                          stroke={getScoreColor(selectedResume.atsScore || 0)}
                          strokeWidth="20"
                          strokeDasharray={`${(selectedResume.atsScore || 0) * 5.03} 503`}
                          strokeLinecap="round"
                          transform="rotate(-90 100 100)"
                        />
                      </svg>
                      <div className="score-value">
                        <span className="score-number">{selectedResume.atsScore || 0}</span>
                        <span className="score-label">{getScoreLabel(selectedResume.atsScore || 0)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="metric-card">
                    <h3>Ranking</h3>
                    <div className="ranking-display">
                      <div className="rank-number">Top {selectedResume.ranking || 'N/A'}%</div>
                      <p>Among all analyzed resumes</p>
                    </div>
                  </div>

                  <div className="metric-card">
                    <h3>Interview Probability</h3>
                    <div className="probability-display">
                      <div className="probability-bar">
                        <div
                          className="probability-fill"
                          style={{
                            width: `${selectedResume.interviewProbability || 0}%`,
                            backgroundColor: getScoreColor(selectedResume.interviewProbability || 0)
                          }}
                        ></div>
                      </div>
                      <span className="probability-value">{selectedResume.interviewProbability || 0}%</span>
                    </div>
                  </div>
                </div>

                <div className="section-scores">
                  <h2>Section-wise Scores</h2>
                  <div className="scores-grid">
                    {selectedResume.sectionScores && Object.entries(selectedResume.sectionScores).map(([section, score]) => (
                      <div key={section} className="section-score-card">
                        <div className="section-header">
                          <span className="section-name">{section}</span>
                          <span className="section-value">{score}%</span>
                        </div>
                        <div className="section-bar">
                          <div
                            className="section-fill"
                            style={{
                              width: `${score}%`,
                              backgroundColor: getScoreColor(score)
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="heatmap-section">
                  <h2>Resume Heatmap</h2>
                  <div className="heatmap-container">
                    {selectedResume.heatmapData && selectedResume.heatmapData.length > 0 ? (
                      <div className="heatmap-grid">
                        {selectedResume.heatmapData.map((item, index) => (
                          <div
                            key={index}
                            className="heatmap-item"
                            style={{
                              backgroundColor: `rgba(102, 126, 234, ${item.importance / 100})`
                            }}
                          >
                            <span className="heatmap-label">{item.section}</span>
                            <span className="heatmap-score">{item.importance}%</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="no-data">No heatmap data available</p>
                    )}
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="btn-secondary" onClick={() => navigate('/analyze')}>
                    Analyze with Job Description
                  </button>
                  <button className="btn-secondary" onClick={() => navigate('/compare')}>
                    Compare Resumes
                  </button>
                  <button className="btn-secondary" onClick={() => navigate('/coach')}>
                    AI Career Coach
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
