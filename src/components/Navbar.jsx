import { Briefcase, LogOut } from 'lucide-react';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/mockAuth';

export default function Navbar() {
    const navigate = useNavigate();
    const user = getCurrentUser();

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="container">
                <Link to="/" className="header-logo">
                    <Briefcase size={24} color="var(--primary-color)" />
                    <span>Livelihood</span> System
                </Link>
                <nav className="nav-links">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="nav-link">Dashboard</Link>
                            <Link to="/form" className="nav-link">My Profile</Link>
                            <button
                                className="btn btn-secondary"
                                onClick={handleLogout}
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}>
                                Get Started
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
