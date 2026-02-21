import { useState, useEffect, useRef } from 'react';
import { resumeAPI, aiAPI } from '../services/api';
import { showToast } from '../components/Toast';
import Navbar from '../components/Navbar';
import '../styles/Coach.css';

const Coach = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI Career Coach. I can help you with resume optimization, interview preparation, career advice, and more. How can I assist you today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchResumes = async () => {
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data);
      if (response.data.length > 0) {
        setSelectedResume(response.data[0]._id);
      }
    } catch (error) {
      showToast('Failed to fetch resumes', 'error');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!input.trim()) {
      return;
    }

    if (!selectedResume) {
      showToast('Please select a resume first', 'error');
      return;
    }

    const userMessage = {
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await aiAPI.chatCoach({
        resumeId: selectedResume,
        question: input,
      });

      const assistantMessage = {
        role: 'assistant',
        content: response.data.answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to get response', 'error');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'How can I improve my resume?',
    'What skills should I add for a software engineer role?',
    'How do I prepare for technical interviews?',
    'What are common ATS mistakes?',
  ];

  return (
    <div className="coach-page">
      <Navbar />

      <div className="coach-container">
        <div className="coach-header">
          <h1>AI Career Coach</h1>
          <p>Get personalized career guidance and resume insights</p>
        </div>

        <div className="coach-layout">
          <div className="chat-sidebar">
            <div className="resume-selector-box">
              <label>Resume Context</label>
              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
              >
                <option value="">No resume selected</option>
                {resumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {new Date(resume.createdAt).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="quick-questions">
              <h3>Quick Questions</h3>
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  className="quick-question-btn"
                  onClick={() => setInput(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div className="chat-main">
            <div className="chat-messages">
              {messages.map((message, index) => (
                <div key={index} className={`message ${message.role}`}>
                  <div className="message-avatar">
                    {message.role === 'assistant' ? '🤖' : '👤'}
                  </div>
                  <div className="message-content">
                    <p>{message.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="message assistant">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about your career or resume..."
                rows={3}
                disabled={loading}
              />
              <button
                className="btn-send"
                onClick={handleSend}
                disabled={loading || !input.trim()}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Coach;
