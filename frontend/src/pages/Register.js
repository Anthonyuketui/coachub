import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Register() {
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
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      login(data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    borderRadius: "12px",
    border: "2px solid #333",
    backgroundColor: "#1a1a1a",
    color: "#fff",
    fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = "#9b7e42";
    e.target.style.boxShadow = "0 0 0 3px rgba(155, 126, 66, 0.1)";
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = "#333";
    e.target.style.boxShadow = "none";
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column flex-lg-row"
      style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%)",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <div
        className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center position-relative min-vh-100"
        style={{
          background: "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)",
          borderRight: "1px solid rgba(155, 126, 66, 0.2)",
        }}
      >
        <div
          className="position-absolute w-100 h-100"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, rgba(155, 126, 66, 0.1) 0%, transparent 50%)",
            opacity: 0.5,
          }}
        ></div>
        <div className="text-center px-4 py-5">
          <i
            className="bi bi-person-plus-fill mb-4"
            style={{
              fontSize: "clamp(3rem, 5vw, 4rem)",
              color: "#9b7e42",
              filter: "drop-shadow(0 0 20px rgba(155, 126, 66, 0.5))",
            }}
          ></i>
          <h1 className="fw-bold mb-2" style={{ color: "#fff", fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>ShredVarsity</h1>
          <h2 className="fw-semibold mb-3" style={{ color: "#9b7e42", fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>CoachHub</h2>
          <p className="lead" style={{ color: "#b0b0b0", fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}>
            Track client results. Build your brand. Coach at scale.
          </p>
        </div>
      </div>

      <div className="col-12 col-lg-6 d-flex align-items-center justify-content-center p-3 p-md-4 p-lg-5 min-vh-100">
        <div className="w-100" style={{ maxWidth: "600px" }}>
          <div
            className="card shadow-lg border-0"
            style={{
              borderRadius: "24px",
              background: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(155, 126, 66, 0.2)",
            }}
          >
            <div className="card-body p-4 p-md-5">
              <h3 className="fw-bold mb-4 text-center" style={{ color: "#fff", fontSize: "clamp(1.4rem, 2vw, 1.75rem)" }}>
                Create Your Coaching Account
              </h3>
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                  <label htmlFor="email" className="form-label fw-semibold" style={{ color: "#e0e0e0" }}>
                    <i className="bi bi-envelope me-2"></i>Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    style={inputStyles}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold" style={{ color: "#e0e0e0" }}>
                    <i className="bi bi-lock me-2"></i>Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="form-control form-control-lg"
                    placeholder="Create a secure password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    style={inputStyles}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>

                {error && (
                  <div
                    className="alert alert-danger d-flex align-items-center mb-4"
                    style={{
                      borderRadius: "12px",
                      backgroundColor: "rgba(220, 53, 69, 0.1)",
                      color: "#ff6b6b",
                      borderLeft: "4px solid #dc3545",
                      fontSize: "clamp(0.8rem, 1.1vw, 0.9rem)",
                    }}
                  >
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-lg w-100 fw-semibold mb-3"
                  disabled={loading}
                  style={{
                    background: "linear-gradient(to right, #9b7e42 0%, #9b7e42 100%)",
                    border: "none",
                    borderRadius: "12px",
                    color: "white",
                    padding: "clamp(12px, 2.5vw, 16px)",
                    fontSize: "clamp(0.9rem, 1.3vw, 1.1rem)",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 15px rgba(155, 126, 66, 0.3)",
                  }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-person-check me-2"></i>
                      Register as Coach
                    </>
                  )}
                </button>

                <p className="text-center" style={{ color: "#b0b0b0", fontSize: "clamp(0.8rem, 1.1vw, 0.9rem)" }}>
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="fw-semibold text-decoration-none"
                    style={{ color: "#9b7e42" }}
                    onMouseOver={(e) => (e.target.style.color = "#b8964f")}
                    onMouseOut={(e) => (e.target.style.color = "#9b7e42")}
                  >
                    Login here
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
