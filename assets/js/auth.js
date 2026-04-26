// Authentication & Route Protection

// Initial setup
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

// Redirect if already logged in on auth pages
function checkAlreadyLoggedIn() {
    if (localStorage.getItem('loggedIn') === 'true') {
        window.location.href = 'dashboard.html';
    }
}

// Route Protection
function protectRoute() {
    if (localStorage.getItem('loggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
}

// Signup
function signup(email, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'User already exists' };
    }
    users.push({ email, password, role: 'Admin', name: email.split('@')[0] });
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true };
}

// Login
function login(email, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
}

// Logout
function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Get Current User
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}
