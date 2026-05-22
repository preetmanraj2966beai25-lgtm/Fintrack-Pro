const botWindow = document.getElementById('ai-bot-window');
const toggleBtn = document.getElementById('ai-toggle-button');
const closeBtn = document.getElementById('close-bot-button');
const chatHistory = document.getElementById('history');
const chatInput = document.getElementById('chat-input-field');
const sendBtn = document.getElementById('send-chat');

// open and close the bot window
if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
        botWindow.classList.remove('hidden');
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', function () {
        botWindow.classList.add('hidden');
    });
}

// add a message bubble to the chat area
function addMessageToUI(messageText, sender) {
    let msgDiv = document.createElement('div');
    msgDiv.classList.add('message');

    if (sender === 'user') {
        msgDiv.classList.add('user-msg');
    } else {
        msgDiv.classList.add('bot-msg');
    }

    msgDiv.innerText = messageText;
    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function removeLastBotMessage() {
    if (chatHistory.lastChild) {
        chatHistory.lastChild.remove();
    }
}

function getBalanceReply() {
    let txs = JSON.parse(localStorage.getItem('financeTransactions')) || [];
    let income = 0;
    let expense = 0;
    let i = 0;

    for (i = 0; i < txs.length; i++) {
        if (txs[i].type === 'income') {
            income = income + txs[i].amount;
        } else if (txs[i].type === 'expense') {
            expense = expense + txs[i].amount;
        }
    }

    let balance = income - expense;
    return 'Your current balance is ₹' + balance.toFixed(2) + ' (Income: ₹' + income.toFixed(2) + ', Expense: ₹' + expense.toFixed(2) + ').';
}

function tryLocalCommand(userText) {
    let words = userText.split(' ');
    let command = words[0];
    let handled = true;
    let reply = '';

    if (command === 'add' && words[1] === 'expense') {
        let amount = parseFloat(words[2]);
        let desc = words.slice(3).join(' ');

        if (!amount || desc === '') {
            reply = 'Error. Format: add expense [number] [item]';
        } else {
            let txs = JSON.parse(localStorage.getItem('financeTransactions')) || [];
            txs.push({
                id: Date.now(),
                desc: desc,
                amount: amount,
                type: 'expense',
                category: 'Other',
                date: new Date().toISOString().split('T')[0]
            });
            localStorage.setItem('financeTransactions', JSON.stringify(txs));
            reply = 'Success! Added expense: ₹' + amount + ' for ' + desc + '. Refresh page to see charts.';
        }
    }
    else if (command === 'remove' && words[1] === 'expense') {
        let desc = words.slice(2).join(' ');

        if (desc === '') {
            reply = 'Error. Format: remove expense [item]';
        } else {
            let txs = JSON.parse(localStorage.getItem('financeTransactions')) || [];
            let originalLength = txs.length;
            let newTxs = [];

            for (let j = 0; j < txs.length; j++) {
                let keep = true;
                if (txs[j].type === 'expense' && txs[j].desc.toLowerCase().indexOf(desc) !== -1) {
                    keep = false;
                }
                if (keep) {
                    newTxs.push(txs[j]);
                }
            }

            localStorage.setItem('financeTransactions', JSON.stringify(newTxs));

            if (newTxs.length < originalLength) {
                reply = 'Removed expenses matching: ' + desc + '. Refresh page to update.';
            } else {
                reply = 'Could not find an expense matching: ' + desc;
            }
        }
    }
    else if (command === 'price') {
        let coin = words[1];
        let savedPrices = JSON.parse(localStorage.getItem('latestMarketPrices'));

        if (!savedPrices) {
            reply = 'Visit the Market page first so I can load live prices.';
        } else if (savedPrices[coin]) {
            reply = 'Live price of ' + coin + ' is $' + savedPrices[coin].usd;
        } else {
            reply = 'Asset not found. Try bitcoin, ethereum, solana, etc.';
        }
    }
    // help command
    else if (userText === 'help') {
        reply = 'Commands:\n1. add expense 500 food\n2. remove expense food\n3. price bitcoin\n4. balance\n\nOr ask me anything about stocks, news, or budgeting!';
    }
    // balance command
    else if (userText === 'balance') {
        reply = getBalanceReply();
    }
    else {
        handled = false;
    }

    if (handled) {
        addMessageToUI(reply, 'bot');
    }

    return handled;
}

// ask Puter AI for stock, news, and general finance help
function askPuterAI(userQuestion) {
    if (typeof puter === 'undefined' || !puter.ai) {
        addMessageToUI('AI is loading. Please refresh and try again.', 'bot');
        return;
    }

    let promptText = 'You are a helpful finance assistant for a student app called FinTrack Pro. ';
    promptText = promptText + 'Answer in plain simple English. Keep answers short (under 120 words). ';
    promptText = promptText + 'User question: ' + userQuestion;

    puter.ai.chat(promptText).then(function (answer) {
        removeLastBotMessage();

        let replyText = 'I got a reply but could not read it. Try again.';

        if (typeof answer === 'string') {
            replyText = answer;
        } else if (answer && answer.message && answer.message.content) {
            replyText = answer.message.content;
        } else if (answer && answer.text) {
            replyText = answer.text;
        }

        addMessageToUI(replyText, 'bot');
    }).catch(function () {
        removeLastBotMessage();
        addMessageToUI('Sorry, AI is busy right now. Try a local command like: help', 'bot');
    });
}

// main send handler
function handleSend() {
    let userText = chatInput.value.toLowerCase().trim();

    if (userText === '') {
        return;
    }

    let originalText = chatInput.value;
    addMessageToUI(originalText, 'user');
    chatInput.value = '';
    addMessageToUI('Thinking...', 'bot');

    // small delay so the UI feels responsive
    setTimeout(function () {
        removeLastBotMessage();

        let wasLocal = tryLocalCommand(userText);

        if (!wasLocal) {
            addMessageToUI('Thinking...', 'bot');
            askPuterAI(originalText);
        }
    }, 400);
}

if (sendBtn) {
    sendBtn.addEventListener('click', handleSend);
}

if (chatInput) {
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleSend();
        }
    });
}

// shortcut buttons fill the input
let shortcutBtns = document.querySelectorAll('.shortcut-btn');

for (let i = 0; i < shortcutBtns.length; i++) {
    shortcutBtns[i].addEventListener('click', function () {
        let commandText = this.getAttribute('data-cmd');
        chatInput.value = commandText;
        chatInput.focus();

        if (commandText === 'balance') {
            handleSend();
        }
    });
}
