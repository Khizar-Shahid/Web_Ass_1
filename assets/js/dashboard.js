// Dashboard logic
document.addEventListener('DOMContentLoaded', () => {
    // Populate stats
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const products = JSON.parse(localStorage.getItem('products')) || [];
    
    // Default products if empty to show stats
    let totalRevenue = 12500;
    let totalOrders = 342;

    if (products.length > 0) {
        totalOrders = products.length * 5; // mock
        totalRevenue = products.reduce((acc, p) => acc + (p.price * (Math.floor(Math.random() * 10) + 1)), 0);
    }

    document.getElementById('total-users').textContent = users.length;
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('total-revenue').textContent = totalRevenue.toLocaleString();

    // Chart
    const ctx = document.getElementById('dashboardChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }
});
