// Settings Logic

document.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();
    
    // Populate profile form
    if (user) {
        document.getElementById('prof-name').value = user.name || '';
        document.getElementById('prof-email').value = user.email || '';
    }

    // Handle Profile Save
    document.getElementById('profile-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = document.getElementById('prof-name').value;
        
        // Update current user
        user.name = newName;
        localStorage.setItem('currentUser', JSON.stringify(user));

        // Update in users list
        const users = JSON.parse(localStorage.getItem('users'));
        const userIndex = users.findIndex(u => u.email === user.email);
        if (userIndex > -1) {
            users[userIndex].name = newName;
            localStorage.setItem('users', JSON.stringify(users));
        }

        // Update Header
        const headerUserName = document.getElementById('header-user-name');
        const headerAvatar = document.getElementById('header-avatar');
        if (headerUserName) headerUserName.textContent = newName;
        if (headerAvatar) headerAvatar.textContent = newName.charAt(0).toUpperCase();

        const msg = document.getElementById('settings-msg');
        msg.style.display = 'block';
        setTimeout(() => msg.style.display = 'none', 3000);
    });

    // Handle Password Change
    document.getElementById('password-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const curr = document.getElementById('curr-pwd').value;
        const newP = document.getElementById('new-pwd').value;
        const msg = document.getElementById('pwd-msg');

        if (curr !== user.password) {
            msg.textContent = 'Incorrect current password';
            msg.style.color = 'var(--danger)';
            msg.style.display = 'block';
            return;
        }

        user.password = newP;
        localStorage.setItem('currentUser', JSON.stringify(user));

        // Update in users list
        const users = JSON.parse(localStorage.getItem('users'));
        const userIndex = users.findIndex(u => u.email === user.email);
        if (userIndex > -1) {
            users[userIndex].password = newP;
            localStorage.setItem('users', JSON.stringify(users));
        }

        msg.textContent = 'Password updated successfully!';
        msg.style.color = 'var(--success)';
        msg.style.display = 'block';
        document.getElementById('password-form').reset();
        setTimeout(() => msg.style.display = 'none', 3000);
    });

    // Handle duplicate theme toggle from settings
    const settingsToggle = document.getElementById('settings-theme-toggle');
    if (settingsToggle) {
        settingsToggle.addEventListener('click', () => {
            const root = document.documentElement;
            const topbarToggle = document.getElementById('toggle-theme');
            
            if (root.getAttribute('data-theme') === 'dark') {
                root.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if(topbarToggle) topbarToggle.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if(topbarToggle) topbarToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }
});
