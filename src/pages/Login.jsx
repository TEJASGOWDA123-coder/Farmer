import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../utils/mockAuth';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = loginUser(email, password);
        if (res.success) {
            if (!res.user.profileSet) {
                navigate('/form');
            } else {
                navigate('/dashboard');
            }
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="card auth-card">
                <h2 className="text-center mb-6" style={{ fontSize: '1.75rem' }}>Welcome Back</h2>
                {error && <div style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" required className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="demo@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required className="form-input" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Login to Account</button>
                </form>
                <p className="text-center mt-4 text-muted">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
}
