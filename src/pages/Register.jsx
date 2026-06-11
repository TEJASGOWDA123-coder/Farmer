import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../utils/mockAuth';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const res = registerUser(email, password);
        if (res.success) {
            navigate('/form');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="card auth-card">
                <h2 className="text-center mb-6" style={{ fontSize: '1.75rem' }}>Create Account</h2>
                {error && <div style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" required className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required className="form-input" value={password} onChange={e => setPassword(e.target.value)} placeholder="Create a password" minLength={4} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Register Account</button>
                </form>
                <p className="text-center mt-4 text-muted">
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    );
}
