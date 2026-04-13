import React, { useState } from 'react';
import './App.css';

function App() {
  // Navigation state
  const [view, setView] = useState('login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // --- LOGIC HANDLERS ---

  const handleLogin = () => {
    const userData = JSON.parse(localStorage.getItem(email));
    if (userData && userData.password === password) {
      alert("Login successful!");
    } else {
      alert("Invalid email or password!");
    }
  };

  const handleSignUp = () => {
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    const newUser = { email, password };
    localStorage.setItem(email, JSON.stringify(newUser));
    alert("Account created successfully!");
    setView('login');
  };

  const handleForgot = () => {
    const userData = JSON.parse(localStorage.getItem(email));
    if (userData) {
      alert(`Your password is: ${userData.password}`);
      setView('login');
    } else {
      alert("Email not found.");
    }
  };

  return (
    <div className="screens">
      <div className="card">
        <div className="logo"></div>
        
        {/* --- LOGIN VIEW --- */}
        {view === 'login' && (
          <>
            <h2>Login</h2>
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <span className="forgot" onClick={() => setView('forgot')}>
              Forgot Password?
            </span>
            <button className="btn-primary" onClick={handleLogin}>Login</button>
            <p className="divider">-Or Sign in with-</p>
            <div className="social-icons">
              <div className="social-btn google">
                <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <div className="social-btn facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                </svg>
              </div>
              <div className="social-btn apple">
                <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M16.365 1.43c0 1.14-.42 2.2-1.12 2.98-.75.82-1.98 1.45-3.08 1.36-.14-1.1.4-2.25 1.12-3.02.8-.86 2.1-1.47 3.08-1.32zM20.5 17.2c-.52 1.2-.77 1.73-1.44 2.78-.93 1.46-2.25 3.27-3.9 3.28-1.47.02-1.85-.96-3.85-.95-2 .01-2.42.97-3.9.96-1.65-.01-2.9-1.65-3.83-3.1-2.6-4.03-2.87-8.76-1.27-11.24 1.13-1.77 2.9-2.8 4.57-2.8 1.7 0 2.76.96 4.16.96 1.36 0 2.2-.96 4.15-.96 1.49 0 3.08.82 4.2 2.24-3.7 2.03-3.1 7.31.11 8.83z"/>
                </svg>
              </div>
            </div>
            <p className="signup-link">
              Don't have an account? <a href="#" onClick={() => setView('signup')}>Sign Up</a>
            </p>
          </>
        )}

        {/* --- SIGN UP VIEW --- */}
        {view === 'signup' && (
          <>
            <h2>Sign Up</h2>
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
            <input 
              type="password" 
              placeholder="Create Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <input 
              type="password" 
              placeholder="Confirm Password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
            />
            <button className="btn-primary" onClick={handleSignUp}>Create Account</button>
            <p className="signin-link">
              Already have an account? <a href="#" onClick={() => setView('login')}>Login</a>
            </p>
          </>
        )}

        {/* --- FORGOT PASSWORD VIEW --- */}
        {view === 'forgot' && (
          <>
            <h2>Recover Password</h2>
            <p className="divider" style={{textAlign: 'left', marginBottom: '15px'}}>
              Enter your email to see your password.
            </p>
            <input 
              type="email" 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
            <button className="btn-primary" onClick={handleForgot}>Reset Password</button>
            <p className="signin-link">
              Remembered? <a href="#" onClick={() => setView('login')}>Back to Login</a>
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default App;