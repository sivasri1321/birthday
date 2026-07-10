/*==================================================
                GIFT 4 JAVASCRIPT
==================================================*/

const cards = document.querySelectorAll(".flip-card");
const nextBtn = document.getElementById("next");

let openedCard = null;

/*==================================================
            FLIP CARD
==================================================*/

cards.forEach(card => {

    card.addEventListener("click", () => {

        // Close previously opened card
        if (openedCard && openedCard !== card) {
            openedCard.classList.remove("flipped");
        }

        // Toggle current card
        card.classList.toggle("flipped");

        // Save current opened card
        if (card.classList.contains("flipped")) {
            openedCard = card;
        } else {
            openedCard = null;
        }

    });

});

/*==================================================
        NEXT SURPRISE BUTTON
==================================================*/

nextBtn.addEventListener("click", () => {

    nextBtn.innerHTML = "Loading... 💙";

    setTimeout(() => {

        window.location.href = "gift5.html";

    }, 1000);

});

/*==================================================
        PAGE FADE-IN
==================================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1s";

    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);

});

/*==================================================
        OPTIONAL CARD SOUND
==================================================*/

// Uncomment if you have a flip sound.
//
// const flipSound = new Audio("music/flip.mp3");
//
// cards.forEach(card=>{
//
//     card.addEventListener("click",()=>{
//
//         flipSound.currentTime = 0;
//         flipSound.play();
//
//     });
//
// });