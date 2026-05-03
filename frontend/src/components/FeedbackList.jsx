import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaStar, FaRegStar, FaUser, FaEnvelope, FaCalendar } from 'react-icons/fa';
import { RotatingLines } from 'react-loader-spinner';
import '../styles/FeedbackList.css';

const FeedbackList = ({ refreshTrigger }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchFeedbacks();
    fetchStats();
  }, [refreshTrigger]);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/feedback/all');
      if (response.data.success) {
        setFeedbacks(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load feedbacks');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/feedback/stats');
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (err) {
      console.error('Stats error:', err);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? 
          <FaStar key={i} className="star filled" /> : 
          <FaRegStar key={i} className="star" />
      );
    }
    return <div className="stars">{stars}</div>;
  };

  if (loading && feedbacks.length === 0) {
    return (
      <div className="feedback-list-container">
        <div className="loading-container">
          <RotatingLines strokeColor="#6c63ff" width="50" />
          <p>Loading feedbacks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-list-container" id="feedback-list">
      {stats && (
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Feedbacks</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.averageRating?.toFixed(1) || 0}</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      )}
      
      <h2 className="list-title">
        <span>📋</span> Recent Feedbacks
      </h2>
      
      {error && <div className="error-banner">{error}</div>}
      
      {feedbacks.length === 0 ? (
        <div className="no-feedback">
          <p>No feedbacks yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="feedback-grid">
          {feedbacks.map((feedback) => (
            <div key={feedback._id} className="feedback-card">
              <div className="feedback-header">
                <div className="user-info">
                  <FaUser className="user-icon" />
                  <h3>{feedback.name}</h3>
                </div>
                {renderStars(feedback.rating)}
              </div>
              
              <div className="feedback-content">
                <p>{feedback.feedback}</p>
              </div>
              
              <div className="feedback-footer">
                <div className="email-info">
                  <FaEnvelope className="small-icon" />
                  <span>{feedback.email}</span>
                </div>
                <div className="date-info">
                  <FaCalendar className="small-icon" />
                  <span>{formatDate(feedback.submittedAt)}</span>
                </div>
              </div>
              
              <div className={`status-badge status-${feedback.status}`}>
                {feedback.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;