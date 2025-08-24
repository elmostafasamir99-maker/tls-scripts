// ==UserScript==
// @name         TLS Notifier - Germany Cairo New Cairo
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Check TLS Germany (Cairo New Cairo) for available appointments
// @author       You
// @match        https://visas-de.tlscontact.com/*
// @grant        GM_notification
// @grant        GM_setValue
// @grant        GM_getValue
// ==/UserScript==

(function() {
    'use strict';

    const CHECK_INTERVAL = 180000; // كل 3 دقائق (بالمللي ثانية)
    const TARGET_CENTER = "Cairo New Cairo"; // المركز المطلوب
    const lastCheckKey = "lastCheck";

    function checkAppointments() {
        let content = document.body.innerText || "";
        if (content.includes(TARGET_CENTER)) {
            console.log("✅ Appointment slot detected for: " + TARGET_CENTER);
            GM_notification({
                title: "TLS Appointment",
                text: "موعد متاح في " + TARGET_CENTER,
                timeout: 0,
                onclick: function() {
                    window.focus();
                }
            });
            // يصدر صوت
            let audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
            audio.play();
        } else {
            console.log("❌ No appointment yet for " + TARGET_CENTER);
        }
        GM_setValue(lastCheckKey, new Date().toISOString());
    }

    // تحديث وقت آخر فحص أسفل الصفحة
    function showLastCheck() {
        let div = document.getElementById("tls-last-check");
        if (!div) {
            div = document.createElement("div");
            div.id = "tls-last-check";
            div.style.position = "fixed";
            div.style.bottom = "10px";
            div.style.right = "10px";
            div.style.padding = "6px 12px";
            div.style.background = "rgba(0,0,0,0.6)";
            div.style.color = "#fff";
            div.style.borderRadius = "8px";
            div.style.fontSize = "13px";
            document.body.appendChild(div);
        }
        let last = GM_getValue(lastCheckKey, null);
        if (last) {
            let minutes = Math.floor((Date.now() - new Date(last)) / 60000);
            div.textContent = "Last update: " + minutes + " min ago";
        } else {
            div.textContent = "Last update: never";
        }
    }

    setInterval(checkAppointments, CHECK_INTERVAL);
    setInterval(showLastCheck, 60000); // يحدث كل دقيقة
    checkAppointments();
    showLastCheck();
})();
