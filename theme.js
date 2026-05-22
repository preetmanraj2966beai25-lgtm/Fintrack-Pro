(function () {
    let body = document.body;

    // load saved theme when page opens
    if (localStorage.getItem('siteTheme') === 'light') {
        body.classList.add('light-mode');
    }

    // update button text so user knows current mode
    function updateThemeButtonText() {
        let navBtn = document.getElementById('theme-toggle-btn');
        let standBtn = document.getElementById('theme-toggle-standalone');

        if (body.classList.contains('light-mode')) {
            if (navBtn) navBtn.innerText = 'Switch to Dark Mode';
            if (standBtn) standBtn.innerText = 'Switch to Dark Mode';
        } else {
            if (navBtn) navBtn.innerText = 'Switch to Light Mode';
            if (standBtn) standBtn.innerText = 'Switch to Light Mode';
        }
    }

    // flip theme and save choice
    function toggleTheme() {
        body.classList.toggle('light-mode');

        if (body.classList.contains('light-mode')) {
            localStorage.setItem('siteTheme', 'light');
        } else {
            localStorage.setItem('siteTheme', 'dark');
        }

        updateThemeButtonText();
    }

    updateThemeButtonText();

    let navBtn = document.getElementById('theme-toggle-btn');
    let standBtn = document.getElementById('theme-toggle-standalone');

    if (navBtn) {
        navBtn.addEventListener('click', toggleTheme);
    }

    if (standBtn) {
        standBtn.addEventListener('click', toggleTheme);
    }
})();
