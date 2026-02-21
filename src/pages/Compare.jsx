import { useState, useEffect } from 'react';
import { resumeAPI } from '../services/api';
import { showToast } from '../components/Toast';
import Navbar from '../components/Navbar';
import '../styles/Compare.css';

const Compare = () => {
  const [resumes, setResumes] = useState([]);
  const [resume1, setResume1] = useState('');
  const [resume2, setResume2] = useState('');
  const [loading, setLoading] = useState(false);
  const [comparison, setComparison] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data);
    } catch (error) {
      showToast('Failed to fetch resumes', 'error');
    }
  };

  const handleCompare = async () => {
    if (!resume1 || !resume2) {
      showToast('Please select both resumes', 'error');
      return;
    }

    if (resume1 === resume2) {
      showToast('Please select different resumes', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await resumeAPI.compare({
        resume1Id: resume1,
        resume2Id: resume2,
      });
      setComparison(response.data);
      showToast('Comparison completed!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Comparison failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="compare-page">
      <Navbar />

      <div className="compare-container">
        <div className="compare-header">
          <h1>Compare Resumes</h1>
          <p>Analyze differences between two resume versions</p>
        </div>

        <div className="compare-form">
          <div className="compare-selectors">
            <div className="form-group">
              <label>First Resume</label>
              <select
                value={resume1}
                onChange={(e) => setResume1(e.target.value)}
              >
                <option value="">Select first resume...</option>
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {new Date(resume.createdAt).toLocaleDateString()} - Score: {resume.atsScore || 'N/A'}
                  </option>
                ))}
              </select>
            </div>

            <div className="vs-divider">VS</div>

            <div className="form-group">
              <label>Second Resume</label>
              <select
                value={resume2}
                onChange={(e) => setResume2(e.target.value)}
              >
                <option value="">Select second resume...</option>
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {new Date(resume.createdAt).toLocaleDateString()} - Score: {resume.atsScore || 'N/A'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            className="btn-primary"
            onClick={handleCompare}
            disabled={loading}
          >
            {loading ? 'Comparing...' : 'Compare Resumes'}
          </button>
        </div>

        {comparison && (
          <div className="comparison-results">
            <div className="comparison-grid">
              <div className="comparison-card">
                <h3>First Resume</h3>
                <div className="score-display">
                  <div
                    className="score-circle-small"
                    style={{ borderColor: getScoreColor(comparison.resume1Score) }}
                  >
                    {comparison.resume1Score}
                  </div>
                </div>
                <p className="upload-date">
                  Uploaded: {new Date(comparison.resume1Date).toLocaleDateString()}
                </p>
              </div>

              <div className="comparison-card">
                <h3>Second Resume</h3>
                <div className="score-display">
                  <div
                    className="score-circle-small"
                    style={{ borderColor: getScoreColor(comparison.resume2Score) }}
                  >
                    {comparison.resume2Score}
                  </div>
                </div>
                <p className="upload-date">
                  Uploaded: {new Date(comparison.resume2Date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="improvement-section">
              <h2>Score Improvement</h2>
              <div className="improvement-display">
                <div className="improvement-value">
                  {comparison.improvement > 0 ? '+' : ''}{comparison.improvement}
                </div>
                <p className={comparison.improvement > 0 ? 'improvement-positive' : 'improvement-negative'}>
                  {comparison.improvement > 0
                    ? 'Great! Your score improved'
                    : comparison.improvement < 0
                    ? 'Score decreased'
                    : 'No change in score'
                  }
                </p>
              </div>
            </div>

            {comparison.sectionComparison && (
              <div className="section-comparison">
                <h2>Section-wise Comparison</h2>
                <div className="sections-grid">
                  {Object.entries(comparison.sectionComparison).map(([section, data]) => (
                    <div key={section} className="section-compare-card">
                      <h4>{section}</h4>
                      <div className="section-scores-compare">
                        <div className="score-col">
                          <span className="score-label">Resume 1</span>
                          <span className="score-value">{data.resume1}%</span>
                        </div>
                        <div className="score-col">
                          <span className="score-label">Resume 2</span>
                          <span className="score-value">{data.resume2}%</span>
                        </div>
                        <div className="score-col">
                          <span className="score-label">Difference</span>
                          <span className={`score-value ${data.difference > 0 ? 'positive' : data.difference < 0 ? 'negative' : ''}`}>
                            {data.difference > 0 ? '+' : ''}{data.difference}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {comparison.insights && comparison.insights.length > 0 && (
              <div className="insights-section">
                <h2>Key Insights</h2>
                <ul className="insights-list">
                  {comparison.insights.map((insight, index) => (
                    <li key={index}>{insight}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Compare;
