// Notifications Logic

let notificationsList = JSON.parse(localStorage.getItem('notifications'));

if (!notificationsList) {
    notificationsList = [
        { id: 1, title: 'New User Registered', desc: 'A new user (john@example.com) just signed up.', time: '2 mins ago', read: false },
        { id: 2, title: 'Order Placed', desc: 'Order #10234 has been successfully processed.', time: '1 hour ago', read: false },
        { id: 3, title: 'System Alert', desc: 'Server maintenance scheduled for tonight at 2 AM.', time: '5 hours ago', read: true }
    ];
    localStorage.setItem('notifications', JSON.stringify(notificationsList));
}

function renderNotifications() {
    const list = document.getElementById('notifications-list');
    list.innerHTML = '';

    if (notificationsList.length === 0) {
        list.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No notifications to display</div>';
        return;
    }

    notificationsList.forEach((notif, index) => {
        const div = document.createElement('div');
        div.className = `notification-item ${!notif.read ? 'unread' : ''}`;
        
        div.innerHTML = `
            <div class="notif-content">
                <div class="notif-title">${notif.title}</div>
                <div style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.25rem;">${notif.desc}</div>
                <div class="notif-time">${notif.time}</div>
            </div>
            <div class="notif-actions">
                ${!notif.read ? `<button class="btn" style="background: var(--success); color: white; padding: 0.25rem 0.5rem;" onclick="markRead(${index})"><i class="fas fa-check"></i></button>` : ''}
                <button class="btn btn-danger" style="padding: 0.25rem 0.5rem;" onclick="deleteNotification(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(div);
    });
}

function markRead(index) {
    notificationsList[index].read = true;
    localStorage.setItem('notifications', JSON.stringify(notificationsList));
    renderNotifications();
}

function deleteNotification(index) {
    notificationsList.splice(index, 1);
    localStorage.setItem('notifications', JSON.stringify(notificationsList));
    renderNotifications();
}

function markAllRead() {
    notificationsList.forEach(n => n.read = true);
    localStorage.setItem('notifications', JSON.stringify(notificationsList));
    renderNotifications();
}

document.addEventListener('DOMContentLoaded', () => {
    renderNotifications();
});
