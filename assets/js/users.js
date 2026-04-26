// Users Logic
let usersList = JSON.parse(localStorage.getItem('users')) || [];

function renderUsers(filterText = '') {
    const tbody = document.getElementById('users-table-body');
    tbody.innerHTML = '';
    
    usersList.forEach((user, index) => {
        if (filterText && !user.name.toLowerCase().includes(filterText) && !user.email.toLowerCase().includes(filterText)) {
            return;
        }

        const tr = document.createElement('tr');
        
        const statusClass = user.status === 'Active' || !user.status ? 'badge-success' : 'badge-danger';
        const displayStatus = user.status || 'Active';

        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td><span class="badge ${statusClass}">${displayStatus}</span></td>
            <td>
                <button class="btn btn-primary" style="padding: 0.25rem 0.5rem; margin-right: 0.5rem;" onclick="editUser(${index})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" style="padding: 0.25rem 0.5rem;" onclick="deleteUser(${index})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openUserModal(editIndex = -1) {
    const modal = document.getElementById('userModal');
    const form = document.getElementById('user-form');
    form.reset();
    
    if (editIndex > -1) {
        document.getElementById('modal-title').textContent = 'Edit User';
        const user = usersList[editIndex];
        document.getElementById('user-index').value = editIndex;
        document.getElementById('u-name').value = user.name;
        document.getElementById('u-email').value = user.email;
        document.getElementById('u-role').value = user.role || 'Viewer';
        document.getElementById('u-status').value = user.status || 'Active';
    } else {
        document.getElementById('modal-title').textContent = 'Add User';
        document.getElementById('user-index').value = '';
    }
    
    modal.classList.add('show');
}

function closeUserModal() {
    document.getElementById('userModal').classList.remove('show');
}

function editUser(index) {
    openUserModal(index);
}

function deleteUser(index) {
    if (confirm('Are you sure you want to delete this user?')) {
        usersList.splice(index, 1);
        localStorage.setItem('users', JSON.stringify(usersList));
        renderUsers();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderUsers();

    document.getElementById('search-user').addEventListener('input', (e) => {
        renderUsers(e.target.value.toLowerCase());
    });

    document.getElementById('user-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const index = document.getElementById('user-index').value;
        const name = document.getElementById('u-name').value;
        const email = document.getElementById('u-email').value;
        const role = document.getElementById('u-role').value;
        const status = document.getElementById('u-status').value;
        
        const userData = { name, email, role, status, password: 'password123' };

        if (index === '') {
            // Check if email exists
            if (usersList.find(u => u.email === email)) {
                alert('Email already exists');
                return;
            }
            usersList.push(userData);
        } else {
            userData.password = usersList[index].password; // Keep old password
            usersList[index] = userData;
        }

        localStorage.setItem('users', JSON.stringify(usersList));
        closeUserModal();
        renderUsers();
    });
});
