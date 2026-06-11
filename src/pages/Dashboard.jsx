import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCurrentUser, getMockAnalytics } from '../utils/mockAuth';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Tractor, Leaf, Scissors, Palette, Droplet, Laptop, Store, Briefcase } from 'lucide-react';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [analytics, setAnalytics] = useState({ userCount: 0, chartData: [] });

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            navigate('/login');
        } else if (!currentUser.profileSet) {
            navigate('/form');
        } else {
            setUser(currentUser);
            setAnalytics(getMockAnalytics());
        }
    }, [navigate]);

    if (!user) return null;

    return (
        <div className="container fade-in" style={{ padding: '2rem 1rem' }}>
            <h1 className="mb-6" style={{ fontSize: '2rem' }}>Welcome, {user.name}</h1>

            <div className="grid-3 mb-6">
                {/* Profile Card */}
                <div className="card">
                    <h3 className="mb-4" style={{ color: 'var(--text-muted)' }}>Your Profile</h3>
                    <p className="mb-2"><strong>Email:</strong> {user.email}</p>
                    <p className="mb-2"><strong>Skill:</strong> <span className="text-primary" style={{ fontWeight: 600 }}>{user.skills}</span></p>
                    <p className="mb-2"><strong>Education:</strong> {user.education}</p>
                    <p className="mb-2"><strong>Resources:</strong> {user.resources}</p>
                    <Link to="/form" className="btn btn-secondary mt-4" style={{ width: '100%', fontSize: '0.875rem' }}>Edit Profile Data</Link>
                </div>

                {/* Analytics Card 1 */}
                <div className="card flex-col" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                    <h3 className="mb-2" style={{ color: 'var(--text-muted)' }}>Platform Reach</h3>
                    <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--secondary-color)', lineHeight: 1 }}>
                        {analytics.userCount.toLocaleString()}
                    </div>
                    <p className="text-muted mt-2">Total Candidates Evaluated</p>
                </div>

                {/* Analytics Card 2 */}
                <div className="card">
                    <h3 className="mb-4" style={{ color: 'var(--text-muted)' }}>Skills Distribution</h3>
                    <div style={{ width: '100%', height: '160px' }}>
                        <ResponsiveContainer>
                            <BarChart data={analytics.chartData} margin={{ left: -20, bottom: -10 }}>
                                <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
                                <YAxis tick={{ fontSize: 10 }} />
                                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {analytics.chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <h2 className="mb-4 mt-8" style={{ fontSize: '1.5rem' }}>Your Tailored Recommendations</h2>
            <div className="grid-2">
                {user.recommendations?.map((rec, index) => {
                    const IconComponent = ICON_MAP[rec.icon] || Briefcase;
                    return (
                        <div key={index} className="card fade-in" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', animationDelay: `${index * 0.15}s` }}>
                            <div style={{ padding: '1rem', backgroundColor: '#eef2ff', borderRadius: '12px', color: 'var(--primary-color)' }}>
                                <IconComponent size={28} />
                            </div>
                            <div>
                                <h3 className="mb-2" style={{ fontSize: '1.25rem' }}>{rec.title}</h3>
                                <p className="text-muted" style={{ lineHeight: 1.6 }}>{rec.desc}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

const ICON_MAP = {
    tractor: Tractor,
    leaf: Leaf,
    scissors: Scissors,
    palette: Palette,
    milk: Droplet,
    laptop: Laptop,
    store: Store,
};
