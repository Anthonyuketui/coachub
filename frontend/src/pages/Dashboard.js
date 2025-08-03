// Enhanced Dashboard.js with CoachHub styling
import React, { useEffect, useRef, useState } from "react";
import api from "../utils/axiosConfig";
import PhotoUpload from "../components/PhotoUpload";

function Dashboard() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", goal: "" });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const response = await api.get("/clients");
      setClients(response.data);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("⚠️ Could not fetch clients.");
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      if (editingId) {
        await api.put(`/clients/${editingId}`, form);
      } else {
        await api.post("/clients", form);
      }
      setForm({ name: "", email: "", goal: "" });
      setEditingId(null);
      fetchClients();
    } catch (err) {
      console.error("Submit Error:", err);
      setError("❌ Could not submit client.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClientDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client and all their progress photos?")) return;
    try {
      await api.delete(`/clients/${id}`);
      setClients((prev) => prev.filter((client) => client.id !== id));
    } catch (err) {
      console.error("Delete Error:", err);
      alert("❌ Could not delete client.");
    }
  };

  const handleClientEdit = (client) => {
    setForm({ name: client.name, email: client.email, goal: client.goal });
    setEditingId(client.id);
    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleCancelEdit = () => {
    setForm({ name: "", email: "", goal: "" });
    setEditingId(null);
  };

  return (
    <div
      className="min-vh-100"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%)",
        color: "#f0f0f0",
        fontFamily: "'Inter', 'Segoe UI', sans-serif"
      }}
    >
      <div className="container-fluid py-4 px-3 px-md-4">
        
        {/* Header Section */}
        <header className="text-center mb-5">
          <div className="d-flex align-items-center justify-content-center mb-3">
            <i className="bi bi-trophy-fill me-3" style={{ 
              fontSize: '2.5rem', 
              color: '#9b7e42',
              filter: 'drop-shadow(0 0 10px rgba(155, 126, 66, 0.3))'
            }}></i>
            <div>
              <h1 className="fw-bold mb-0" style={{ 
                color: "#ffffff",
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)'
              }}>
                ShredVarsity
              </h1>
              <h2 className="fw-semibold mb-0" style={{ 
                color: "#9b7e42",
                fontSize: 'clamp(1.2rem, 3vw, 1.8rem)'
              }}>
                CoachHub
              </h2>
            </div>
          </div>
          <p className="lead mb-4" style={{ 
            color: '#b0b0b0',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)'
          }}>
            Professional client management and progress tracking
          </p>
          
          {/* Dashboard Stats */}
          <div className="row g-3 justify-content-center">
            <div className="col-auto">
              <div className="d-flex align-items-center px-3 py-2 rounded-3" style={{ 
                background: 'rgba(155, 126, 66, 0.1)',
                border: '1px solid rgba(155, 126, 66, 0.2)'
              }}>
                <i className="bi bi-people-fill me-2" style={{ color: '#9b7e42' }}></i>
                <span className="fw-semibold">{clients.length} Active Clients</span>
              </div>
            </div>
            <div className="col-auto">
              <div className="d-flex align-items-center px-3 py-2 rounded-3" style={{ 
                background: 'rgba(155, 126, 66, 0.1)',
                border: '1px solid rgba(155, 126, 66, 0.2)'
              }}>
                <i className="bi bi-camera-fill me-2" style={{ color: '#9b7e42' }}></i>
                <span className="fw-semibold">Progress Tracking</span>
              </div>
            </div>
          </div>
        </header>

        {/* Client Management Form */}
        <div
          ref={formRef}
          className="card shadow-lg border-0 mb-5"
          style={{
            background: "rgba(0,0,0,0.9)",
            backdropFilter: "blur(20px)",
            borderRadius: "24px",
            border: "1px solid rgba(155, 126, 66, 0.2)",
            maxWidth: "1200px",
            margin: "0 auto"
          }}
        >
          <div className="card-body p-4 p-md-5">
            <div className="d-flex align-items-center mb-4">
              <i className="bi bi-person-plus-fill me-3" style={{ 
                fontSize: '1.5rem', 
                color: '#9b7e42' 
              }}></i>
              <h4 className="text-light fw-bold mb-0">
                {editingId ? "✏️ Edit Client Details" : "➕ Add New Client"}
              </h4>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="row g-4">
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-light mb-2">
                    <i className="bi bi-person me-2"></i>Client Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter client's full name"
                    value={form.name}
                    onChange={handleFormChange}
                    required
                    className="form-control form-control-lg"
                    style={{
                      background: "#1a1a1a",
                      color: "#fff",
                      border: "2px solid #333333",
                      borderRadius: "12px",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#9b7e42';
                      e.target.style.boxShadow = '0 0 0 3px rgba(155, 126, 66, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#333333';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-light mb-2">
                    <i className="bi bi-envelope me-2"></i>Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="client@example.com"
                    value={form.email}
                    onChange={handleFormChange}
                    required
                    className="form-control form-control-lg"
                    style={{
                      background: "#1a1a1a",
                      color: "#fff",
                      border: "2px solid #333333",
                      borderRadius: "12px",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#9b7e42';
                      e.target.style.boxShadow = '0 0 0 3px rgba(155, 126, 66, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#333333';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold text-light mb-2">
                    <i className="bi bi-bullseye me-2"></i>Fitness Goal
                  </label>
                  <input
                    type="text"
                    name="goal"
                    placeholder="Weight loss, muscle gain, etc."
                    value={form.goal}
                    onChange={handleFormChange}
                    required
                    className="form-control form-control-lg"
                    style={{
                      background: "#1a1a1a",
                      color: "#fff",
                      border: "2px solid #333333",
                      borderRadius: "12px",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#9b7e42';
                      e.target.style.boxShadow = '0 0 0 3px rgba(155, 126, 66, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#333333';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>
              
              <div className="mt-4 d-flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="btn btn-lg fw-semibold"
                  disabled={submitting}
                  style={{
                    background: "linear-gradient(to right, #9b7e42 0%, #9b7e42 100%)",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    padding: "12px 24px",
                    boxShadow: "0 4px 15px rgba(155, 126, 66, 0.3)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => !submitting && (e.target.style.transform = 'translateY(-2px)', e.target.style.boxShadow = '0 6px 20px rgba(155, 126, 66, 0.4)')}
                  onMouseOut={(e) => !submitting && (e.target.style.transform = 'translateY(0)', e.target.style.boxShadow = '0 4px 15px rgba(155, 126, 66, 0.3)')}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className={`bi ${editingId ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
                      {editingId ? "Update Client" : "Add Client"}
                    </>
                  )}
                </button>
                
                {editingId && (
                  <button 
                    type="button" 
                    className="btn btn-outline-light btn-lg"
                    onClick={handleCancelEdit}
                    style={{ borderRadius: "12px" }}
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Cancel
                  </button>
                )}
              </div>
              
              {error && (
                <div className="alert alert-danger d-flex align-items-center mt-4" style={{ 
                  borderRadius: '12px',
                  backgroundColor: 'rgba(220, 53, 69, 0.1)',
                  border: '1px solid rgba(220, 53, 69, 0.2)',
                  color: '#ff6b6b'
                }}>
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Client Grid */}
        <div className="text-center mb-4">
          <h3 className="fw-bold text-light mb-2">
            <i className="bi bi-people-fill me-2" style={{ color: '#9b7e42' }}></i>
            Your Clients
          </h3>
          <p className="text-muted">Track progress and manage transformations</p>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border mb-3" style={{ 
              width: "3rem", 
              height: "3rem",
              color: "#9b7e42"
            }} />
            <p className="text-muted">Loading your clients...</p>
          </div>
        ) : clients.length === 0 ? (
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="bi bi-person-plus" style={{ 
                fontSize: '4rem', 
                color: '#666',
                opacity: 0.5
              }}></i>
            </div>
            <h4 className="text-muted mb-3">No clients yet</h4>
            <p className="text-muted">Add your first client to start tracking their transformation journey</p>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
            {clients.map((client) => (
              <div className="col" key={client.id}>
                <div
                  className="card h-100 shadow-lg border-0"
                  style={{
                    background: "rgba(26, 26, 26, 0.95)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "20px",
                    border: "1px solid rgba(155, 126, 66, 0.1)",
                    color: "#fff",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(155, 126, 66, 0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                  }}
                >
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="rounded-circle p-2 me-3" style={{ 
                        background: 'rgba(155, 126, 66, 0.1)',
                        border: '1px solid rgba(155, 126, 66, 0.2)'
                      }}>
                        <i className="bi bi-person-fill" style={{ 
                          color: "#9b7e42",
                          fontSize: '1.2rem'
                        }}></i>
                      </div>
                      <div>
                        <h5 className="fw-bold mb-0" style={{ color: '#ffffff' }}>
                          {client.name}
                        </h5>
                        <small className="text-muted">Active Client</small>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <i className="bi bi-bullseye me-2" style={{ color: '#9b7e42' }}></i>
                        <span className="fw-semibold" style={{ color: '#e0e0e0' }}>Goal:</span>
                      </div>
                      <p className="mb-0 ps-3" style={{ color: '#b0b0b0' }}>
                        {client.goal}
                      </p>
                    </div>
                    
                    <div className="mb-4">
                      <div className="d-flex align-items-center mb-2">
                        <i className="bi bi-envelope me-2" style={{ color: '#9b7e42' }}></i>
                        <span className="fw-semibold" style={{ color: '#e0e0e0' }}>Contact:</span>
                      </div>
                      <p className="mb-0 ps-3 text-break" style={{ 
                        color: '#b0b0b0',
                        fontSize: '0.9rem'
                      }}>
                        {client.email}
                      </p>
                    </div>
                    
                    <div className="d-flex gap-2 mb-3">
                      <button 
                        className="btn btn-sm flex-fill"
                        onClick={() => handleClientEdit(client)}
                        style={{
                          background: 'rgba(155, 126, 66, 0.1)',
                          color: '#9b7e42',
                          border: '1px solid rgba(155, 126, 66, 0.2)',
                          borderRadius: '8px'
                        }}
                      >
                        <i className="bi bi-pencil me-1"></i>
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm"
                        onClick={() => handleClientDelete(client.id)}
                        style={{
                          background: 'rgba(220, 53, 69, 0.1)',
                          color: '#dc3545',
                          border: '1px solid rgba(220, 53, 69, 0.2)',
                          borderRadius: '8px'
                        }}
                      >
                        <i className="bi bi-trash me-1"></i>
                        Delete
                      </button>
                    </div>
                  </div>
                  
                  <div className="card-body pt-0">
                    <div className="border-top" style={{ borderColor: 'rgba(155, 126, 66, 0.1) !important' }}>
                      <div className="pt-3">
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-camera-fill me-2" style={{ color: '#9b7e42' }}></i>
                          <span className="fw-semibold" style={{ color: '#e0e0e0' }}>Progress Photos</span>
                        </div>
                        <PhotoUpload clientId={client.id} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;