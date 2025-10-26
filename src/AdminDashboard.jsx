import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

// --- MOCK DATA (for frontend-only demo) ---
const MOCK_DOCUMENTS = [
  "Financial_Report_Q3.pdf",
  "Employee_Handbook_v2.pdf",
  "Marketing_Strategy.pdf",
];

const MOCK_USERS = [
  { id: 1, email: "kavint2007@gmail.com", role: "admin", status: "Online" },
  { id: 2, email: "amrthes24@gmail.com", role: "parent", status: "Online" },
  { id: 3, email: "rishithavl15@gmail.com", role: "parent", status: "Offline" },
  { id: 4, email: "kavinkumart.cs24@bitsathy.ac.in", role: "user", status: "Offline" },
];
// ------------------------------------------

function AdminDashboard() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchDocuments();
    fetchUsers();
  }, []);

  const fetchDocuments = async () => {
    setMessage("Loading documents...");
    setTimeout(() => {
      setDocuments(MOCK_DOCUMENTS);
      setMessage("");
    }, 500);
  };

  const fetchUsers = async () => {
    setUsers(MOCK_USERS);
  };

  // === COUNT USERS BY ROLE ===
  const userCounts = users.reduce(
    (acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    },
    { admin: 0, parent: 0, user: 0 }
  );

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select a file first.");
      return;
    }
    setMessage("Uploading file...");
    setTimeout(() => {
      setMessage(`Uploaded ${selectedFile.name}`);
      setDocuments([...documents, selectedFile.name]);
      setSelectedFile(null);
    }, 1000);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    setSearchResults([
      { source: "Mock_Report.pdf", preview: `Found '${searchQuery}' in this document.` },
      { source: "Another_Doc.pdf", preview: `Another snippet with '${searchQuery}'.` },
    ]);
  };

  const handleDelete = (filename) => {
    if (!window.confirm(`Delete ${filename}?`)) return;
    setMessage(`Deleted ${filename}`);
    setDocuments(documents.filter((doc) => doc !== filename));
  };

  const handleDeleteAll = () => {
    if (!window.confirm("Are you sure you want to delete all documents?")) return;
    setMessage("Deleted all documents.");
    setDocuments([]);
  };

  const handleLogout = () => {
    window.location.href = "/login";
  };

  return (
    <div className="admin-body">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* --- USER SUMMARY CARDS --- */}
      <section className="summary-section">
        <div className="summary-card admin">
          <h3>Admins</h3>
          <p>{userCounts.admin}</p>
        </div>
        <div className="summary-card parent">
          <h3>Parents</h3>
          <p>{userCounts.parent}</p>
        </div>
        <div className="summary-card user">
          <h3>Users</h3>
          <p>{userCounts.user}</p>
        </div>
      </section>

      <main className="admin-main">
        {message && <div className="admin-message">{message}</div>}

        <div className="admin-grid">
          {/* --- LEFT COLUMN: DOCUMENT MANAGEMENT --- */}
          <div className="doc-management">
            <h2>📄 Document Management</h2>

            <div className="admin-card">
              <h3>1. Upload New Document</h3>
              <input type="file" accept=".pdf" onChange={handleFileChange} />
              <button onClick={handleUpload} disabled={!selectedFile}>
                Upload File
              </button>
            </div>

            <div className="admin-card">
              <h3>2. Search Documents</h3>
              <input
                type="text"
                placeholder="Search document content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button onClick={handleSearch}>Search</button>
              <div className="search-results">
                {searchResults.map((result, index) => (
                  <div key={index} className="result-item">
                    <strong>{result.source}</strong>
                    <p>{result.preview}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-card">
              <h3>3. Uploaded Documents</h3>
              <ul className="doc-list">
                {documents.length > 0 ? (
                  documents.map((doc, index) => (
                    <li key={index}>
                      <span>{doc}</span>
                      <button className="delete-btn" onClick={() => handleDelete(doc)}>
                        Delete
                      </button>
                    </li>
                  ))
                ) : (
                  <li>No documents found.</li>
                )}
              </ul>
            </div>

            <div className="admin-card danger-zone">
              <h3>Danger Zone</h3>
              <button className="delete-all-btn" onClick={handleDeleteAll}>
                Delete All Documents
              </button>
            </div>
          </div>

          {/* --- RIGHT COLUMN: USER STATUS --- */}
          <div className="user-status">
            <h2>👥 User Status</h2>
            <div className="admin-card">
              <h3>Active Users</h3>
              <table className="user-table">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`status-dot ${user.status.toLowerCase()}`}></span>
                        {user.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
