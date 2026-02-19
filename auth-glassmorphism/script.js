// Form Elements
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');
const authContainer = document.getElementById('authContainer');
const dashboardContainer = document.getElementById('dashboardContainer');
const successModal = document.getElementById('successModal');

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showDashboard(JSON.parse(currentUser));
    }
});

// Login Form Submission
loginFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate
    if (!validateEmail(email)) {
        showError('loginEmail', 'Please enter a valid email');
        return;
    }
    
    if (password.length < 8) {
        showError('loginPassword', 'Password must be at least 8 characters');
        return;
    }
    
    // Show loading
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        loginBtn.classList.remove('loading');
        
        if (user) {
            if (rememberMe) {
                localStorage.setItem('currentUser', JSON.stringify(user));
            }
            showDashboard(user);
        } else {
            showError('loginPassword', 'Invalid email or password');
        }
    }, 1500);
});

// Register Form Submission
registerFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;
    
    // Validate
    let isValid = true;
    
    if (name.length < 2) {
        showError('registerName', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        showError('registerEmail', 'Please enter a valid email');
        isValid = false;
    }
    
    if (password.length < 8) {
        showError('registerPassword', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    if (password !== confirm) {
        showError('registerConfirm', 'Passwords do not match');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Show loading
    const registerBtn = document.getElementById('registerBtn');
    registerBtn.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if email already exists
        if (users.find(u => u.email === email)) {
            registerBtn.classList.remove('loading');
            showError('registerEmail', 'Email already registered');
            return;
        }
        
        // Save user
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        registerBtn.classList.remove('loading');
        
        // Show success modal
        showSuccessModal('Account created successfully! Redirecting to login...');
        
        // Switch to login after 2 seconds
        setTimeout(() => {
            switchForm('login');
            registerFormElement.reset();
            document.getElementById('loginEmail').value = email;
        }, 2000);
    }, 1500);
});

// Password Strength Indicator
document.getElementById('registerPassword').addEventListener('input', (e) => {
    const password = e.target.value;
    const strengthBar = document.querySelector('.strength-bar');
    
    if (password.length === 0) {
        strengthBar.className = 'strength-bar';
        return;
    }
    
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    
    if (strength <= 1) {
        strengthBar.className = 'strength-bar weak';
    } else if (strength <= 3) {
        strengthBar.className = 'strength-bar medium';
    } else {
        strengthBar.className = 'strength-bar strong';
    }
});

// Real-time validation
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('blur', () => {
        const errorSpan = input.parentElement.querySelector('.error-msg');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    });
});

// Switch between Login and Register
function switchForm(formType) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (formType === 'register') {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    } else {
        registerForm.classList.remove('active');
        loginForm.classList.add('active');
    }
}

// Toggle Password Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '🙈';
    } else {
        input.type = 'password';
        button.textContent = '👁️';
    }
}

// Show Dashboard
function showDashboard(user) {
    authContainer.style.display = 'none';
    dashboardContainer.classList.add('active');
    document.getElementById('welcomeMessage').textContent = `Hello, ${user.name}!`;
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    dashboardContainer.classList.remove('active');
    authContainer.style.display = 'block';
    loginFormElement.reset();
}

// Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorSpan = input.parentElement.querySelector('.error-msg');
    
    input.style.borderColor = '#ff6b6b';
    errorSpan.textContent = message;
    
    setTimeout(() => {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }, 3000);
}

function showSuccessModal(message) {
    document.getElementById('successMessage').textContent = message;
    successModal.classList.add('show');
    
    setTimeout(() => {
        successModal.classList.remove('show');
    }, 3000);
}

// Close modal on click outside
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('show');
    }
});
