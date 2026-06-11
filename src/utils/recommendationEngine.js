export const generateRecommendations = (skills) => {
    const recommendations = [];

    if (skills === 'Farming') {
        recommendations.push(
            { title: 'Agro-processing Business', desc: 'Process raw farm materials into finished goods to increase profit margins.', icon: 'tractor' },
            { title: 'Organic Farming', desc: 'Cultivate high demand organic produce without synthetic fertilizers.', icon: 'leaf' }
        );
    } else if (skills === 'Tailoring') {
        recommendations.push(
            { title: 'Stitching Business', desc: 'Start a boutique or standard stitching service in your local community.', icon: 'scissors' }
        );
    } else if (skills === 'Handicrafts') {
        recommendations.push(
            { title: 'Handmade Products Selling', desc: 'Sell custom crafted goods at local markets or online platforms.', icon: 'palette' }
        );
    } else if (skills === 'Dairy') {
        recommendations.push(
            { title: 'Milk Production', desc: 'Set up a small-scale milk production and distribution center.', icon: 'milk' }
        );
    } else if (skills === 'Digital Skills') {
        recommendations.push(
            { title: 'Online Services Hub', desc: 'Provide digital filing, data-entry, and online application services.', icon: 'laptop' }
        );
    } else {
        recommendations.push(
            { title: 'General Retail', desc: 'Start a small general retail store in your community.', icon: 'store' }
        );
    }

    return recommendations;
};
