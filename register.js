const form = document.querySelector('#reg-form');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const confirmInput = document.querySelector('#confirm-password');
const passError = document.querySelector('#pass-error');
const confirmError = document.querySelector('#confirm-pass-error');
const userError = document.querySelector('#user-error');

passwordInput.addEventListener('input', () => {
    if (passwordInput.value.length < 8) {
        passError.textContent = 'Password must be at least 8 characters';
        passwordInput.style.border = '2px solid red';
    } else {
        passError.textContent = '';
        passwordInput.style.border = '2px solid #22c55e';
    }
});

confirmInput.addEventListener('input', () => {
    if (confirmInput.value === '') {
        confirmError.textContent = '';
        return;
    }
    if (confirmInput.value !== passwordInput.value) {
        confirmError.textContent = 'Passwords do not match';
        confirmInput.style.border = '2px solid red';
    } else {
        confirmError.textContent = '';
        confirmInput.style.border = '2px solid #22c55e';
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (passwordInput.value.length < 8) {
        alert('Password must be at least 8 characters.');
        return;
    }

    if (passwordInput.value !== confirmInput.value) {
        alert('Passwords do not match!');
        return;
    }

    const newUser = {
        username: usernameInput.value.trim(),
        password: passwordInput.value
    };

    if (!newUser.username) {
        alert('Please enter a username.');
        return;
    }

    const existing = JSON.parse(localStorage.getItem('financeUser'));
    if (existing && existing.username.toLowerCase() === newUser.username.toLowerCase()) {
        userError.textContent = 'User already exists';
        usernameInput.style.border = '2px solid red';
        return;
    }

    userError.textContent = '';
    localStorage.setItem('financeUser', JSON.stringify(newUser));
    alert('Account created!');
    window.location.href = 'dashboard.html';
});
