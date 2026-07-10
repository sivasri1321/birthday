/* ==========================================
   BIRTHDAY WEBSITE
   INDEX PAGE JAVASCRIPT
========================================== */

// Correct Passcode
const correctPasscode = "2121";

// HTML Elements
const passcodeInput = document.getElementById("passcode");
const error = document.getElementById("error");

// ==============================
// CHECK PASSCODE
// ==============================

function checkPasscode() {

    const enteredPasscode = passcodeInput.value.trim();

    if (enteredPasscode === correctPasscode) {

        error.style.color = "#28a745";
        error.innerHTML = "✔ Passcode Correct";

        // Disable input & button
        passcodeInput.disabled = true;
        document.querySelector(".glass-card button").disabled = true;

        // Go to Birthday Page
        setTimeout(function () {

            window.location.href = "birthday.html";

        }, 1000);

    }

    else {

        error.style.color = "#e53935";
        error.innerHTML = "❌ Incorrect Passcode";

        passcodeInput.value = "";
        passcodeInput.focus();

    }

}

// ==============================
// ENTER KEY SUPPORT
// ==============================

passcodeInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        checkPasscode();

    }

});

// ==============================
// AUTO FOCUS
// ==============================

window.onload = function () {

    passcodeInput.focus();

};