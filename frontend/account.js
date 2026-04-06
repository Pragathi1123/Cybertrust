let balance = localStorage.getItem("balance") || 100000;

const text={
en:{title:"Account",acc:"Account No",bal:"Balance",trans:"Transactions"},
kn:{title:"ಖಾತೆ",acc:"ಖಾತೆ ಸಂಖ್ಯೆ",bal:"ಬ್ಯಾಲೆನ್ಸ್",trans:"ವಹಿವಾಟುಗಳು"},
hi:{title:"खाता",acc:"खाता नंबर",bal:"बैलेंस",trans:"लेनदेन"},
te:{title:"ఖాతా",acc:"ఖాతా సంఖ్య",bal:"బ్యాలెన్స్",trans:"లావాదేవీలు"}
};

let l = localStorage.getItem("lang") || "en";

// HEADINGS
document.getElementById("title").innerText = text[l].title;
document.getElementById("acc").innerText = text[l].acc + ": 1234XXXX5678";
document.getElementById("bal").innerText = text[l].bal + ": ₹" + balance;
document.getElementById("trans").innerText = text[l].trans;

// HISTORY
let history = JSON.parse(localStorage.getItem("history")) || [];

history.slice().reverse().forEach(item => {

    let parts = item.split("|");

    let type = parts[0];
    let date = parts[1];
    let time = parts[2];

    let div = document.createElement("div");

    div.style.background = "rgba(255,255,255,0.1)";
    div.style.padding = "10px";
    div.style.margin = "10px";
    div.style.borderRadius = "10px";

    div.innerHTML = `
        <p>${type}</p>
        <p>📅 ${date}</p>
        <p>⏰ ${time}</p>
    `;

    document.getElementById("history").appendChild(div);
});

function back(){
window.location.href="dashboard.html";
}

// Current balance
let currentBalance = 5000; // can be dynamically updated

// Function to update balance dynamically
function updateBalance(amount, type) {
    if (type === "debit") {
        currentBalance -= amount;
    } else if (type === "credit") {
        currentBalance += amount;
    }
    document.getElementById("balance").innerText = currentBalance;
}

// Voice assistant: speak balance in selected language
function speakBalance() {
    const lang = document.getElementById("voiceLang").value;
    const balanceText = `Your current account balance is ${currentBalance} rupees.`;

    if ('speechSynthesis' in window) {
        const msg = new SpeechSynthesisUtterance();
        msg.text = balanceText;
        msg.lang = lang;
        msg.pitch = 1;
        msg.rate = 1;
        window.speechSynthesis.speak(msg);
    } else {
        alert("Sorry, your browser does not support voice assistant.");
    }
}

// Simulated OTP (for demo)
const correctOTP = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

console.log("Bank OTP for testing:", correctOTP); // for dev only

function verifyBankOTP() {
    const inputOTP = document.getElementById("otpInput").value.trim();
    const status = document.getElementById("otpStatus");

    if (!inputOTP || inputOTP.length !== 6 || isNaN(inputOTP)) {
        status.style.color = "red";
        status.innerText = "❌ Invalid OTP format!";
        return;
    }

    if (parseInt(inputOTP) === correctOTP) {
        status.style.color = "green";
        status.innerText = "✅ OTP verified. OTP not changed.";
    } else {
        status.style.color = "red";
        status.innerText = "❌ OTP may be from another source. Do not proceed!";
    }
}