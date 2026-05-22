document.addEventListener('DOMContentLoaded', function() {
    const balBox = document.getElementById('total-balance');
    const incBox = document.getElementById('total-income');
    const expBox = document.getElementById('total-expense');
    const transList = document.getElementById('transaction-list');
    const formAdd = document.getElementById('transaction-form');
    const descInput = document.getElementById('trans-desc');
    const amtInput = document.getElementById('trans-amount');
    const typeInput = document.getElementById('trans-type');
    const catInput = document.getElementById('trans-category');
    const dateInput = document.getElementById('trans-date');
    const goalBar = document.getElementById('goal-progress-fill');
    const goalText = document.getElementById('goal-status');
    const topCatEl = document.getElementById('top-category-text');
    const moodText = document.getElementById('momentum-text');
    const qBtns = document.querySelectorAll('.quick-action');

    let allTx = JSON.parse(localStorage.getItem('financeTransactions')) || [];
    let pieChart = null;
    let monthChart = null;
    let catChart = null;
    const goalTarget = 15000;

    // hide canvas and show a text message when there is no chart data
    function hideChartShowMessage(canvasId, messageText) {
        let canvas = document.getElementById(canvasId);
        if (!canvas) return;
        let parent = canvas.parentElement;
        canvas.style.display = 'none';
        let existingMsg = parent.querySelector('.no-chart-msg');
        if (!existingMsg) {
            let p = document.createElement('p');
            p.className = 'no-chart-msg';
            p.style.color = 'var(--muted)';
            p.style.fontSize = '14px';
            p.style.textAlign = 'center';
            p.style.padding = '20px';
            p.innerText = messageText;
            parent.appendChild(p);
        }
    }

    // show canvas again and remove the no-data message
    function showChartHideMessage(canvasId) {
        let canvas = document.getElementById(canvasId);
        if (!canvas) return;
        let parent = canvas.parentElement;
        canvas.style.display = 'block';
        let existingMsg = parent.querySelector('.no-chart-msg');
        if (existingMsg) {
            existingMsg.remove();
        }
    }

    function getDateStr(tx) {
        return tx.date || new Date(tx.id).toISOString().split('T')[0];
    }

    function saveTx() {
        localStorage.setItem('financeTransactions', JSON.stringify(allTx));
    }

    function drawPie(income, expense) {
        if (allTx.length === 0 || (income === 0 && expense === 0)) {
            if (pieChart) pieChart.destroy();
            hideChartShowMessage('financeChart', 'No transactions yet');
            return;
        }
        showChartHideMessage('financeChart');
        const ctx = document.getElementById('financeChart').getContext('2d');
        if (pieChart) pieChart.destroy();
        pieChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Income', 'Expense'],
                datasets: [{ data: [income, expense], backgroundColor: ['#22c55e', '#ef4444'], borderWidth: 0 }]
            },
            options: { responsive: true, cutout: '70%', plugins: { legend: { labels: { color: '#9ca3c7' } } } }
        });
    }

    function drawMonth(income, expense) {
        const months = {};
        const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        allTx.forEach(tx => {
            const d = new Date(getDateStr(tx));
            const key = monthNames[d.getMonth()];
            if (!months[key]) months[key] = { income: 0, expense: 0 };
            if (tx.type === 'income') months[key].income += tx.amount;
            else months[key].expense += tx.amount;
        });
        const labels = Object.keys(months);
        if (labels.length === 0) {
            if (monthChart) monthChart.destroy();
            hideChartShowMessage('monthlyChart', 'No transactions yet');
            return;
        }
        showChartHideMessage('monthlyChart');
        const ctx = document.getElementById('monthlyChart').getContext('2d');
        if (monthChart) monthChart.destroy();
        monthChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Income', data: labels.map(l => months[l].income), borderColor: '#22c55e', tension: 0.3 },
                    { label: 'Expense', data: labels.map(l => months[l].expense), borderColor: '#ef4444', tension: 0.3 }
                ]
            },
            options: { responsive: true, plugins: { legend: { labels: { color: '#9ca3c7' } } }, scales: { x: { ticks: { color: '#9ca3c7' } }, y: { ticks: { color: '#9ca3c7' } } } }
        });
    }

    function drawCat() {
        const cats = {};
        allTx.filter(tx => tx.type === 'expense').forEach(tx => {
            const name = tx.category || 'Other';
            cats[name] = (cats[name] || 0) + tx.amount;
        });
        const labels = Object.keys(cats);
        if (labels.length === 0) {
            if (catChart) catChart.destroy();
            hideChartShowMessage('categoryChart', 'No transactions yet');
            return;
        }
        showChartHideMessage('categoryChart');
        const ctx = document.getElementById('categoryChart').getContext('2d');
        if (catChart) catChart.destroy();
        catChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{ label: 'Expense', data: labels.map(l => cats[l]), backgroundColor: ['#3b82f6','#a855f7','#f59e0b','#ef4444','#22c55e'] }]
            },
            options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#9ca3c7' } }, y: { ticks: { color: '#9ca3c7' } } } }
        });
    }

    function updateUI() {
        const income = allTx.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
        const expense = allTx.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0);
        const balance = income - expense;

        if (balBox) balBox.innerText = '₹' + balance.toFixed(2);
        if (incBox) incBox.innerText = '₹' + income.toFixed(2);
        if (expBox) expBox.innerText = '₹' + expense.toFixed(2);

        drawPie(income, expense);
        drawMonth(income, expense);
        drawCat();

        const progress = Math.max(0, Math.min(100, (balance / goalTarget) * 100));
        if (goalBar) goalBar.style.width = progress + '%';
        if (goalText) goalText.innerText = `Goal progress: ${progress.toFixed(0)}% of ₹${goalTarget.toLocaleString()}`;

        const expenseByCat = allTx.filter(tx => tx.type === 'expense').reduce((obj, tx) => {
            obj[tx.category] = (obj[tx.category] || 0) + tx.amount;
            return obj;
        }, {});
        const bestCat = Object.entries(expenseByCat).sort((a, b) => b[1] - a[1])[0];
        if (topCatEl) topCatEl.innerText = bestCat ? `${bestCat[0]} — ₹${bestCat[1].toFixed(0)}` : 'No expenses yet.';
        if (moodText) moodText.innerText = expense > income ? 'Spending above income, try a calm week.' : 'Good momentum — savings are ahead.';

        if (transList) {
            transList.innerHTML = '';
            allTx.slice().reverse().forEach(tx => {
                const li = document.createElement('li');
                const colorClass = tx.type === 'income' ? 'text-green' : 'text-red';
                const sign = tx.type === 'income' ? '+' : '-';
                const catLabel = tx.category ? ' [' + tx.category + ']' : '';
                const dt = getDateStr(tx);
                li.innerHTML = '<span>' + tx.desc + catLabel + ' <small style="color:var(--muted)">' + dt + '</small></span><span class="' + colorClass + '">' + sign + '₹' + tx.amount.toFixed(2) + '</span><button class="delete-btn" data-id="' + tx.id + '">Delete</button>';
                transList.appendChild(li);
            });
        }
    }

    function addQuickTx(type) {
        const today = new Date().toISOString().split('T')[0];
        if (type === 'income') {
            allTx.push({ id: Date.now(), desc: 'Salary bonus', amount: 5200, type: 'income', category: 'Salary', date: today });
        } else if (type === 'expense') {
            allTx.push({ id: Date.now(), desc: 'Campus food', amount: 280, type: 'expense', category: 'Food', date: today });
        } else if (type === 'goal') {
            allTx.push({ id: Date.now(), desc: 'Goal top-up', amount: 1500, type: 'income', category: 'Savings', date: today });
        }
        saveTx();
        updateUI();
    }

    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    qBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            addQuickTx(this.dataset.action);
        });
    });

    if (formAdd) {
        formAdd.addEventListener('submit', function(e) {
            e.preventDefault();
            const newTx = {
                id: Date.now(),
                desc: descInput.value.trim(),
                amount: parseFloat(amtInput.value) || 0,
                type: typeInput.value,
                category: catInput ? catInput.value : 'Other',
                date: dateInput ? dateInput.value : new Date().toISOString().split('T')[0]
            };
            allTx.push(newTx);
            saveTx();
            descInput.value = '';
            amtInput.value = '';
            updateUI();
        });
    }

    if (transList) {
        transList.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn')) {
                const id = parseInt(e.target.getAttribute('data-id'), 10);
                allTx = allTx.filter(tx => tx.id !== id);
                saveTx();
                updateUI();
            }
        });
    }

    updateUI();
});
