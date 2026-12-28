import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './login.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, form);

      if (!res.data.token) {
        setError('Login failed: no token received from server');
        return;
      }

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      navigate(res.data.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-section">
      <div className="background-grid">
        {Array.from({ length: 200 }).map((_, i) => <span key={i}></span>)}
      </div>
      <div className="signin">
        <div className="content">
          <h2>Sign In</h2>
          <form className="form" onSubmit={handleLogin}>
            <div className="inputBox">
              <input
                type="text"
                required
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
              <i>Username</i>
            </div>
            <div className="inputBox">
              <input
                type="password"
                required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
              <i>Password</i>
            </div>
            {error && <div style={{ color: '#ff4d4f', textAlign: 'center' }}>{error}</div>}
            <div className="links">
              <Link to="#">Forgot Password</Link>
              <Link to="/register">Signup</Link>
            </div>
            <div className="inputBox">
              <input type="submit" value={loading ? 'Logging in...' : 'Login'} disabled={loading} />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
