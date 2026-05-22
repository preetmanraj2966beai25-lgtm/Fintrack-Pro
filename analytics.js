let transactions = JSON.parse(localStorage.getItem('financeTransactions')) || [];

const getDateStr = (t) => {
    if (t.date) return t.date;
    return new Date(t.id).toISOString().split('T')[0];
};

const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];


// 1. DATA CALCULATIONS
const getMonthlyData = () => {
    const months = {};
    transactions.forEach(t => {
        const d = new Date(getDateStr(t));
        const key = monthNames[d.getMonth()] + ' ' + d.getFullYear();
        if (!months[key]) months[key] = { income: 0, expense: 0 };
        
        if (t.type === 'income') months[key].income += t.amount;
        else if (t.type === 'expense') months[key].expense += t.amount;
    });
    const labels = Object.keys(months);
    return { labels, income: labels.map(l => months[l].income), expense: labels.map(l => months[l].expense) };
};

const getYearlyData = () => {
    const years = {};
    transactions.forEach(t => {
        const yr = new Date(getDateStr(t)).getFullYear();
        if (!years[yr]) years[yr] = { income: 0, expense: 0 };
        
        if (t.type === 'income') years[yr].income += t.amount;
        else if (t.type === 'expense') years[yr].expense += t.amount;
    });
    const labels = Object.keys(years).sort();
    return { labels, income: labels.map(y => years[y].income), expense: labels.map(y => years[y].expense) };
};

const getDailyData = () => {
    const days = {};
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().split('T')[0];
        days[key] = { income: 0, expense: 0 };
    }
    
    transactions.forEach(t => {
        const key = getDateStr(t);
        if (days[key] !== undefined) {
            if (t.type === 'income') days[key].income += t.amount;
            else if (t.type === 'expense') days[key].expense += t.amount;
        }
    });
    const labels = Object.keys(days).map(k => k.slice(5)); // Just show month-day
    return { labels, income: Object.values(days).map(d => d.income), expense: Object.values(days).map(d => d.expense) };
};

const getCategoryData = () => {
    const cats = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
        const cat = t.category || 'Other';
        cats[cat] = (cats[cat] || 0) + t.amount;
    });
    const sorted = Object.entries(cats).sort((a, b) => b[1] - a[1]);
    return { labels: sorted.map(s => s[0]), values: sorted.map(s => s[1]) };
};



// 2. CHART.JS RENDERING ENGINE
const chartColors = ['#3b82f6','#a855f7','#22c55e','#ef4444','#f59e0b','#06b6d4','#ec4899'];

const makeBar = (id, labels, income, expense) => {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                { label: 'Income', data: income, backgroundColor: '#22c55e' },
                { label: 'Expense', data: expense, backgroundColor: '#ef4444' }
            ]
        },
        options: { responsive: true, plugins: { legend: { labels: { color: '#9ca3c7' } } }, scales: { x: { ticks: { color: '#9ca3c7' } }, y: { ticks: { color: '#9ca3c7' } } } }
    });
};

const makeLine = (id, labels, income, expense) => {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [
                { label: 'Income', data: income, borderColor: '#22c55e', backgroundColor: 'transparent', tension: 0.3, pointBackgroundColor: '#22c55e', pointRadius: 4 },
                { label: 'Expense', data: expense, borderColor: '#ef4444', backgroundColor: 'transparent', tension: 0.3, pointBackgroundColor: '#ef4444', pointRadius: 4 }
            ]
        },
        options: { responsive: true, plugins: { legend: { labels: { color: '#9ca3c7' } } }, scales: { x: { ticks: { color: '#9ca3c7' } }, y: { ticks: { color: '#9ca3c7' } } } }
    });
};

const makePie = (id, labels, values) => {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data: values, backgroundColor: chartColors }] },
        options: { responsive: true, plugins: { legend: { labels: { color: '#9ca3c7' } } } }
    });
};

// hide canvas and show message when chart has no real data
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

const monthly = getMonthlyData();
const yearly = getYearlyData();
const daily = getDailyData();
const cats = getCategoryData();

if (monthly.labels.length > 0) {
    showChartHideMessage('monthlyChart');
    makeLine('monthlyChart', monthly.labels, monthly.income, monthly.expense);
} else {
    hideChartShowMessage('monthlyChart', 'No transactions yet');
}

if (yearly.labels.length > 0) {
    showChartHideMessage('yearlyChart');
    makeBar('yearlyChart', yearly.labels, yearly.income, yearly.expense);
} else {
    hideChartShowMessage('yearlyChart', 'No transactions yet');
}

// daily chart always has 7 day labels from our loop
makeLine('dailyChart', daily.labels, daily.income, daily.expense);

if (cats.labels.length > 0) {
    showChartHideMessage('categoryChart');
    showChartHideMessage('topCategoryChart');
    makePie('categoryChart', cats.labels, cats.values);
    makePie('topCategoryChart', cats.labels.slice(0, 5), cats.values.slice(0, 5));
} else {
    hideChartShowMessage('categoryChart', 'No transactions yet');
    hideChartShowMessage('topCategoryChart', 'No transactions yet');
}

const totalIncome = transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
const totalExpense = transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);

if (transactions.length === 0 || (totalIncome === 0 && totalExpense === 0)) {
    hideChartShowMessage('overallChart', 'No transactions yet');
} else {
    showChartHideMessage('overallChart');
    makePie('overallChart', ['Income', 'Expense'], [totalIncome, totalExpense]);
}

// css background bars for health and category charts
const renderDOMGraphs = () => {
    const healthChartContainer = document.getElementById('custom-health-chart');
    const domOverallChart = document.getElementById('custom-overall-chart');
    const domCategoryChart = document.getElementById('custom-category-chart');

    let inc = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    let exp = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    let sav = transactions.filter(t => t.type === 'savings').reduce((acc, t) => acc + t.amount, 0);
    
    if (healthChartContainer) {
        let maxHealth = Math.max(inc, exp, sav);
        healthChartContainer.innerHTML = '';
        if (maxHealth === 0) {
            healthChartContainer.innerHTML = "<p style='color:gray; font-size:14px;'>No data.</p>";
        } else {
            const makeHealthBar = (lbl, amt, col, delay) => {
                let wrap = document.createElement('div');
                wrap.className = 'bar-wrapper';
          
                wrap.innerHTML = `<div class="bar-fill" style="height: 0%; background-color:${col};">₹${amt}</div><div class="bar-label">${lbl}</div>`;
                healthChartContainer.appendChild(wrap);
                
                setTimeout(() => {
                    wrap.querySelector('.bar-fill').style.height = `${(amt/maxHealth)*100}%`;
                }, delay);
            };
            makeHealthBar('Income', inc, '#22c55e', 50);
            makeHealthBar('Expense', exp, '#ef4444', 100);
            makeHealthBar('Savings', sav, '#3b82f6', 150);
        }
    }

    if (domOverallChart) {
        let maxOverall = Math.max(inc, exp);
        domOverallChart.innerHTML = '';
        if (maxOverall === 0) {
            domOverallChart.innerHTML = "<p style='color:gray; font-size:14px;'>No data.</p>";
        } else {
            const makeOverallBar = (lbl, amt, col, delay) => {
                let wrap = document.createElement('div');
                wrap.className = 'bar-wrapper';
                wrap.innerHTML = `<div class="bar-fill" style="height: 0%; background-color:${col};">₹${amt}</div><div class="bar-label">${lbl}</div>`;
                domOverallChart.appendChild(wrap);
                
                setTimeout(() => {
                    wrap.querySelector('.bar-fill').style.height = `${(amt/maxOverall)*100}%`;
                }, delay);
            };
            makeOverallBar('Income', inc, '#22c55e', 50);
            makeOverallBar('Expense', exp, '#ef4444', 100);
        }
    }

    if (domCategoryChart) {
        let catTotals = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            let c = t.category || 'Other';
            catTotals[c] = (catTotals[c] || 0) + t.amount;
        });
        
        let labels = Object.keys(catTotals);
        domCategoryChart.innerHTML = '';
        
        if (labels.length === 0) {
            domCategoryChart.innerHTML = "<p style='color:gray; font-size:14px;'>No expenses.</p>";
        } else {
            let maxCat = Math.max(...Object.values(catTotals));
            let cols = ['#3b82f6', '#a855f7', '#f59e0b', '#06b6d4', '#ec4899'];
            
            labels.forEach((lbl, i) => {
                let amt = catTotals[lbl];
                let wrap = document.createElement('div');
                wrap.className = 'bar-wrapper';
                wrap.innerHTML = `<div class="bar-fill" style="height: 0%; background-color:${cols[i % cols.length]};">₹${amt}</div><div class="bar-label">${lbl}</div>`;
                domCategoryChart.appendChild(wrap);
                
                setTimeout(() => {
                    wrap.querySelector('.bar-fill').style.height = `${(amt/maxCat)*100}%`;
                }, 50 + (i * 50)); // This makes the bars pop up very rapidly
            });
        }
    }
};

renderDOMGraphs();