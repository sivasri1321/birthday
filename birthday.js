/* ==========================================
        BIRTHDAY PAGE JAVASCRIPT
========================================== */

// ==========================================
// GET ELEMENTS
// ==========================================

const blowBtn = document.getElementById("blowBtn");
const surpriseBtn = document.getElementById("surpriseBtn");

const flame = document.getElementById("flame");
const smoke = document.getElementById("smoke");

// ==========================================
// BLOW CANDLE
// ==========================================

blowBtn.addEventListener("click", function () {

    // Hide Flame

    flame.style.transition = "0.8s";
    flame.style.opacity = "0";

    // Smoke Animation

    smoke.style.opacity = "1";
    smoke.style.animation = "smokeUp 2s forwards";

    // Change Button

    blowBtn.innerHTML = "✨ Wish Made";
    blowBtn.disabled = true;

    // Enable Surprise Button

    setTimeout(function () {

        surpriseBtn.disabled = false;
        surpriseBtn.classList.add("active");

    }, 1500);

});

// ==========================================
// OPEN SURPRISE
// ==========================================

surpriseBtn.addEventListener("click", function () {

    window.location.href = "accept-gift.html";

});