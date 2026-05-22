document.addEventListener('DOMContentLoaded', function() {
   
const assets = [
    { id: 'bitcoin', name: 'Bitcoin (BTC)', priceId: 'btc-price', changeId: 'btc-change', wiki: 'https://en.wikipedia.org/wiki/Bitcoin', buy: 'https://bitcoin.org/en/buy', icon: 'https://assets.coingecko.com/coins/images/1/standard/bitcoin.png' },
    { id: 'ethereum', name: 'Ethereum (ETH)', priceId: 'eth-price', changeId: 'eth-change', wiki: 'https://en.wikipedia.org/wiki/Ethereum', buy: 'https://ethereum.org/', icon: 'https://assets.coingecko.com/coins/images/279/standard/ethereum.png' },
    { id: 'solana', name: 'Solana (SOL)', priceId: 'sol-price', changeId: 'sol-change', wiki: 'https://en.wikipedia.org/wiki/Solana_(blockchain_platform)', buy: 'https://solana.com/', icon: 'https://assets.coingecko.com/coins/images/4128/standard/solana.png' },
    { id: 'cardano', name: 'Cardano (ADA)', priceId: 'ada-price', changeId: 'ada-change', wiki: 'https://en.wikipedia.org/wiki/Cardano_(blockchain_platform)', buy: 'https://cardano.org/', icon: 'https://assets.coingecko.com/coins/images/975/standard/cardano.png' },
    { id: 'ripple', name: 'XRP', priceId: 'xrp-price', changeId: 'xrp-change', wiki: 'https://en.wikipedia.org/wiki/Ripple_(payment_protocol)', buy: 'https://ripple.com/', icon: 'https://assets.coingecko.com/coins/images/44/standard/xrp-symbol-white-128.png' },
    { id: 'dogecoin', name: 'Dogecoin (DOGE)', priceId: 'doge-price', changeId: 'doge-change', wiki: 'https://en.wikipedia.org/wiki/Dogecoin', buy: 'https://dogecoin.com/', icon: 'https://assets.coingecko.com/coins/images/5/standard/dogecoin.png' },
    { id: 'litecoin', name: 'Litecoin (LTC)', priceId: 'ltc-price', changeId: 'ltc-change', wiki: 'https://en.wikipedia.org/wiki/Litecoin', buy: 'https://litecoin.org/', icon: 'https://assets.coingecko.com/coins/images/2/standard/litecoin.png' },
    { id: 'chainlink', name: 'Chainlink (LINK)', priceId: 'link-price', changeId: 'link-change', wiki: 'https://en.wikipedia.org/wiki/Chainlink', buy: 'https://chain.link/', icon: 'https://assets.coingecko.com/coins/images/877/standard/chainlink-new-logo.png' },
    { id: 'polkadot', name: 'Polkadot (DOT)', priceId: 'dot-price', changeId: 'dot-change', wiki: 'https://en.wikipedia.org/wiki/Polkadot_(cryptocurrency)', buy: 'https://polkadot.network/', icon: 'https://assets.coingecko.com/coins/images/12171/standard/polkadot.png' },
    { id: 'avalanche-2', name: 'Avalanche (AVAX)', priceId: 'avax-price', changeId: 'avax-change', wiki: 'https://en.wikipedia.org/wiki/Avalanche_(blockchain_platform)', buy: 'https://www.avax.network/', icon: 'https://assets.coingecko.com/coins/images/12559/standard/Avalanche_Circle_RedWhite_Trans.png' },
    { id: 'binancecoin', name: 'BNB', priceId: 'bnb-price', changeId: 'bnb-change', wiki: 'https://en.wikipedia.org/wiki/Binance', buy: 'https://www.binance.com/', icon: 'https://assets.coingecko.com/coins/images/825/standard/bnb-icon2_2x.png' },
    { id: 'tron', name: 'TRON (TRX)', priceId: 'trx-price', changeId: 'trx-change', wiki: 'https://en.wikipedia.org/wiki/Tron_(cryptocurrency)', buy: 'https://tron.network/', icon: 'https://assets.coingecko.com/coins/images/1094/standard/tron-logo.png' },
    { id: 'shiba-inu', name: 'Shiba Inu', priceId: 'shib-price', changeId: 'shib-change', wiki: 'https://en.wikipedia.org/wiki/Shiba_Inu_(cryptocurrency)', buy: 'https://shibatoken.com/', icon: 'https://assets.coingecko.com/coins/images/11939/standard/shiba.png' },
    { id: 'cosmos', name: 'Cosmos (ATOM)', priceId: 'atom-price', changeId: 'atom-change', wiki: 'https://en.wikipedia.org/wiki/Cosmos_(blockchain)', buy: 'https://cosmos.network/', icon: 'https://assets.coingecko.com/coins/images/1481/standard/cosmos_hub.png' },
    { id: 'matic-network', name: 'Polygon (MATIC)', priceId: 'matic-price', changeId: 'matic-change', wiki: 'https://en.wikipedia.org/wiki/Polygon_(blockchain)', buy: 'https://polygon.technology/', icon: 'https://assets.coingecko.com/coins/images/4713/standard/polygon.png' },
    { id: 'pax-gold', name: 'Gold (PAXG)', priceId: 'gold-price', changeId: 'gold-change', wiki: 'https://en.wikipedia.org/wiki/Gold', buy: 'https://www.gold.org/', icon: 'https://cryptologos.cc/logos/pax-gold-paxg-logo.png' },
    { id: 'stellar', name: 'Stellar (XLM)', priceId: 'xlm-price', changeId: 'xlm-change', wiki: 'https://en.wikipedia.org/wiki/Stellar_(payment_network)', buy: 'https://stellar.org/', icon: 'https://cryptologos.cc/logos/stellar-xlm-logo.png' },   
    { id: 'uniswap', name: 'Uniswap (UNI)', priceId: 'uni-price', changeId: 'uni-change', wiki: 'https://en.wikipedia.org/wiki/Uniswap', buy: 'https://uniswap.org/', icon: 'https://cryptologos.cc/logos/uniswap-uni-logo.png' },
];

const container = document.getElementById('market-grid');

assets.forEach(a => {
    const card = document.createElement('div');
    card.className = 'asset-card';
    card.dataset.assetId = a.id;
    
    card.innerHTML = `
        <div class="asset-header">
            <img src="${a.icon}" alt="${a.name}" class="coin-icon">
            <div class="asset-name">${a.name}</div>
        </div>
        <div class="asset-price" id="${a.priceId}">Loading...</div>
        <div class="asset-change" id="${a.changeId}">--</div>
    `;
    
    card.addEventListener('click', () => openAssetModal(a));
    container.appendChild(card);
});

    let priceChart;

    const openAssetModal = (asset) => {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal-box">
                <h3>${asset.name}</h3>
                <div class="modal-btns">
                    <button class="modal-info">Information</button>
                    <button class="modal-buy">Buy</button>
                </div>
                <button class="modal-close">Cancel</button>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('.modal-info').addEventListener('click', () => {
            window.open(asset.wiki, '_blank');
        });
        overlay.querySelector('.modal-buy').addEventListener('click', () => {
            window.open(asset.buy, '_blank');
        });
        overlay.querySelector('.modal-close').addEventListener('click', () => overlay.remove());
        overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    };

    const updateCard = (priceEl, changeEl, data) => {
        if (!data || data.usd === undefined || data.usd === null) {
            priceEl.textContent = 'N/A';
            changeEl.innerText = '--';
            return;
        }
        priceEl.textContent = '$' + data.usd.toLocaleString();
        let ch = data.usd_24h_change;
        if (ch === undefined || ch === null) {
            ch = 0; 
        }
        if (ch >= 0) {
            changeEl.innerText = '+' + ch.toFixed(2) + '%';
            changeEl.classList.add('up');
            changeEl.classList.remove('down');
        } else {
            changeEl.innerText = ch.toFixed(2) + '%';
            changeEl.classList.add('down');
            changeEl.classList.remove('up');
        }
    };

    const fetchMarketData = async () => {
        const ids = assets.map(a => a.id).join(',');
        const url = 'https://api.coingecko.com/api/v3/simple/price?ids=' + ids + '&vs_currencies=usd&include_24hr_change=true';
        try {
            const res = await fetch(url);
            const data = await res.json();

            localStorage.setItem('latestMarketPrices', JSON.stringify(data));

            assets.forEach(a => {
                const priceEl = document.getElementById(a.priceId);
                const changeEl = document.getElementById(a.changeId);
                if (priceEl) updateCard(priceEl, changeEl, data[a.id]);
            });
            updateTopChart(data);
        } catch (e) {
            console.error(e);
        }
    };

    const updateTopChart = (data) => {
        const topIds = ['bitcoin', 'ethereum', 'pax-gold', 'solana', 'binancecoin'];
        const labels = [];
        const values = [];
        topIds.forEach(id => {
            if (data[id]) {
                const a = assets.find(x => x.id === id);
                labels.push(a ? a.name.split(' ')[0] : id);
                values.push(data[id].usd_24h_change || 0);
            }
        });
        const ctx = document.getElementById('marketChart');
        if (!ctx) return;
        if (priceChart) priceChart.destroy();
        priceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: '24h Change %',
                    data: values,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59,130,246,0.2)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { labels: { color: '#9ca3c7' } } },
                scales: { x: { ticks: { color: '#9ca3c7' } }, y: { ticks: { color: '#9ca3c7' } } }
            }
        });
    };

    fetchMarketData();
    setInterval(fetchMarketData, 120000);
});

