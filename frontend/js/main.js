// Base URL for API
const API_URL = 'https://medstudy-backend-dw03.onrender.com/api';

function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Redirect if not logged in
function checkAuth() {
    if (!getToken()) {
        window.location.href = '/login';
    }
}

function checkAdmin() {
    const user = getUser();
    if (!user || user.role !== 'admin') {
        window.location.href = '/dashboard';
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
}

// Update UI depending on authentication
function updateNavbar() {
    const user = getUser();
    const navRight = document.getElementById('nav-right');
    if (!navRight) return;

    if (user) {
        let adminLink = user.role === 'admin' ? '<li class="nav-item"><a class="nav-link" href="/admin">Admin Panel</a></li>' : '';
        navRight.innerHTML = `
            ${adminLink}
            <li class="nav-item"><a class="nav-link" href="/dashboard">Dashboard</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout (${user.name})</a></li>
        `;
    }
}

document.addEventListener('DOMContentLoaded', updateNavbar);
