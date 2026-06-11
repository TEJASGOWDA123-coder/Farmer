import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, updateCurrentUser } from '../utils/mockAuth';
import { generateRecommendations } from '../utils/recommendationEngine';

export default function FormPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Other',
        education: '',
        skills: 'Farming',
        resources: '',
        employmentStatus: 'Unemployed'
    });

    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            navigate('/login');
        } else if (user.profileSet) {
            setFormData({
                name: user.name || '',
                age: user.age || '',
                gender: user.gender || 'Other',
                education: user.education || '',
                skills: user.skills || 'Farming',
                resources: user.resources || '',
                employmentStatus: user.employmentStatus || 'Unemployed'
            });
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const recommendations = generateRecommendations(formData.skills);
        updateCurrentUser({
            ...formData,
            recommendations,
            profileSet: true
        });
        navigate('/dashboard');
    };

    return (
        <div className="container fade-in" style={{ padding: '2rem 1rem' }}>
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2 className="text-center mb-6" style={{ fontSize: '1.75rem' }}>Update Your Profile</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" required className="form-input" value={formData.name} onChange={handleChange} placeholder="e.g. John Doe" />
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label>Age</label>
                            <input type="number" name="age" required className="form-input" value={formData.age} onChange={handleChange} placeholder="e.g. 25" min="15" max="100" />
                        </div>
                        <div className="form-group">
                            <label>Gender</label>
                            <select name="gender" className="form-input" value={formData.gender} onChange={handleChange}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Education</label>
                        <input type="text" name="education" required className="form-input" placeholder="e.g., High School, Bachelor's" value={formData.education} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Primary Skillset</label>
                        <select name="skills" className="form-input" value={formData.skills} onChange={handleChange}>
                            <option value="Farming">Farming</option>
                            <option value="Tailoring">Tailoring</option>
                            <option value="Handicrafts">Handicrafts</option>
                            <option value="Dairy">Dairy</option>
                            <option value="Digital Skills">Digital Skills</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Available Resources</label>
                        <input type="text" name="resources" required className="form-input" placeholder="e.g., Land, Sewing Machine, Computer" value={formData.resources} onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Employment Status</label>
                        <select name="employmentStatus" className="form-input" value={formData.employmentStatus} onChange={handleChange}>
                            <option value="Unemployed">Unemployed</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Student">Student</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%' }}>
                        Save & Generate Recommendations
                    </button>
                </form>
            </div>
        </div>
    );
}
