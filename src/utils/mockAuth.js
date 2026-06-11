export const loginUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('liv-users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('liv-currentUser', JSON.stringify(user));
        return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials. Please check your email and password.' };
};

export const registerUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('liv-users') || '[]');
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'User already exists with this email.' };
    }
    const newUser = { id: Date.now(), email, password, profileSet: false };
    users.push(newUser);
    localStorage.setItem('liv-users', JSON.stringify(users));
    localStorage.setItem('liv-currentUser', JSON.stringify(newUser));
    return { success: true, user: newUser };
};

export const logoutUser = () => {
    localStorage.removeItem('liv-currentUser');
};

export const getCurrentUser = () => {
    const userStr = localStorage.getItem('liv-currentUser');
    return userStr ? JSON.parse(userStr) : null;
};

export const updateCurrentUser = (updates) => {
    const user = getCurrentUser();
    if (user) {
        const updatedUser = { ...user, ...updates };
        localStorage.setItem('liv-currentUser', JSON.stringify(updatedUser));
        // sync back to users array
        const users = JSON.parse(localStorage.getItem('liv-users') || '[]');
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem('liv-users', JSON.stringify(users));
        }
        return updatedUser;
    }
    return null;
};

export const getMockAnalytics = () => {
    const users = JSON.parse(localStorage.getItem('liv-users') || '[]');

    // Create some fake users if none exist just for the chart
    const userCount = users.length > 0 ? users.length * 3 + 12 : 12;

    // Gather actual skills from registered users
    const realSkills = users.filter(u => u.skills).map(u => u.skills);

    // Base mock distribution
    const chartData = [
        { name: 'Farming', value: 15 },
        { name: 'Tailoring', value: 8 },
        { name: 'Handicrafts', value: 12 },
        { name: 'Dairy', value: 6 },
        { name: 'Digital', value: 10 }
    ];

    // Add real values to mock distribution
    realSkills.forEach(skill => {
        let exactSkill = skill;
        if (skill === 'Digital Skills') exactSkill = 'Digital';
        const chartItem = chartData.find(c => c.name === exactSkill);
        if (chartItem) {
            chartItem.value += 1;
        }
    });

    return { userCount, chartData };
};
