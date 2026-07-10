/* ==========================================
        ACCEPT GIFT JAVASCRIPT
========================================== */

// ==========================================
// GET BUTTONS
// ==========================================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// ==========================================
// YES BUTTON
// ==========================================

yesBtn.addEventListener("click", function () {

    // Small click animation
    yesBtn.style.transform = "scale(0.95)";

    setTimeout(function () {

        window.location.href = "gifts.html";

    }, 300);

});

// ==========================================
// NO BUTTON ESCAPE
// ==========================================

noBtn.addEventListener("mouseenter", moveButton);

function moveButton() {

    // Make button movable
    noBtn.style.position = "absolute";

    // Safe area inside browser
    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    // Random Position
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

}

// ==========================================
// MOBILE SUPPORT
// ==========================================

noBtn.addEventListener("touchstart", function(e){

    e.preventDefault();

    moveButton();

});

// ==========================================
// PAGE LOAD EFFECT
// ==========================================

window.onload = function(){

    document.body.style.opacity = "1";

};

// ==========================================
// KEYBOARD SHORTCUT (Y)
// ==========================================

document.addEventListener("keydown",function(event){

    if(event.key==="y" || event.key==="Y"){

        window.location.href="gifts.html";

    }

});