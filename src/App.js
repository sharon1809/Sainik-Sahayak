import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [schemes, setSchemes] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');

  // Fetch data when component mounts
  useEffect(() => {
    fetchSchemes();
    fetchHospitals();
  }, []);

  const fetchSchemes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/schemes');
      setSchemes(response.data);
    } catch (error) {
      console.error('Error fetching schemes:', error);
    }
  };

  const fetchHospitals = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/hospitals');
      setHospitals(response.data);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  };

  const handleApply = async (schemeId) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/apply', {
        schemeId: schemeId,
        applicantName: 'Test User', // We'll make this dynamic later
        serviceNumber: 'SN123456'
      });
      
      if (response.data.success) {
        alert(`Application submitted! Your application ID is: ${response.data.applicationId}`);
      }
    } catch (error) {
      alert('Error submitting application');
    }
    setLoading(false);
  };

  const joinQueue = async (hospitalId) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/join-queue', {
        hospitalId: hospitalId,
        department: 'General',
        patientName: 'Test Patient'
      });
      
      if (response.data.success) {
        alert(`Added to queue! Your number is: ${response.data.queueNumber}. Estimated wait: ${response.data.estimatedWait}`);
      }
    } catch (error) {
      alert('Error joining queue');
    }
    setLoading(false);
  };

  // Simple translation object
  const translations = {
    en: {
      title: 'Sainik Sahayak - Military Welfare System',
      dashboard: 'Dashboard',
      schemes: 'Welfare Schemes',
      hospitals: 'Hospital Services',
      apply: 'Apply Now',
      joinQueue: 'Join Queue'
    },
    hi: {
      title: 'सैनिक सहायक - सैन्य कल्याण प्रणाली',
      dashboard: 'डैशबोर्ड',
      schemes: 'कल्याण योजनाएं',
      hospitals: 'अस्पताल सेवाएं',
      apply: 'अभी आवेदन करें',
      joinQueue: 'कतार में शामिल हों'
    }
  };

  const t = translations[language];

  // Voice support function
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>{t.title}</h1>
        <div className="language-selector">
          <button 
            onClick={() => setLanguage('en')}
            className={language === 'en' ? 'active' : ''}
          >
            English
          </button>
          <button 
            onClick={() => setLanguage('hi')}
            className={language === 'hi' ? 'active' : ''}
          >
            हिंदी
          </button>
          <button 
            onClick={() => speakText(t.title)}
            className="voice-btn"
            title="Listen to page title"
          >
            🔊
          </button>
        </div>
      </header>

      <nav className="nav-bar">
        <button onClick={() => setCurrentPage('dashboard')} className={currentPage === 'dashboard' ? 'active' : ''}>
          {t.dashboard}
        </button>
        <button onClick={() => setCurrentPage('schemes')} className={currentPage === 'schemes' ? 'active' : ''}>
          {t.schemes}
        </button>
        <button onClick={() => setCurrentPage('hospitals')} className={currentPage === 'hospitals' ? 'active' : ''}>
          {t.hospitals}
        </button>
      </nav>

      <main className="main-content">
        {currentPage === 'dashboard' && (
          <div className="dashboard">
            <h2>Welcome to Military Welfare System</h2>
            <div className="quick-stats">
              <div className="stat-card">
                <h3>{schemes.length}</h3>
                <p>Available Schemes</p>
              </div>
              <div className="stat-card">
                <h3>{hospitals.length}</h3>
                <p>Partner Hospitals</p>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'schemes' && (
          <div className="schemes-section">
            <h2>{t.schemes}</h2>
            <div className="schemes-grid">
              {schemes.map(scheme => (
                <div key={scheme.id} className="scheme-card">
                  <h3>{scheme.name}</h3>
                  <p>{scheme.description}</p>
                  <div className="scheme-details">
                    <p><strong>Eligibility:</strong> {scheme.eligibility}</p>
                    <p><strong>Amount:</strong> {scheme.amount}</p>
                  </div>
                  <button 
                    onClick={() => handleApply(scheme.id)}
                    disabled={loading}
                    className="apply-btn"
                  >
                    {loading ? 'Processing...' : t.apply}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'hospitals' && (
          <div className="hospitals-section">
            <h2>{t.hospitals}</h2>
            <div className="hospitals-grid">
              {hospitals.map(hospital => (
                <div key={hospital.id} className="hospital-card">
                  <h3>{hospital.name}</h3>
                  <div className="queue-info">
                    <p><strong>Current Queue:</strong> {hospital.currentQueue} people</p>
                    <p><strong>Average Wait:</strong> {hospital.avgWaitTime}</p>
                    <p><strong>Departments:</strong> {hospital.departments.join(', ')}</p>
                  </div>
                  <button 
                    onClick={() => joinQueue(hospital.id)}
                    disabled={loading}
                    className="queue-btn"
                  >
                    {loading ? 'Joining...' : t.joinQueue}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;