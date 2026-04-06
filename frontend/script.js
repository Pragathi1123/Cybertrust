// 🌍 GET LANGUAGE
function getLang(){
    return localStorage.getItem("lang") || "en";
}

// 💰 INITIAL BALANCE
let balance = localStorage.getItem("balance") || 100000;
let currentAmount, currentType;

function goSignup(){
    window.location.href = "signup.html";
}

// 🌍 VOICE TEXT (MULTI LANGUAGE)
const voiceText = {
    en:{
        debit:"Amount debited ",
        credit:"Amount credited ",
        auto:"AutoPay will deduct money automatically ",
        enter:"You entered amount ",
        success:"Transaction successful"
    },
    kn:{
        debit:"ಮೊತ್ತ ಕಡಿತಗೊಂಡಿದೆ ",
        credit:"ಮೊತ್ತ ಸೇರಿಸಲಾಗಿದೆ ",
        auto:"ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ಹಣವನ್ನು ಕಡಿತಗೊಳಿಸುತ್ತದೆ ",
        enter:"ನೀವು ನಮೂದಿಸಿದ ಮೊತ್ತ ",
        success:"ವಹಿವಾಟು ಯಶಸ್ವಿಯಾಗಿದೆ"
    },
    hi:{
        debit:"राशि डेबिट हुई ",
        credit:"राशि क्रेडिट हुई ",
        auto:"ऑटो पे चालू है",
        enter:"आपने दर्ज किया ",
        success:"लेनदेन सफल"
    },
    te:{
        debit:"మొత్తం డెబిట్ అయింది ",
        credit:"మొత్తం క్రెడిట్ అయింది ",
        auto:"ఆటోపే ఆన్ ఉంది",
        enter:"మీరు నమోదు చేసిన మొత్తం ",
        success:"లావాదేవీ విజయవంతం"
    }
};

// 🔊 SPEAK FUNCTION
function speak(text){
    let utter = new SpeechSynthesisUtterance(text);

    let lang = getLang();

    if(lang === "kn") utter.lang = "kn-IN";
    else if(lang === "hi") utter.lang = "hi-IN";
    else if(lang === "te") utter.lang = "te-IN";
    else utter.lang = "en-IN";

    speechSynthesis.speak(utter);
}

// 🚀 PAGE LOAD
window.onload = function(){
    applyLang();
    loadNotifications();
};

// 🌍 UI LANGUAGE TEXT
const langText={
    en:{dash:"Dashboard",btn:"Proceed",auto:"AutoPay",acc:"Account Details",noti:"Notifications"},
    kn:{dash:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",btn:"ಮುಂದುವರಿಸಿ",auto:"ಆಟೋಪೇ",acc:"ಖಾತೆ ವಿವರಗಳು",noti:"ಸೂಚನೆಗಳು"},
    hi:{dash:"डैशबोर्ड",btn:"आगे बढ़ें",auto:"ऑटो पे",acc:"खाता विवरण",noti:"सूचनाएं"},
    te:{dash:"డాష్‌బోర్డ్",btn:"కొనసాగించు",auto:"ఆటోపే",acc:"ఖాతా వివరాలు",noti:"నోటిఫికేషన్స్"}
};

// 🌍 APPLY LANGUAGE
function applyLang(){
    let l = getLang();

    document.getElementById("dash").innerText = langText[l].dash;
    document.getElementById("btn").innerText = langText[l].btn;
    document.getElementById("autoBtn").innerText = langText[l].auto;
    document.getElementById("accBtn").innerText = langText[l].acc;
    document.getElementById("noti").innerText = langText[l].noti;
}

// 💰 PROCESS TRANSACTION
function process(){
    let amount = parseInt(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let l = getLang();

    if(!amount){
        alert("Enter amount");
        return;
    }

    currentAmount = amount;
    currentType = type;

    // 🔊 VOICE BEFORE TRANSACTION
    speak(voiceText[l].enter + amount);

    // 🔐 RISK CHECK
    if(amount > 15000){
        document.getElementById("patternBox").style.display = "block";
    } else {
        confirmTxn();
    }
}

// 🔐 PATTERN VERIFY
function verifyPattern(){
    if(document.getElementById("pattern").value === "123"){
        confirmTxn();
    } else {
        alert("Wrong Pattern");
    }
}

// ✅ CONFIRM TRANSACTION WITH DATE & TIME
function confirmTxn(){

    let history = JSON.parse(localStorage.getItem("history")) || [];
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    let l = getLang();

    // 🕒 GET DATE & TIME
    let now = new Date();
    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let record = "";

    if(currentType === "debit"){

        if(currentAmount > balance){
            alert("Insufficient Balance");
            return;
        }

        balance -= currentAmount;

        alert("₹" + currentAmount + " Debited");
        speak(voiceText[l].debit + currentAmount);

        record = "💸 Debited ₹" + currentAmount + " | " + date + " | " + time;

    } else {

        balance += currentAmount;

        alert("₹" + currentAmount + " Credited");
        speak(voiceText[l].credit + currentAmount);

        record = "💰 Credited ₹" + currentAmount + " | " + date + " | " + time;
    }
    
    // SAVE DATA
    history.push(record);
    notes.push(record);

    // BALANCE UPDATE
    notes.push("🏦 Balance ₹" + balance + " | " + date + " | " + time);

    localStorage.setItem("balance", balance);
    localStorage.setItem("history", JSON.stringify(history));
    localStorage.setItem("notes", JSON.stringify(notes));

    // 🔔 REFRESH NOTIFICATIONS
    loadNotifications();

    // 🔊 SUCCESS VOICE
    speak(voiceText[l].success);

    document.getElementById("status").innerText = "Success";
}

// 🔔 LOAD NOTIFICATIONS
function loadNotifications(){
    let box = document.getElementById("notifications");

    if(!box) return;

    box.innerHTML = "";

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.slice().reverse().forEach(n=>{
        let p = document.createElement("p");
        p.innerText = n;
        box.appendChild(p);
    });
}

// 🔘 AUTOPAY TOGGLE
// Show/hide autopay section
function toggleAuto() {
    const autoSection = document.getElementById("autoSection");
    autoSection.style.display = autoSection.style.display === "none" ? "block" : "none";
}

// Explain autopay to the user
function explainAuto() {
    alert(
        "Autopay means payments for selected apps will be automatically deducted whenever required.\n\n" +
        "You must confirm to enable it for each app."
    );
}

// Save selected autopay apps
function saveAuto() {
    const apps = document.querySelectorAll(".app");
    let enabledApps = [];
    apps.forEach(app => {
        if (app.checked) enabledApps.push(app.value);
    });

    const autoWarn = document.getElementById("autoWarn");
    if (enabledApps.length > 0) {
        autoWarn.style.color = "green";
        autoWarn.innerText = `✅ AutoPay enabled for: ${enabledApps.join(", ")}`;
    } else {
        autoWarn.style.color = "red";
        autoWarn.innerText = "❌ No apps selected for AutoPay.";
    }
}

// Trigger autopay notifications when user processes a payment
function triggerAutoPay(type, amount) {
    const apps = document.querySelectorAll(".app");
    const notifications = document.getElementById("notifications");

    apps.forEach(app => {
        if (app.checked) {
            const confirmPay = confirm(
                `You are about to AutoPay ₹${amount} for ${app.value}.\n` +
                `Do you want to proceed?`
            );

            const noti = document.createElement("p");
            if (confirmPay) {
                noti.style.color = "green";
                noti.innerText = `✅ AutoPay ₹${amount} for ${app.value} processed.`;
            } else {
                noti.style.color = "red";
                noti.innerText = `❌ AutoPay for ${app.value} canceled.`;
            }

            notifications.prepend(noti); // newest on top
        }
    });
}


// 💾 SAVE AUTOPAY
function saveAuto(){

    let apps = document.querySelectorAll(".app:checked");
    let arr = [];

    apps.forEach(a => arr.push(a.value));

    localStorage.setItem("autopayApps", JSON.stringify(arr));

    let l = getLang();

    alert("AutoPay Enabled: " + arr.join(", "));
    speak(voiceText[l].auto);

    // SAVE AS NOTIFICATION
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push("⚠️ AutoPay: " + arr.join(", "));
    localStorage.setItem("notes", JSON.stringify(notes));

    loadNotifications();
}

// 🔊 AUTOPAY INFO
function explainAuto(){
    let l = getLang();
    speak(voiceText[l].auto);
}