import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      login(data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column flex-lg-row" 
         style={{
           background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%)',
           fontFamily: "'Inter', 'Segoe UI', sans-serif"
         }}>
      
      {/* Left Side - Branding (Hidden on mobile) */}
      <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center position-relative min-vh-100"
           style={{
             background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
             borderRight: '1px solid rgba(155, 126, 66, 0.2)'
           }}>
        
        {/* Background Pattern */}
        <div className="position-absolute w-100 h-100" 
             style={{
               backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(155, 126, 66, 0.1) 0%, transparent 50%)',
               opacity: 0.5
             }}>
        </div>

        <div className="text-center px-3 px-xl-5 py-5">
          <div className="mb-4">
            <i className="bi bi-trophy-fill" style={{ 
              fontSize: 'clamp(3rem, 5vw, 4rem)',
              color: '#9b7e42',
              filter: 'drop-shadow(0 0 20px rgba(155, 126, 66, 0.5))'
            }}></i>
          </div>
          <h1 className="fw-bold mb-2" style={{ 
            color: '#ffffff',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)'
          }}>
            ShredVarsity
          </h1>
          <h2 className="fw-semibold mb-4" style={{ 
            color: '#9b7e42',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)'
          }}>
            CoachHub
          </h2>
          <p className="lead mb-5" style={{ 
            color: '#b0b0b0',
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)'
          }}>
            The professional platform where fitness coaches track client transformations with confidence
          </p>
          
          {/* Key Features */}
          <div className="row g-4 mt-4">
            <div className="col-12">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start mb-3">
                <i className="bi bi-camera-fill me-3 mt-1" style={{ 
                  color: '#9b7e42', 
                  fontSize: '1.5rem',
                  minWidth: '24px'
                }}></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1" style={{ color: '#ffffff', fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                    📈 Track Progress Like a Pro
                  </h5>
                  <p className="mb-0" style={{ 
                    color: '#d0d0d0', 
                    fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
                    lineHeight: '1.4'
                  }}>
                    Upload and manage client "before," "after," and progress photos — all in one organized dashboard. Visual transformation tracking has never been this effortless or impactful.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-12">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start mb-3">
                <i className="bi bi-people-fill me-3 mt-1" style={{ 
                  color: '#9b7e42', 
                  fontSize: '1.5rem',
                  minWidth: '24px'
                }}></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1" style={{ color: '#ffffff', fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                    👥 Stay Organized, Scale Confidently
                  </h5>
                  <p className="mb-0" style={{ 
                    color: '#d0d0d0', 
                    fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
                    lineHeight: '1.4'
                  }}>
                    Manage all your clients in one place — from names and goals to milestones and visual results. Say goodbye to scattered spreadsheets and lost progress pics.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-12">
              <div className="d-flex align-items-start justify-content-center justify-content-lg-start mb-3">
                <i className="bi bi-shield-fill-check me-3 mt-1" style={{ 
                  color: '#9b7e42', 
                  fontSize: '1.5rem',
                  minWidth: '24px'
                }}></i>
                <div className="text-start">
                  <h5 className="fw-bold mb-1" style={{ color: '#ffffff', fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                    🔐 Built for Trust, Powered by Security
                  </h5>
                  <p className="mb-0" style={{ 
                    color: '#d0d0d0', 
                    fontSize: 'clamp(0.85rem, 1.1vw, 0.95rem)',
                    lineHeight: '1.4'
                  }}>
                    Show your clients you're serious. With secure logins, encrypted data, and privacy-first photo storage, you coach with confidence — and your clients stay loyal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="col-12 col-lg-6 d-flex align-items-center justify-content-center p-3 p-md-4 p-lg-5 min-vh-100">
        <div className="w-100" style={{ maxWidth: '600px' }}>
          <div className="card shadow-lg border-0" 
               style={{
                 borderRadius: '24px',
                 background: 'rgba(0, 0, 0, 0.9)',
                 backdropFilter: 'blur(20px)',
                 border: '1px solid rgba(155, 126, 66, 0.2)'
               }}>
            
            {/* Mobile Header */}
            <div className="d-lg-none text-center pt-4 pb-2">
              <div className="mb-3">
                <i className="bi bi-trophy-fill" style={{ 
                  fontSize: 'clamp(2rem, 8vw, 2.5rem)',
                  color: '#9b7e42',
                  filter: 'drop-shadow(0 0 10px rgba(155, 126, 66, 0.5))'
                }}></i>
              </div>
              <h2 className="fw-bold mb-1" style={{ 
                color: '#ffffff',
                fontSize: 'clamp(1.3rem, 6vw, 1.6rem)'
              }}>
                ShredVarsity CoachHub
              </h2>
              <p className="mb-0" style={{ 
                color: '#b0b0b0',
                fontSize: 'clamp(0.9rem, 3vw, 1rem)'
              }}>
                Professional Coaching Platform
              </p>
            </div>

            {/* Desktop Header */}
            <div className="d-none d-lg-block text-center pt-4 pb-2">
              <h3 className="fw-bold mb-1" style={{ 
                color: '#ffffff',
                fontSize: 'clamp(1.5rem, 2vw, 1.75rem)'
              }}>
                Welcome Back, Coach
              </h3>
              <p className="mb-0" style={{ 
                color: '#b0b0b0',
                fontSize: 'clamp(0.9rem, 1.2vw, 1rem)'
              }}>
                Access your client dashboard
              </p>
            </div>

            {/* Form Section */}
            <div className="card-body p-3 p-md-4 p-lg-5">
              <form onSubmit={handleSubmit}>
                
                {/* Email Input */}
                <div className="mb-4">
                  <label htmlFor="email" className="form-label fw-semibold" style={{ 
                    color: '#e0e0e0',
                    fontSize: 'clamp(0.9rem, 1.2vw, 1rem)'
                  }}>
                    <i className="bi bi-envelope me-2"></i>Coach Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your coaching email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    style={{
                      borderRadius: '12px',
                      border: '2px solid #333333',
                      backgroundColor: '#1a1a1a',
                      color: '#ffffff',
                      transition: 'all 0.3s ease',
                      padding: 'clamp(10px, 2vw, 14px) 16px',
                      fontSize: 'clamp(0.9rem, 1.2vw, 1rem)'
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

                {/* Password Input */}
                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold" style={{ 
                    color: '#e0e0e0',
                    fontSize: 'clamp(0.9rem, 1.2vw, 1rem)'
                  }}>
                    <i className="bi bi-lock me-2"></i>Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="form-control form-control-lg"
                    placeholder="Enter your secure password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    style={{
                      borderRadius: '12px',
                      border: '2px solid #333333',
                      backgroundColor: '#1a1a1a',
                      color: '#ffffff',
                      transition: 'all 0.3s ease',
                      padding: 'clamp(10px, 2vw, 14px) 16px',
                      fontSize: 'clamp(0.9rem, 1.2vw, 1rem)'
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

                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger d-flex align-items-center mb-4" 
                       style={{ 
                         borderRadius: '12px', 
                         border: 'none',
                         backgroundColor: 'rgba(220, 53, 69, 0.1)',
                         color: '#ff6b6b',
                         borderLeft: '4px solid #dc3545',
                         fontSize: 'clamp(0.8rem, 1.1vw, 0.9rem)'
                       }}>
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                {/* Login Button */}
                <button 
                  type="submit" 
                  className="btn btn-lg w-100 fw-semibold mb-4" 
                  disabled={loading}
                  style={{
                    background: 'linear-gradient(to right, #9b7e42 0%, #9b7e42 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    color: 'white',
                    padding: 'clamp(12px, 2.5vw, 16px)',
                    fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)',
                    transition: 'all 0.3s ease',
                    transform: loading ? 'scale(0.98)' : 'scale(1)',
                    boxShadow: '0 4px 15px rgba(155, 126, 66, 0.3)'
                  }}
                  onMouseOver={(e) => !loading && (e.target.style.transform = 'scale(1.02)', e.target.style.boxShadow = '0 6px 20px rgba(155, 126, 66, 0.4)', e.target.style.background = 'linear-gradient(to right, #b8964f 0%, #b8964f 100%)')}
                  onMouseOut={(e) => !loading && (e.target.style.transform = 'scale(1)', e.target.style.boxShadow = '0 4px 15px rgba(155, 126, 66, 0.3)', e.target.style.background = 'linear-gradient(to right, #9b7e42 0%, #9b7e42 100%)')}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Accessing Dashboard...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Access Coach Dashboard
                    </>
                  )}
                </button>

                {/* Register Link */}
                <div className="text-center">
                  <p className="mb-0" style={{ 
                    color: '#b0b0b0',
                    fontSize: 'clamp(0.8rem, 1.1vw, 0.9rem)'
                  }}>
                    New to ShredVarsity CoachHub?{' '}
                    <Link 
                      to="/register" 
                      className="text-decoration-none fw-semibold"
                      style={{ 
                        color: '#9b7e42',
                        transition: 'color 0.3s ease'
                      }}
                      onMouseOver={(e) => e.target.style.color = '#b8964f'}
                      onMouseOut={(e) => e.target.style.color = '#9b7e42'}
                    >
                      Start Your Coaching Journey
                    </Link>
                  </p>
                </div>
              </form>

              {/* Features Preview - Mobile Only */}
              <div className="d-lg-none mt-4 pt-4" style={{ borderTop: '1px solid #333333' }}>
                <div className="row text-center g-3">
                  <div className="col-4">
                    <i className="bi bi-camera-fill mb-2" style={{ 
                      fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
                      color: '#9b7e42'
                    }}></i>
                    <small className="d-block" style={{ 
                      color: '#b0b0b0',
                      fontSize: 'clamp(0.7rem, 2.5vw, 0.8rem)'
                    }}>Progress Photos</small>
                  </div>
                  <div className="col-4">
                    <i className="bi bi-people-fill mb-2" style={{ 
                      fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
                      color: '#9b7e42'
                    }}></i>
                    <small className="d-block" style={{ 
                      color: '#b0b0b0',
                      fontSize: 'clamp(0.7rem, 2.5vw, 0.8rem)'
                    }}>Client Management</small>
                  </div>
                  <div className="col-4">
                    <i className="bi bi-shield-fill-check mb-2" style={{ 
                      fontSize: 'clamp(1.2rem, 4vw, 1.5rem)',
                      color: '#9b7e42'
                    }}></i>
                    <small className="d-block" style={{ 
                      color: '#b0b0b0',
                      fontSize: 'clamp(0.7rem, 2.5vw, 0.8rem)'
                    }}>Secure & Private</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;