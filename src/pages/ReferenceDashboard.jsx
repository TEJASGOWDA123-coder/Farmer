import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { Users, Briefcase, TrendingUp, ChevronRight, Sprout, Scissors, Palette } from 'lucide-react';
import { generateRecommendations } from '../utils/recommendationEngine';
import { registerUser } from '../utils/mockAuth';

// --- MOCK DATA ---
const initialVillagers = [
    { id: 1, name: 'Raju', skills: 'Dairy Farming, Agriculture', resources: '2 Cows, 3 Acres Land, Water Source', edu: 'Primary' },
    { id: 2, name: 'Lakshmi', skills: 'Tailoring, Embroidery', resources: 'Sewing Machine, Small Workspace', edu: 'SSLC' },
    { id: 3, name: 'Manjunath', skills: 'Agriculture, Horticulture', resources: '5 Acres Land, Drip Irrigation, Tools', edu: 'PUC' },
    { id: 4, name: 'Asha', skills: 'Handicrafts, Weaving', resources: 'Raw Materials (Silk, Cotton)', edu: 'SSLC' },
    { id: 5, name: 'Ravi', skills: 'Poultry, Vegetable Farming', resources: 'Poultry Shed, 50 Birds, Land', edu: 'Primary' },
    { id: 6, name: 'Geetha', skills: 'Food Processing, Pickles', resources: 'Kitchen Setup, Local Ingredients', edu: 'PUC' },
    { id: 7, name: 'Shankar', skills: 'Apiculture, Farming', resources: 'Bee Boxes, 2 Acres Land, Forest Area', edu: 'SSLC' },
];

const marketData = [
    { product: 'Handmade Bags', price: '₹250', location: 'Mysuru', img: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?w=100&q=80' },
    { product: 'Fresh Milk', price: '₹40 per Litre', location: 'Tumakuru', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=100&q=80' },
    { product: 'Organic Vegetables', price: '₹300 per Basket', location: 'Mandya', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&q=80' },
    { product: 'Pickles & Spices', price: '₹150 per Kg', location: 'Hassan', img: 'https://images.unsplash.com/photo-1627308595229-7830f5c9287a?w=100&q=80' },
    { product: 'Handicraft Items', price: '₹300', location: 'Chitradurga', img: 'https://images.unsplash.com/photo-1606240724602-5b21f896eae8?w=100&q=80' },
];

const barData = [
    { name: 'Jan', users: 30 },
    { name: 'Feb', users: 45 },
    { name: 'Mar', users: 65 },
    { name: 'Apr', users: 95 },
];

const pieData = [
    { name: 'Dairy', value: 35 },
    { name: 'Tailoring', value: 25 },
    { name: 'Handicrafts', value: 20 },
    { name: 'Poultry', value: 15 },
    { name: 'Others', value: 5 },
];
const COLORS = ['#4f46e5', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function LivelihoodDashboard() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ name: '', age: '', village: '', education: '', resources: '', selectedSkill: 'Farming' });
    const [villagersData, setVillagersData] = useState(initialVillagers);
    const [activeRecommendations, setActiveRecommendations] = useState([]);

    // Handler for form submit directly on the dashboard
    const handleRegistrationSubmit = (e) => {
        e.preventDefault();
        if (!formData.name) return alert('Name is required!');

        // Auto-login/register mock logic behind the scenes
        const email = formData.name.toLowerCase().replace(/\s/g, '') + '@demo.com';
        registerUser(email, '1234'); // creates localstorage session

        // Add to table
        const newVillager = {
            id: villagersData.length + 1,
            name: formData.name,
            skills: formData.selectedSkill,
            resources: formData.resources || 'Registered via Portal',
            edu: formData.education || 'N/A'
        };
        setVillagersData([newVillager, ...villagersData]);

        // Generate recommendations dynamically from our utility
        const generated = generateRecommendations(formData.selectedSkill);
        setActiveRecommendations(generated);
        alert('Profile Registered! Scroll down to see your personalized recommendations in the green panel.');
    };

    const handleActionClick = (msg) => {
        alert(msg);
    };

    return (
        <div className="platform-container">
            <div className="dashboard-grid">

                {/* ROW 1 */}
                <section className="card p-0 overflow-hidden col-span-2 relative hero-section">
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?q=80&w=2071"
                        alt="Rural workers"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="relative z-20 p-8 flex flex-col h-full text-white">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-white p-2 rounded-lg">
                                <Sprout size={32} color="#10b981" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight text-white mb-0">Sustainable Livelihood Platform</h1>
                                <p className="text-white/90 font-medium">Developing Self-Reliant Rural Communities through Sustainable Livelihoods</p>
                            </div>
                        </div>

                        <div className="mt-auto max-w-xl">
                            <h2 className="text-4xl font-bold mb-4 leading-tight">Empowering Skills <br />Connecting Markets <br />Building Stronger Futures</h2>
                            <div className="flex gap-4 mt-8">
                                <button onClick={() => navigate('/register')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-md transition-colors cursor-pointer">Register</button>
                                <button onClick={() => navigate('/login')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition-colors cursor-pointer">Login</button>
                                <button onClick={() => navigate('/dashboard')} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-md transition-colors cursor-pointer">Explore Opportunities</button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="card flex flex-col form-section">
                    <h3 className="section-title text-blue-900 border-b pb-3 mb-4">Villager Registration Form</h3>
                    <p className="text-sm text-gray-500 mb-4">Register to get personalized livelihood recommendations and resources</p>

                    <form className="flex-1 flex flex-col gap-3" onSubmit={handleRegistrationSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="field-label">Name <span className="text-red-500">*</span></label>
                                <input required type="text" className="form-input-sm" placeholder="Enter full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="row-span-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                                <label className="field-label mb-2">Skills <span className="text-gray-400 font-normal">(Select all that apply)</span></label>
                                <div className="grid grid-cols-2 gap-3 mt-2">
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={formData.selectedSkill === 'Farming'} onChange={() => setFormData({ ...formData, selectedSkill: 'Farming' })} /> Farming</label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={formData.selectedSkill === 'Tailoring'} onChange={() => setFormData({ ...formData, selectedSkill: 'Tailoring' })} /> Tailoring</label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={formData.selectedSkill === 'Dairy'} onChange={() => setFormData({ ...formData, selectedSkill: 'Dairy' })} /> Dairy</label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={formData.selectedSkill === 'Handicrafts'} onChange={() => setFormData({ ...formData, selectedSkill: 'Handicrafts' })} /> Handicrafts</label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" /> Poultry</label>
                                    <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" /> Others</label>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="field-label">Age</label>
                                <input type="number" className="form-input-sm" placeholder="Enter age" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="field-label">Village</label>
                                <select className="form-input-sm" value={formData.village} onChange={(e) => setFormData({ ...formData, village: e.target.value })}>
                                    <option>Select Village</option>
                                    <option>Mysuru</option>
                                    <option>Mandya</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="field-label">Education Level</label>
                                <select className="form-input-sm" value={formData.education} onChange={(e) => setFormData({ ...formData, education: e.target.value })}>
                                    <option>Select Education</option>
                                    <option>Primary</option>
                                    <option>High School</option>
                                    <option>Degree</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-2">
                            <label className="field-label">Available Resources</label>
                            <input type="text" className="form-input-sm w-full" placeholder="e.g., Land, Cows, Sewing Machine..." value={formData.resources} onChange={(e) => setFormData({ ...formData, resources: e.target.value })} />
                        </div>

                        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-md mt-auto w-full transition-colors w-1/2 cursor-pointer">Submit</button>
                    </form>
                </section>

                {/* ROW 2 */}
                <section className="card col-span-2 overflow-auto table-section">
                    <h3 className="section-title text-blue-900 mb-1">Villagers Data (Karnataka Region)</h3>
                    <p className="text-sm text-gray-500 mb-4">Collected information from rural communities across different districts</p>
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-blue-600 text-white">
                                <th className="p-3 font-semibold rounded-tl-lg">ID</th>
                                <th className="p-3 font-semibold">Name</th>
                                <th className="p-3 font-semibold">Skills</th>
                                <th className="p-3 font-semibold">Available Resources</th>
                                <th className="p-3 font-semibold rounded-tr-lg">Education</th>
                            </tr>
                        </thead>
                        <tbody>
                            {villagersData.map((v, i) => (
                                <tr key={v.id} className={i % 2 === 0 ? 'bg-blue-50/30' : 'bg-white'}>
                                    <td className="p-3 border-b border-gray-100">{v.id}</td>
                                    <td className="p-3 border-b border-gray-100 font-medium">{v.name}</td>
                                    <td className="p-3 border-b border-gray-100 text-gray-600">{v.skills}</td>
                                    <td className="p-3 border-b border-gray-100 text-gray-600">{v.resources}</td>
                                    <td className="p-3 border-b border-gray-100 text-gray-600">{v.edu}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section className="card flex flex-col rec-section">
                    <h3 className="section-title text-blue-900 mb-1">Recommended Livelihoods</h3>
                    <p className="text-sm text-gray-500 mb-4">Based on your profile, skills, resources and local opportunities</p>

                    <div className="bg-green-50 rounded-lg p-5 border border-green-100 flex-1 flex flex-col justify-between">
                        <div>
                            <h4 className="flex items-center gap-2 font-semibold text-green-800 mb-6 text-lg">
                                <Sprout size={20} /> {activeRecommendations.length > 0 ? "Your Suggested Livelihood Opportunities:" : "Submit the form to see recommendations"}
                            </h4>

                            <div className="space-y-5">
                                {activeRecommendations.length > 0 ? (
                                    activeRecommendations.map((rec, idx) => (
                                        <div key={idx} className="flex gap-4 items-start fade-in">
                                            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0">{idx + 1}</div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 text-base mb-1">{rec.title}</h5>
                                                <p className="text-sm text-gray-600 line-clamp-2">{rec.desc}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <>
                                        <div className="flex gap-4 items-start opacity-40">
                                            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0">1</div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 text-base mb-1">Dairy Farming</h5>
                                                <p className="text-sm text-gray-600 line-clamp-2">High demand in local markets. You have cows and land - perfect for dairy business.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 items-start opacity-40">
                                            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold shrink-0">2</div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 text-base mb-1">Tailoring Business</h5>
                                                <p className="text-sm text-gray-600 line-clamp-2">Good fit with your skills and available sewing machine. Can be started from home.</p>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="mt-8 text-center pt-4 border-t border-green-200">
                            <button onClick={() => navigate('/dashboard')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md transition-colors w-1/2 cursor-pointer">View Detailed Dashboard</button>
                        </div>
                    </div>
                </section>

                {/* ROW 3 */}
                <section className="card flex flex-col skill-section">
                    <h3 className="section-title text-blue-900 mb-1">Skill Development Portal</h3>
                    <p className="text-sm text-gray-500 mb-4">Learn new skills with our training modules, videos and expert guidance</p>

                    <div className="grid grid-cols-3 gap-3 flex-1">
                        <div className="border border-gray-100 rounded-lg overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleActionClick('Course Started!')}>
                            <img src="https://images.unsplash.com/photo-1596731005221-507cbaeb97f1?w=300&q=80" alt="Dairy" className="h-28 w-full object-cover" />
                            <div className="p-3 flex flex-col flex-1">
                                <h5 className="font-bold text-sm mb-1">Dairy Farming Training</h5>
                                <p className="text-xs text-gray-500 line-clamp-2 mb-3">Modern dairy management, animal care and milk processing</p>
                                <button className="mt-auto bg-green-600 hover:bg-green-700 text-white text-xs py-1.5 rounded w-full font-semibold transition-colors">Start Course</button>
                            </div>
                        </div>
                        <div className="border border-gray-100 rounded-lg overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleActionClick('Playing Video...')}>
                            <img src="https://images.unsplash.com/photo-1627843563095-f6e94676cfe0?w=300&q=80" alt="Tailoring" className="h-28 w-full object-cover" />
                            <div className="p-3 flex flex-col flex-1">
                                <h5 className="font-bold text-sm mb-1">Tailoring Course</h5>
                                <p className="text-xs text-gray-500 line-clamp-2 mb-3">Basic to advanced stitching, design and entrepreneurship</p>
                                <button className="mt-auto bg-green-600 hover:bg-green-700 text-white text-xs py-1.5 rounded w-full font-semibold transition-colors">Watch Videos</button>
                            </div>
                        </div>
                        <div className="border border-gray-100 rounded-lg overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleActionClick('Joining Workshop Link...')}>
                            <img src="https://images.unsplash.com/photo-1606240724602-5b21f896eae8?w=300&q=80" alt="Handicraft" className="h-28 w-full object-cover" />
                            <div className="p-3 flex flex-col flex-1">
                                <h5 className="font-bold text-sm mb-1">Handicraft Workshops</h5>
                                <p className="text-xs text-gray-500 line-clamp-2 mb-3">Traditional crafts, product design and market preparation</p>
                                <button className="mt-auto bg-green-600 hover:bg-green-700 text-white text-xs py-1.5 rounded w-full font-semibold transition-colors">Join Workshop</button>
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-3">
                        <button onClick={() => navigate('/form')} className="flex items-center justify-center text-sm font-semibold text-blue-600 hover:underline mx-auto cursor-pointer border-0 bg-transparent">View All Training Programs <ChevronRight size={16} /></button>
                    </div>
                </section>

                <section className="card flex flex-col market-section">
                    <h3 className="section-title text-blue-900 mb-1">Market Linkage Platform</h3>
                    <p className="text-sm text-gray-500 mb-4">Connect directly with buyers and sell your products without middlemen</p>

                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead>
                                <tr className="bg-blue-600 text-white">
                                    <th className="p-2 font-semibold flex items-center gap-2"><Briefcase size={16} /> Product</th>
                                    <th className="p-2 font-semibold">Price</th>
                                    <th className="p-2 font-semibold">Location</th>
                                    <th className="p-2 font-semibold text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {marketData.map((item, i) => (
                                    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="p-2 flex items-center gap-3">
                                            <img src={item.img} alt={item.product} className="w-8 h-8 rounded-full object-cover" />
                                            <span className="font-medium text-gray-800">{item.product}</span>
                                        </td>
                                        <td className="p-2 text-gray-600">{item.price}</td>
                                        <td className="p-2 text-gray-600">{item.location}</td>
                                        <td className="p-2 text-center">
                                            <button onClick={() => handleActionClick(`Message drafted to connect with ${item.product} seller!`)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-1 px-3 rounded-full transition-colors w-full cursor-pointer">Contact {i === 1 ? 'Supplier' : 'Seller'}</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="text-center mt-3 pt-2">
                        <button onClick={() => navigate('/dashboard')} className="flex items-center justify-center text-sm font-semibold text-blue-600 hover:underline mx-auto cursor-pointer border-0 bg-transparent">View All Products <ChevronRight size={16} /></button>
                    </div>
                </section>

                <section className="card flex flex-col analytics-section">
                    <h3 className="section-title text-blue-900 mb-1">Analytics Dashboard</h3>
                    <p className="text-sm text-gray-500 mb-4">Real-time insights on community participation and impact</p>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-green-100 p-3 rounded-lg border border-green-200">
                            <div className="flex items-center gap-2 text-green-700 mb-1 font-semibold text-xs"><Users size={14} /> Total Users</div>
                            <div className="text-2xl font-bold text-gray-900">{120 + villagersData.length - 7}</div>
                            <div className="text-[10px] text-gray-500 uppercase mt-1 tracking-wider">Registered</div>
                        </div>
                        <div className="bg-orange-100 p-3 rounded-lg border border-orange-200">
                            <div className="flex items-center gap-2 text-orange-700 mb-1 font-semibold text-xs"><Briefcase size={14} /> Active Livelihoods</div>
                            <div className="text-2xl font-bold text-gray-900">45</div>
                            <div className="text-[10px] text-gray-500 uppercase mt-1 tracking-wider">Ongoing</div>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-lg border border-blue-200">
                            <div className="flex items-center gap-2 text-blue-700 mb-1 font-semibold text-xs"><TrendingUp size={14} /> Income Growth</div>
                            <div className="text-2xl font-bold text-gray-900">+18%</div>
                            <div className="text-[10px] text-gray-500 uppercase mt-1 tracking-wider">This Month</div>
                        </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <h5 className="text-xs font-semibold text-center text-gray-700 mb-2">Users Over Time</h5>
                            <div className="flex-1 min-h-[120px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={barData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                                        <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{ fill: '#f3f4f6' }} />
                                        <Bar dataKey="users" fill="#3b82f6" radius={[2, 2, 0, 0]} maxBarSize={30} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <h5 className="text-xs font-semibold text-center text-gray-700 mb-2">Livelihoods by Category</h5>
                            <div className="flex-1 min-h-[120px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={pieData} cx="35%" cy="50%" innerRadius={0} outerRadius={45} dataKey="value" stroke="none">
                                            {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                        </Pie>
                                        <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '9px' }} iconType="circle" iconSize={6} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-3 pt-2">
                        <button onClick={() => navigate('/dashboard')} className="flex items-center justify-center text-sm font-semibold text-blue-600 hover:underline mx-auto cursor-pointer border-0 bg-transparent">View Detailed Reports <ChevronRight size={16} /></button>
                    </div>
                </section>

            </div>
        </div>
    );
}
