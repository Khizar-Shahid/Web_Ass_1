// Main Application Logic (Sidebar, Dark mode, etc.)

document.addEventListener('DOMContentLoaded', () => {
    // Theme setup
    const toggleThemeBtn = document.getElementById('toggle-theme');
    const root = document.documentElement;
    
    // Check local storage for theme
    if (localStorage.getItem('theme') === 'dark') {
        root.setAttribute('data-theme', 'dark');
        if(toggleThemeBtn) toggleThemeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if (toggleThemeBtn) {
        toggleThemeBtn.addEventListener('click', () => {
            if (root.getAttribute('data-theme') === 'dark') {
                root.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                toggleThemeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                toggleThemeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }

    // Sidebar Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('show');
        });
    }

    // Setup User Info in Header
    const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;
    if (currentUser) {
        const headerUserName = document.getElementById('header-user-name');
        const headerAvatar = document.getElementById('header-avatar');
        if (headerUserName) headerUserName.textContent = currentUser.name || currentUser.email.split('@')[0];
        if (headerAvatar) headerAvatar.textContent = (currentUser.name || currentUser.email).charAt(0).toUpperCase();
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if(window.logout) window.logout();
        });
    }

    // Active Sidebar Link
    const currentPath = window.location.pathname.split('/').pop();
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentPath) {
            item.classList.add('active');
        }
    });
});
