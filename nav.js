const initNav = () => {
    const user = JSON.parse(localStorage.getItem('financeUser'));
    const username = user ? user.username : 'Guest';
    const page = window.location.pathname.split('/').pop() || 'index.html';

    const nav = document.createElement('nav');
    nav.className = 'main-nav';
    nav.innerHTML = `
        <div class="nav-brand">FinTrack Pro</div>
        <div class="nav-links">
            <a href="dashboard.html" class="${page === 'dashboard.html' ? 'active' : ''}">Dashboard</a>
            <a href="market.html" class="${page === 'market.html' ? 'active' : ''}">Market</a>
            <a href="analytics.html" class="${page === 'analytics.html' ? 'active' : ''}">Analytics</a>
        </div>
        <div class="nav-user">
            <span class="user-badge">${username}</span>
            <div class="user-dropdown">
                <a href="dashboard.html">Profile Settings</a>
                <button type="button" id="theme-toggle-btn">Switch to Light Mode</button>
                <button type="button" id="logout-btn">Log Out</button>
            </div>
        </div>
    `;

    document.body.insertBefore(nav, document.body.firstChild);

    document.getElementById('logout-btn').addEventListener('click', () => {
        // localStorage.removeItem('financeUser');    //this deletes the user data from the local storage on logout
        window.location.href = 'index.html';
    });

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
        <span>AI Bot: <a href="https://js.puter.com/" target="_blank">Puter AI (js.puter.com)</a></span>
        <span>Crypto Prices: <a href="https://www.coingecko.com/en/api" target="_blank">CoinGecko API</a></span>
    `;
    document.body.appendChild(footer);
};

if (document.body.dataset.nav !== 'off') {
    initNav();
}
