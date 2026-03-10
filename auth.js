// Authentication Logic

// Check if user is already logged in
const currentUser = sessionStorage.getItem('currentUser');
if (currentUser) {
    window.location.href = 'dashboard.html';
}

// Toggle between login and register forms
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});

// Register Form Submission
document.getElementById('registerFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;
    
    // Validation
    if (!name) {
        showToast('Please enter your full name', 'error');
        return;
    }
    
    // Phone validation (10 digits)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        showToast('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    // Password validation (min 6 characters)
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(u => u.phone === phone);
    
    if (existingUser) {
        showToast('User with this phone number already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        name,
        phone,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showToast('Account created successfully! Please login.');
    
    // Switch to login form
    setTimeout(() => {
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        document.getElementById('registerFormElement').reset();
    }, 1500);
});

// Login Form Submission
document.getElementById('loginFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const phone = document.getElementById('loginPhone').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        showToast('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    // Find user
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.phone === phone && u.password === password);
    
    if (!user) {
        showToast('Invalid phone number or password', 'error');
        return;
    }
    
    // Update last login time
    user.lastLogin = new Date().toISOString();
    localStorage.setItem('users', JSON.stringify(users));
    
    // Create session
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    showToast('Login successful! Redirecting...');
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
});

// Toast Notification Function
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}