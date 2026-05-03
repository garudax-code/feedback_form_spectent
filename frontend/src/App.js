import React, { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleFeedbackSubmitted = () => {
    // Increment trigger to refresh the feedback list
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <FeedbackForm onFeedbackSubmitted={handleFeedbackSubmitted} />
        <FeedbackList refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

export default App;