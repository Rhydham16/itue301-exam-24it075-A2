import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav@swiftparcel.in');
  const [role, setRole] = useState('customer');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    login({
      customer: { name: name.trim(), email: email.trim() },
      token: `mock-token-${role}-${Date.now()}`,
      role,
    });

    navigate(role === 'agent' ? '/agent' : '/my-parcels');
  };

  return (
    <section className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="login-badge">Courier Dispatch & Tracking</span>
          <h1>Sign in to SwiftParcel</h1>
          <p>Access parcel bookings, live tracking status, and hub operations.</p>
        </div>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Account Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">Customer (Book & Track)</option>
              <option value="agent">Agent (Hub Operations)</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Sign In as {role === 'agent' ? 'Agent' : 'Customer'}
          </button>
        </form>
      </div>
    </section>
  );
}
