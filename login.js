const loginForm = document.querySelector('#login-form');
const userInput = document.querySelector('#login-user');
const passInput = document.querySelector('#login-pass');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const storedData = JSON.parse(localStorage.getItem('financeUser'));

    if (!storedData) {
        alert('No user found. Please register first!');
        return;
    }

    if (userInput.value === storedData.username && passInput.value === storedData.password) {
        window.location.href = 'dashboard.html';
    } else {
        alert('Incorrect username or password.');
    }
});
