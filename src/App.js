import React, { useState } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useNavigate 
} from 'react-router-dom';

// --- 1. IMPORT ALL YOUR COMPONENTS ---
import Dashboard from './Dashboard.jsx'; // This is your ROLE SELECTION page
import Login from './Login.jsx';
import ParentDashboard from './ParentDashboard.jsx';
import AdminDashboard from './AdminDashboard.jsx'; 
// import UserDashboard from './UserDashboard.jsx'; // For the 'user' role

function App() {
  // This state is from your old file. It will hold the selected role.
  const [selectedRole, setSelectedRole] = useState(null);

  // --- 2. WRAPPER COMPONENTS ---
  // We must create these "wrapper" components to use the `useNavigate` hook,
  // which is how we navigate between pages.

  /**
   * This wrapper renders your Role Selection page (Dashboard.jsx)
   * It handles what happens when a role is clicked.
   */
  function HomeWrapper() {
    const navigate = useNavigate(); // Get the navigation function

    // This function will be passed to your Dashboard component
    const handleRoleSelect = (role) => {
      setSelectedRole(role); // Set the role in our App state
      navigate('/login');    // Navigate to the /login page
    };

    // Your Dashboard.jsx component expects a prop called `onNavigateToLogin`
    return <Dashboard onNavigateToLogin={handleRoleSelect} />;
  }

  /**
   * This wrapper renders your Login page (Login.jsx)
   * It handles what happens when the "Back" button is clicked.
   */
  function LoginWrapper() {
    const navigate = useNavigate(); // Get the navigation function

    // This function will be passed to your Login component
    const handleBack = () => {
      setSelectedRole(null); // Clear the role
      navigate('/');         // Navigate back to the home page
    };

    // Your Login.jsx component expects `selectedRole` and `onBack` props
    return <Login selectedRole={selectedRole} onBack={handleBack} />;
  }

  // --- 3. ROUTER SETUP ---
  return (
    <Router>
      <Routes>
        {/* Path "/": The main page is your Role Selection (HomeWrapper) */}
        <Route path="/" element={<HomeWrapper />} />

        {/* Path "/login": The login page (LoginWrapper) */}
        <Route path="/login" element={<LoginWrapper />} />

        {/* --- Dashboard Routes --- */}
        {/* Your Login.jsx will redirect to these paths after successful login */}

        <Route path="/parent-dashboard" element={<ParentDashboard />} />
        
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        
        {/* IMPORTANT: Your Login.jsx redirects the 'user' role to '/dashboard'.
           You must create a new component (e.g., UserDashboard.jsx) for this.
           It should NOT be your role-selection Dashboard.
        */}
        {/* <Route path="/dashboard" element={<UserDashboard />} /> */}

        {/* Fallback route: any unknown URL goes back to the home page */}
        <Route path="*" element={<HomeWrapper />} />
      </Routes>
    </Router>
  );
}

export default App;

