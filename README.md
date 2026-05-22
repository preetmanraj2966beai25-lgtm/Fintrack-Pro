# FinTrack Pro 

Hi! This is my semester project. It's a personal finance web app that helps track your money and also shows live crypto prices. 

I built this mainly to practice vanilla JavaScript, manipulating the DOM, and working with live APIs.

## Features I Added
* **Tracking Money:** You can add your income and expenses and see your total balance update automatically.
* **Cool Charts:** I used Chart.js to make pie charts and bar graphs so you can actually see where the money is going.
* **Live Crypto Market:** It fetches live prices of Bitcoin, Ethereum, and other coins using the CoinGecko API.
* **AI Bot:** There is a small chat window powered by Puter.js that can answer basic finance questions or add transactions using commands.

## Technologies Used
* HTML5 & CSS3 (I also added a dark/light mode toggle!)
* Vanilla JavaScript
* Chart.js
* CoinGecko API
* Puter.js for the AI assistant

## Note for Evaluation / Security 
Since this is a frontend-focused college project, there is no backend server or database connected. 
* Everything like the registered username, password, and the transaction data is just saved in the browser's `localStorage`. 
* I know that saving passwords in plain text in local storage is not secure for a real-world app, but I set it up this way just to show that the login UI, validation, and dashboard logic work properly for the assignment!

## How to Run It
You don't need to install anything or spin up a local server.
1. Download or clone the project folder.
2. Just double-click the `index.html` file to open it in Chrome or any browser.
3. Make a quick test account on the register page to log in and try out the dashboard.

---
**Created by** Preetmanraj Jawanda
