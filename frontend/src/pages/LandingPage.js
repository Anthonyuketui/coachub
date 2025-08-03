import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const LandingPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsVisible(true);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { number: "10K+", label: "Active Coaches", icon: "bi-people-fill" },
    { number: "50K+", label: "Client Transformations", icon: "bi-trophy-fill" },
    { number: "98%", label: "Coach Retention", icon: "bi-graph-up-arrow" },
    { number: "24/7", label: "Support Available", icon: "bi-headset" }
  ];

  const features = [
    {
      icon: "bi-camera-fill",
      title: "Smart Progress Tracking",
      description: "AI-powered photo analysis with automatic progress metrics. Upload, compare, and celebrate every transformation milestone.",
      color: "text-gold"
    },
    {
      icon: "bi-graph-up",
      title: "Advanced Analytics Dashboard",
      description: "Real-time insights, performance trends, and predictive coaching recommendations to maximize client results.",
      color: "text-info"
    },
    {
      icon: "bi-shield-shaded",
      title: "Enterprise-Grade Security",
      description: "Bank-level encryption, GDPR compliance, and secure cloud infrastructure protecting sensitive client data.",
      color: "text-success"
    },
    {
      icon: "bi-lightning-charge-fill",
      title: "Automated Workflows",
      description: "Smart scheduling, automated check-ins, and intelligent coaching prompts that scale your practice effortlessly.",
      color: "text-warning"
    },
    {
      icon: "bi-chat-dots-fill",
      title: "Client Communication Hub",
      description: "Integrated messaging, video calls, and progress sharing in one seamless platform for better engagement.",
      color: "text-danger"
    },
    {
      icon: "bi-cpu-fill",
      title: "AI Coaching Assistant",
      description: "Machine learning recommendations for workout adjustments, nutrition tips, and personalized coaching strategies.",
      color: "text-primary"
    }
  ];

  const testimonials = [
    {
      quote: "CoachHub transformed my entire coaching business. I've 3x'd my client base while working half the hours. The automation is incredible.",
      author: "Coach Amaka Thompson",
      location: "Lagos, Nigeria",
      rating: 5,
      avatar: "👩🏾‍💼"
    },
    {
      quote: "The analytics dashboard gives me insights I never had before. My clients are seeing 40% better results since I started using data-driven coaching.",
      author: "Coach JayFit Okafor",
      location: "Abuja, Nigeria",
      rating: 5,
      avatar: "👨🏾‍💪"
    },
    {
      quote: "Finally, a platform built for serious coaches. The progress tracking alone has revolutionized how I work with clients.",
      author: "Coach Sarah Elite",
      location: "Port Harcourt, Nigeria",
      rating: 5,
      avatar: "👩🏽‍🦱"
    }
  ];

  return (
    <div
      className="landing-page d-flex flex-column text-white"
      style={{
        minHeight: "100vh",
        background: `
          radial-gradient(ellipse at top, rgba(155, 126, 66, 0.1) 0%, transparent 50%),
          linear-gradient(180deg, #000000 0%, #111111 50%, #0a0a0a 100%)
        `,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>
        {`
          .text-gold { color: #9b7e42; }
          .text-gold-light { color: #d4b976; }
          .bg-gold { background-color: #9b7e42; }
          .btn-gold {
            background: linear-gradient(135deg, #9b7e42 0%, #b9975c 100%);
            border: none;
            color: white;
            font-weight: 600;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 8px 25px rgba(155, 126, 66, 0.3);
            position: relative;
            overflow: hidden;
          }
          .btn-gold::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.6s;
          }
          .btn-gold:hover::before {
            left: 100%;
          }
          .btn-gold:hover {
            background: linear-gradient(135deg, #b9975c 0%, #d4b976 100%);
            transform: translateY(-2px) scale(1.02);
            color: white;
            box-shadow: 0 12px 35px rgba(155, 126, 66, 0.4);
          }
          .btn-outline-gold {
            border: 2px solid #9b7e42;
            color: #9b7e42;
            background: transparent;
            font-weight: 600;
            transition: all 0.3s ease;
          }
          .btn-outline-gold:hover {
            background: #9b7e42;
            color: white;
            transform: translateY(-2px);
          }
          .border-gold {
            border: 1px solid #9b7e42 !important;
          }
          .card {
            backdrop-filter: blur(15px);
            background: rgba(0,0,0,0.7) !important;
            border-radius: 1.5rem;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
          }
          .card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 1px;
            background: linear-gradient(90deg, transparent, #9b7e42, transparent);
          }
          .card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 40px rgba(155, 126, 66, 0.2);
            background: rgba(155, 126, 66, 0.1) !important;
          }
          .feature-icon {
            font-size: 3.5rem;
            margin-bottom: 1.5rem;
            transition: all 0.3s ease;
          }
          .card:hover .feature-icon {
            transform: scale(1.1) rotate(5deg);
          }
          .hero-parallax {
            transform: translateY(${scrollY * 0.5}px);
          }
          .floating-element {
            animation: float 6s ease-in-out infinite;
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .fade-in {
            opacity: ${isVisible ? 1 : 0};
            transform: translateY(${isVisible ? 0 : 50}px);
            transition: all 1s ease-out;
          }
          .slide-in-left {
            opacity: ${isVisible ? 1 : 0};
            transform: translateX(${isVisible ? 0 : -50}px);
            transition: all 0.8s ease-out;
          }
          .slide-in-right {
            opacity: ${isVisible ? 1 : 0};
            transform: translateX(${isVisible ? 0 : 50}px);
            transition: all 0.8s ease-out;
          }
          .testimonial-card {
            background: linear-gradient(145deg, rgba(0,0,0,0.8), rgba(155, 126, 66, 0.1));
            backdrop-filter: blur(10px);
            border: 1px solid rgba(155, 126, 66, 0.3);
          }
          .stat-number {
            font-size: 3rem;
            font-weight: 800;
            background: linear-gradient(135deg, #9b7e42, #d4b976);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .pulse-gold {
            animation: pulse-gold 2s infinite;
          }
          @keyframes pulse-gold {
            0% { box-shadow: 0 0 0 0 rgba(155, 126, 66, 0.7); }
            70% { box-shadow: 0 0 0 20px rgba(155, 126, 66, 0); }
            100% { box-shadow: 0 0 0 0 rgba(155, 126, 66, 0); }
          }
        `}
      </style>

      {/* Hero Section with Enhanced Visuals */}
      <header
        className="text-center d-flex flex-column justify-content-center align-items-center position-relative"
        style={{
          minHeight: "100vh",
          background: `
            radial-gradient(circle at 20% 80%, rgba(155, 126, 66, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(155, 126, 66, 0.05) 0%, transparent 50%),
            linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(17,17,17,0.9) 100%)
          `,
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="hero-parallax fade-in">
          <div className="floating-element mb-4">
            <div className="d-inline-block p-3 rounded-circle bg-gold text-white pulse-gold">
              <i className="bi bi-lightning-charge-fill" style={{ fontSize: '2rem' }}></i>
            </div>
          </div>
          <h1 className="display-1 fw-bold text-gold mb-4" style={{ textShadow: '0 4px 20px rgba(155, 126, 66, 0.5)' }}>
            ShredVarsity <span className="text-white">CoachHub</span>
          </h1>
          <p className="lead mb-5 fs-4 text-light slide-in-left" style={{ maxWidth: "700px", lineHeight: 1.6 }}>
           <span className="text-gold fw-bold">CoachHub simplifies coaching,</span> track clients, capture progress, and manage everything in <span className="text-gold">one powerful, secure platform.”</span>.
          </p>
          <div className="d-flex flex-wrap gap-4 justify-content-center slide-in-right">
            <Link to="/register" className="btn btn-gold btn-lg px-5 py-3 fw-bold">
              <i className="bi bi-rocket-takeoff-fill me-2"></i> Start Free Trial
            </Link>
            <Link to="/login" className="btn btn-outline-gold btn-lg px-5 py-3 fw-bold">
              <i className="bi bi-box-arrow-in-right me-2"></i> Coach Login
            </Link>
          </div>
        </div>
        

      </header>

      {/* Stats Section - Properly positioned */}
      <section className="py-4" style={{ background: 'rgba(0,0,0,0.9)' }}>
        <div className="container">
          <div className="row g-4 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-lg-3">
                <div className="fade-in" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <i className={`${stat.icon} text-gold d-block mb-2`} style={{ fontSize: '2rem' }}></i>
                  <div className="stat-number" style={{ fontSize: '2.5rem' }}>{stat.number}</div>
                  <small className="text-light fw-semibold">{stat.label}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-5" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(155, 126, 66, 0.05) 50%, transparent 100%)' }}>
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-4 fw-bold text-white mb-3">
              Revolutionary <span className="text-gold">Coaching Technology</span>
            </h2>
            <p className="lead text-light fs-5" style={{ maxWidth: "600px", margin: "0 auto" }}>
              Everything you need to transform your coaching practice and deliver unmatched client experiences.
            </p>
          </div>
          
          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card text-light h-100 border-gold p-4 shadow-lg fade-in" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <div className="card-body text-center">
                    <i className={`${feature.icon} ${feature.color} feature-icon`}></i>
                    <h5 className="fw-bold mb-3 text-gold">{feature.title}</h5>
                    <p className="mb-0 lh-lg">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-5" style={{ background: 'rgba(0,0,0,0.8)' }}>
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-4 fw-bold text-gold mb-3">Coaches Love CoachHub</h2>
            <p className="lead text-light">Join thousands of elite coaches achieving extraordinary results</p>
          </div>
          
          <div className="row g-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="col-md-4">
                <div className="testimonial-card p-4 rounded-4 shadow-lg h-100 fade-in" style={{ transitionDelay: `${index * 0.2}s` }}>
                  <div className="mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill text-gold me-1"></i>
                    ))}
                  </div>
                  <p className="fst-italic text-light mb-4 lh-lg">"{testimonial.quote}"</p>
                  <div className="d-flex align-items-center">
                    <div className="me-3" style={{ fontSize: '2rem' }}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h6 className="text-gold mb-1 fw-bold">{testimonial.author}</h6>
                      <small className="text-light">{testimonial.location}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-5" style={{ 
        background: 'linear-gradient(135deg, rgba(155, 126, 66, 0.1) 0%, rgba(0,0,0,0.9) 100%)'
      }}>
        <div className="container text-center fade-in">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-4 fw-bold text-white mb-4">
                Ready to <span className="text-gold">Transform</span> Your Coaching?
              </h2>
              <p className="lead text-light mb-5 fs-5">
                Join the elite coaches already using CoachHub to scale their practice and deliver incredible results.
              </p>
              <div className="d-flex flex-wrap gap-4 justify-content-center">
                <Link to="/register" className="btn btn-gold btn-lg px-5 py-3 fw-bold">
                  <i className="bi bi-lightning-charge-fill me-2"></i> Start Your Free Trial
                </Link>
                <button className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold">
                  <i className="bi bi-play-circle-fill me-2"></i> Watch Demo
                </button>
              </div>
              <p className="text-secondary mt-3 small">
                <i className="bi bi-shield-check text-success me-1"></i>
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="text-center py-5 mt-auto" style={{ 
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.95) 100%)' 
      }}>
        <div className="container">
          <div className="mb-4">
            <h5 className="text-gold fw-bold mb-3">ShredVarsity CoachHub</h5>
            <div className="d-flex justify-content-center gap-3 mb-3">
              <a href="#" className="text-gold fs-4 p-2 rounded-circle border border-gold">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-gold fs-4 p-2 rounded-circle border border-gold">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-gold fs-4 p-2 rounded-circle border border-gold">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-gold fs-4 p-2 rounded-circle border border-gold">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
          <div className="row justify-content-center text-secondary">
            <div className="col-md-8">
              <div className="d-flex flex-wrap justify-content-center gap-4 mb-3">
                <a href="#" className="text-secondary text-decoration-none">Privacy Policy</a>
                <a href="#" className="text-secondary text-decoration-none">Terms of Service</a>
                <a href="#" className="text-secondary text-decoration-none">Support</a>
                <a href="#" className="text-secondary text-decoration-none">Contact</a>
              </div>
              <small className="d-block">
                &copy; {new Date().getFullYear()} ShredVarsity CoachHub. 
                <span className="text-gold"> Empowering coaches worldwide.</span>
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;