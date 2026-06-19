import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Diamond, ShieldCheck, User, LayoutDashboard, ShoppingCart } from 'lucide-react';
import '../Login.css';

const Login = () => {
  const [role, setRole] = useState('User'); /* User, Staff, Owner, Master */
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Validate credentials — admin / 123 for all roles
    if (username !== 'admin' || password !== '123') {
      setError('Invalid username or password. Please try again.');
      return;
    }

    // Save user info in localStorage for dynamic greetings across all dashboards
    const loggedInUser = {
      username: username,
      role: role
    };
    localStorage.setItem('gemsys_user', JSON.stringify(loggedInUser));

    // Redirect to respective dashboard
    if (role === 'User') {
      navigate('/shop');
    } else if (role === 'Staff') {
      navigate('/staff');
    } else if (role === 'Owner') {
      navigate('/owner');
    } else if (role === 'Master') {
      navigate('/master');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass-panel" style={{ maxWidth: '520px' }}>
        <div className="login-header">
          <div className="logo-icon">
            <Diamond size={36} color="var(--primary)" />
          </div>
          <h1>Gemsys</h1>
          <p>Premium Jewellery Retail Management</p>
        </div>

        <div className="role-selector" style={{ gridTemplateColumns: 'repeat(4, 1fr)', display: 'grid' }}>
          <button 
            className={`role-btn ${role === 'User' ? 'active' : ''}`}
            onClick={() => setRole('User')}
            type="button"
          >
            <User size={18} />
            <span style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Customer</span>
          </button>
          <button 
            className={`role-btn ${role === 'Staff' ? 'active' : ''}`}
            onClick={() => setRole('Staff')}
            type="button"
          >
            <ShoppingCart size={18} />
            <span style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Staff</span>
          </button>
          <button 
            className={`role-btn ${role === 'Owner' ? 'active' : ''}`}
            onClick={() => setRole('Owner')}
            type="button"
          >
            <LayoutDashboard size={18} />
            <span style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Owner</span>
          </button>
          <button 
            className={`role-btn ${role === 'Master' ? 'active' : ''}`}
            onClick={() => setRole('Master')}
            type="button"
          >
            <ShieldCheck size={18} />
            <span style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Master</span>
          </button>
        </div>

        {error && (
          <div className="error-message" style={{ color: '#ff4d4d', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', backgroundColor: 'rgba(255, 77, 77, 0.1)', padding: '0.5rem', borderRadius: '4px', border: '1px solid rgba(255, 77, 77, 0.2)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Enter your name" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary login-submit-btn">
            Sign In to {role === 'Owner' ? 'Owner Admin' : role === 'User' ? 'Storefront' : role + ' Panel'}
          </button>
        </form>

        <div className="credentials-hint text-center" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Enter <strong>admin</strong> and password <strong>123</strong> to log in.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
