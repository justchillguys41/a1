import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { showToast } from '../components/Toast';
import Navbar from '../components/Navbar';
import '../styles/Upload.css';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if (!validTypes.includes(selectedFile.type)) {
      showToast('Please upload a PDF or DOCX file', 'error');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      showToast('File size should be less than 5MB', 'error');
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      showToast('Please select a file first', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);

    setLoading(true);
    try {
      const response = await resumeAPI.upload(formData);
      showToast('Resume uploaded successfully!', 'success');
      navigate('/dashboard');
    } catch (error) {
      showToast(error.response?.data?.message || 'Upload failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <Navbar />

      <div className="upload-container">
        <div className="upload-header">
          <h1>Upload Your Resume</h1>
          <p>Upload your resume in PDF or DOCX format for ATS analysis</p>
        </div>

        <div className="upload-card">
          <div
            className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              accept=".pdf,.docx"
              onChange={handleChange}
              style={{ display: 'none' }}
            />

            <div className="upload-icon">📄</div>

            {file ? (
              <div className="file-info">
                <p className="file-name">{file.name}</p>
                <p className="file-size">{(file.size / 1024).toFixed(2)} KB</p>
                <button
                  className="btn-change"
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  Change File
                </button>
              </div>
            ) : (
              <>
                <h3>Drag and drop your resume here</h3>
                <p>or</p>
                <label htmlFor="file-upload" className="btn-browse">
                  Browse Files
                </label>
                <p className="upload-hint">Supported formats: PDF, DOCX (Max 5MB)</p>
              </>
            )}
          </div>

          {file && (
            <button
              className="btn-primary btn-upload"
              onClick={handleUpload}
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Upload and Analyze'}
            </button>
          )}
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>ATS Scoring</h3>
            <p>Get detailed ATS compatibility score with section-wise analysis</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Insights</h3>
            <p>Receive AI-powered feedback and suggestions for improvement</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Heatmap Analysis</h3>
            <p>Visual heatmap showing which sections need attention</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Job Matching</h3>
            <p>Compare your resume against specific job descriptions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
