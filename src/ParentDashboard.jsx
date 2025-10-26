import React, { useState, useEffect } from 'react';
import './ParentDashboard.css';

function ParentDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const parentEmail = localStorage.getItem('user_email');

    if (parentEmail) {
      fetch('http://localhost:5000/api/my-students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parent_email: parentEmail }),
      })
        .then(res => res.json())
        .then(data => {
          setStudents(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching student data:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem('user_email');
    window.location.href = '/login'; // Redirects to login page
  };

  if (loading) {
    return <div className="dashboard-loading">Loading Student Data...</div>;
  }

  return (
    <div className="dashboard-body">
      <header className="dashboard-header">
        <div className="dashboard-title">
          <h1>👨‍👩‍👧 Parent Dashboard</h1>
          <p className="welcome-text">
            Welcome back, {localStorage.getItem('user_email') || 'Parent'}
          </p>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-main">
        <h2>Your Student(s)</h2>
        {students.length > 0 ? (
          <div className="student-list">
            {students.map((student) => (
              <div key={student.email} className="student-card">
                <div className="student-header">
                  <h3>{student.name}</h3>
                  <p className="student-email">{student.email}</p>
                </div>
                <div className="student-details">
                  <div className="detail-item">
                    <strong>Attendance</strong>
                    <span>{student.attendance}%</span>
                  </div>
                  <div className="detail-item">
                    <strong>CGPA</strong>
                    <span>{student.cgpa}</span>
                  </div>
                  <div className="detail-item fees">
                    <strong>Fees Pending</strong>
                    <span>${student.fees_pending}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-students">No students linked to your account.</p>
        )}

        <div className="voicebot-container">
          <h3>🎤 Smart Voice Assistant</h3>
          <p>Click below and ask about your student’s performance.</p>
          <button className="voice-button">Start Listening</button>
          <div className="voice-status">Awaiting command...</div>
        </div>
      </main>

      <footer className="dashboard-footer">
        <p>© 2025 EduVoice System | Designed for Parents</p>
      </footer>
    </div>
  );
}

export default ParentDashboard;
