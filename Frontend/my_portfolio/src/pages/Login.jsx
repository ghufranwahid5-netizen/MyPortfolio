import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    alert(`Login attempt with: ${email}`);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 20% 30%, #0f172a, #020617 80%);
          padding: 1rem;
          position: relative;
          overflow-x: hidden;
        }

        .login-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(96, 165, 250, 0.08) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: bgDrift 40s linear infinite;
          pointer-events: none;
        }

        @keyframes bgDrift {
          0% { background-position: 0 0; }
          100% { background-position: 80px 80px; }
        }

        .login-card {
          position: relative;
          z-index: 2;
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-radius: 2.2rem;
          border: 1px solid rgba(96, 165, 250, 0.15);
          box-shadow:
            0 30px 50px -20px rgba(0, 0, 0, 0.9),
            0 0 0 1px rgba(96, 165, 250, 0.08) inset,
            0 0 60px -15px rgba(59, 130, 246, 0.2);
          width: 100%;
          max-width: 440px;
          padding: 2.8rem 2.2rem;
          animation: cardFloat 7s ease-in-out infinite;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .login-card:hover {
          transform: scale(1.012) translateY(-4px);
          box-shadow:
            0 40px 60px -20px rgba(0, 0, 0, 0.95),
            0 0 0 1px rgba(96, 165, 250, 0.2) inset,
            0 0 80px -15px rgba(59, 130, 246, 0.35);
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        .portfolio-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          margin-bottom: 1.4rem;
          animation: fadeSlideUp 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .portfolio-badge i {
          font-size: 1.4rem;
          color: #60a5fa;
          filter: drop-shadow(0 0 8px rgba(96, 165, 250, 0.5));
        }

        .portfolio-badge span {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #94a3b8;
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.4rem;
        }

        .login-header h2 {
          font-size: 2.3rem;
          font-weight: 700;
          letter-spacing: -0.8px;
          background: linear-gradient(135deg, #ffffff 0%, #93c5fd 60%, #60a5fa 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 0.5rem;
          animation: fadeSlideUp 0.9s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .login-header p {
          color: #94a3b8;
          font-size: 0.95rem;
          font-weight: 400;
          animation: fadeSlideUp 0.9s cubic-bezier(0.23, 1, 0.32, 1) 0.1s backwards;
        }

        .input-group {
          margin-bottom: 1.5rem;
          position: relative;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) backwards;
        }

        .input-group:nth-of-type(1) { animation-delay: 0.15s; }
        .input-group:nth-of-type(2) { animation-delay: 0.25s; }

        .input-group label {
          display: block;
          font-size: 0.82rem;
          font-weight: 500;
          color: #94a3b8;
          margin-bottom: 0.5rem;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          transition: color 0.25s;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-wrapper i {
          position: absolute;
          left: 1.2rem;
          color: #64748b;
          font-size: 1.05rem;
          transition: color 0.25s, transform 0.25s;
          pointer-events: none;
        }

        .input-wrapper input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          background: rgba(2, 6, 23, 0.8);
          border: 1.5px solid rgba(96, 165, 250, 0.12);
          border-radius: 1.2rem;
          font-size: 0.98rem;
          color: #f1f5f9;
          outline: none;
          transition: border 0.3s, box-shadow 0.3s, background 0.3s;
          font-weight: 400;
          letter-spacing: 0.2px;
        }

        .input-wrapper input:focus {
          border-color: #3b82f6;
          background: rgba(2, 6, 23, 0.95);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15), 0 0 25px -5px rgba(59, 130, 246, 0.3);
        }

        .input-wrapper input:focus + i {
          color: #60a5fa;
          transform: scale(1.08);
        }

        .input-wrapper input::placeholder {
          color: #475569;
          font-weight: 400;
          font-size: 0.92rem;
        }

        .forgot-link {
          display: flex;
          justify-content: flex-end;
          margin-top: -0.6rem;
          margin-bottom: 1.8rem;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.35s backwards;
        }

        .forgot-link a {
          color: #7b8ba5;
          font-size: 0.84rem;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.25s, text-shadow 0.25s;
        }

        .forgot-link a:hover {
          color: #93c5fd;
          text-shadow: 0 0 10px rgba(96, 165, 250, 0.5);
        }

        .login-btn {
          width: 100%;
          padding: 1rem;
          border: none;
          border-radius: 1.2rem;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%);
          color: #ffffff;
          font-weight: 600;
          font-size: 1.05rem;
          letter-spacing: 0.6px;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
          box-shadow: 0 10px 24px -8px rgba(37, 99, 235, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.45s backwards;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
        }

        .login-btn i {
          font-size: 1rem;
          transition: transform 0.3s;
        }

        .login-btn:hover {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%);
          box-shadow: 0 14px 30px -10px rgba(59, 130, 246, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.12) inset;
          transform: translateY(-2px);
        }

        .login-btn:hover i {
          transform: translateX(4px);
        }

        .login-btn:active {
          transform: translateY(1px);
          box-shadow: 0 6px 14px -6px rgba(37, 99, 235, 0.5);
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.6rem 0 1.2rem;
          color: #475569;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.55s backwards;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.2), transparent);
        }

        .social-login {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.6rem;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.6s backwards;
        }

        .social-login a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 1rem;
          background: rgba(2, 6, 23, 0.6);
          border: 1.5px solid rgba(96, 165, 250, 0.12);
          color: #94a3b8;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .social-login a:hover {
          background: rgba(37, 99, 235, 0.15);
          border-color: #3b82f6;
          color: #93c5fd;
          transform: translateY(-4px);
          box-shadow: 0 10px 20px -8px rgba(59, 130, 246, 0.4);
        }

        .signup-text {
          text-align: center;
          color: #7b8ba5;
          font-size: 0.88rem;
          animation: fadeSlideUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.7s backwards;
        }

        .signup-text a {
          color: #93c5fd;
          font-weight: 600;
          text-decoration: none;
          margin-left: 0.3rem;
          transition: color 0.25s, text-shadow 0.25s;
        }

        .signup-text a:hover {
          color: #ffffff;
          text-shadow: 0 0 10px rgba(96, 165, 250, 0.7);
        }

        @keyframes fadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 520px) {
          .login-card {
            padding: 2rem 1.5rem;
            border-radius: 1.8rem;
          }

          .login-header h2 {
            font-size: 1.9rem;
          }

          .portfolio-badge span {
            font-size: 0.72rem;
            letter-spacing: 2px;
          }

          .input-wrapper input {
            padding: 0.9rem 0.9rem 0.9rem 2.8rem;
            font-size: 0.94rem;
          }

          .input-wrapper i {
            left: 1rem;
            font-size: 1rem;
          }

          .login-btn {
            padding: 0.9rem;
            font-size: 1rem;
          }

          .social-login a {
            width: 44px;
            height: 44px;
            font-size: 1.1rem;
          }
        }

        @media (max-width: 360px) {
          .login-card {
            padding: 1.6rem 1.1rem;
            border-radius: 1.5rem;
          }

          .login-header h2 {
            font-size: 1.7rem;
          }

          .input-group {
            margin-bottom: 1.2rem;
          }

          .input-wrapper input {
            padding: 0.8rem 0.8rem 0.8rem 2.5rem;
            font-size: 0.88rem;
          }

          .input-wrapper i {
            left: 0.85rem;
            font-size: 0.92rem;
          }

          .divider {
            margin: 1.2rem 0 0.9rem;
            font-size: 0.72rem;
          }

          .social-login {
            gap: 0.7rem;
          }

          .social-login a {
            width: 40px;
            height: 40px;
            font-size: 1rem;
            border-radius: 0.85rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
          .login-wrapper::before {
            animation: none;
          }
        }
      `}</style>

      <div className="login-wrapper">
        <div className="login-card">

          <div className="portfolio-badge">
            <i className="fas fa-code"></i>
            <span>Portfolio Access</span>
          </div>

          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to explore my work</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <div className="input-wrapper">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <i className="fas fa-lock"></i>
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="forgot-link">
              <a href="#">Forgot password?</a>
            </div>

            <button type="submit" className="login-btn">
              <span>Sign In</span>
              <i className="fas fa-arrow-right"></i>
            </button>

            <div className="divider">or continue with</div>

            <div className="social-login">
              <a href="#" aria-label="GitHub"><i className="fab fa-github"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" aria-label="Google"><i className="fab fa-google"></i></a>
            </div>

            <div className="signup-text">
              New here? <a href="#">Request access</a>
            </div>

          </form>
        </div>
      </div>
    </>
  );
};

export default Login;