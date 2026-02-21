import { useState, useEffect } from 'react';
import { resumeAPI } from '../services/api';
import { showToast } from '../components/Toast';
import Navbar from '../components/Navbar';
import '../styles/Analyze.css';

const Analyze = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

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

  const handleAnalyze = async () => {
    if (!selectedResume) {
      showToast('Please select a resume', 'error');
      return;
    }

    if (!jobDescription.trim()) {
      showToast('Please enter a job description', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await resumeAPI.analyze({
        resumeId: selectedResume,
        jobDescription: jobDescription,
      });
      setResult(response.data);
      showToast('Analysis completed!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Analysis failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">
      <Navbar />

      <div className="analyze-container">
        <div className="analyze-header">
          <h1>Analyze Resume Against Job Description</h1>
          <p>Get detailed insights on how well your resume matches the job requirements</p>
        </div>

        <div className="analyze-form-section">
          <div className="form-card">
            <div className="form-group">
              <label>Select Resume</label>
              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
              >
                <option value="">Choose a resume...</option>
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    Uploaded on {new Date(resume.createdAt).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Job Description</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the complete job description here..."
                rows={12}
              />
            </div>

            <button
              className="btn-primary"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? 'Analyzing...' : 'Analyze Match'}
            </button>
          </div>
        </div>

        {result && (
          <div className="results-section">
            <h2>Analysis Results</h2>

            <div className="results-grid">
              <div className="result-card highlight-card">
                <h3>Match Score</h3>
                <div className="match-score">
                  {result.matchScore || 0}%
                </div>
              </div>

              <div className="result-card">
                <h3>Interview Probability</h3>
                <div className="probability-meter">
                  <div
                    className="probability-bar-fill"
                    style={{ width: `${result.interviewProbability || 0}%` }}
                  ></div>
                </div>
                <p className="probability-text">{result.interviewProbability || 0}%</p>
              </div>
            </div>

            {result.matchedKeywords && result.matchedKeywords.length > 0 && (
              <div className="keywords-section">
                <h3>Matched Keywords</h3>
                <div className="keywords-grid">
                  {result.matchedKeywords.map((keyword, index) => (
                    <span key={index} className="keyword-tag matched">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.missingKeywords && result.missingKeywords.length > 0 && (
              <div className="keywords-section">
                <h3>Missing Keywords</h3>
                <div className="keywords-grid">
                  {result.missingKeywords.map((keyword, index) => (
                    <span key={index} className="keyword-tag missing">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.recruiterFeedback && (
              <div className="feedback-section">
                <h3>AI Recruiter Feedback</h3>
                <div className="feedback-content">
                  <p>{result.recruiterFeedback}</p>
                </div>
              </div>
            )}

            {result.suggestions && result.suggestions.length > 0 && (
              <div className="suggestions-section">
                <h3>Improvement Suggestions</h3>
                <ul className="suggestions-list">
                  {result.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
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

export default Analyze;
