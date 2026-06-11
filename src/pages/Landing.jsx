import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, TrendingUp } from 'lucide-react';

export default function Landing() {
    return (
        <div className="fade-in">
            {/* Hero Section */}
            <section style={{ padding: '6rem 1rem', textAlign: 'center', backgroundColor: 'var(--surface-color)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--text-main)', lineHeight: 1.2 }}>
                        Find Your Ideal <span style={{ color: 'var(--primary-color)' }}>Livelihood Path</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
                        A personalized recommendation engine analyzing your skills, education, and resources to find the best career opportunities for you.
                    </p>
                    <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        Get Started Now <ArrowRight size={20} />
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 1rem' }} className="container">
                <h2 className="text-center" style={{ fontSize: '2rem', marginBottom: '3rem' }}>How It Works</h2>
                <div className="grid-3">
                    <div className="card text-center">
                        <div className="flex-center" style={{ width: '48px', height: '48px', backgroundColor: '#e0e7ff', color: 'var(--primary-color)', borderRadius: '12px', margin: '0 auto 1.5rem' }}>
                            <Shield size={24} />
                        </div>
                        <h3 className="mb-2">1. Secure Profile</h3>
                        <p className="text-muted">Create an account to securely store your personal data and skill profile.</p>
                    </div>
                    <div className="card text-center">
                        <div className="flex-center" style={{ width: '48px', height: '48px', backgroundColor: '#d1fae5', color: 'var(--secondary-color)', borderRadius: '12px', margin: '0 auto 1.5rem' }}>
                            <Compass size={24} />
                        </div>
                        <h3 className="mb-2">2. Data Analysis</h3>
                        <p className="text-muted">Enter your education, existing skills, and available resources.</p>
                    </div>
                    <div className="card text-center">
                        <div className="flex-center" style={{ width: '48px', height: '48px', backgroundColor: '#fef3c7', color: '#d97706', borderRadius: '12px', margin: '0 auto 1.5rem' }}>
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="mb-2">3. Actionable Insights</h3>
                        <p className="text-muted">Receive AI-mapped recommendations tailored precisely to your background.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
