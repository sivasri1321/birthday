/*==================================================
            GIFT 3 JAVASCRIPT
==================================================*/

const startFilm = document.getElementById("startFilm");
const filmContainer = document.getElementById("filmContainer");
const projectorLight = document.getElementById("light");
const endMessage = document.getElementById("endMessage");
const nextGift = document.getElementById("nextGift");
const filmMusic = document.getElementById("filmMusic");
const projector = document.querySelector(".projector");

/*==================================================
            START FILM
==================================================*/

startFilm.addEventListener("click", () => {

    // Hide Button
    startFilm.style.display = "none";

    // Projector Light ON
    projectorLight.classList.add("active");

    // Show Film Strip
    filmContainer.style.display = "block";

    // Play Music
    filmMusic.volume = 0.4;

    filmMusic.play().catch(() => {});

    // Sparkles
    createSparkles();

    // Show End Message after 35 sec

    setTimeout(() => {

        filmContainer.style.display = "none";

        projectorLight.classList.remove("active");

        endMessage.style.display = "block";

    },35000);

});

/*==================================================
            NEXT GIFT
==================================================*/

nextGift.addEventListener("click", () => {

    nextGift.innerHTML = "Loading...";

    setTimeout(() => {

        window.location.href = "gift4.html";

    },1000);

});

/*==================================================
            PROJECTOR SPARKLES
==================================================*/

function createSparkles(){

    let interval = setInterval(() => {

        const sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        document.body.appendChild(sparkle);

        const rect = projector.getBoundingClientRect();

        sparkle.style.left =
        (rect.left + rect.width/2) + "px";

        sparkle.style.top =
        (rect.top + 70) + "px";

        sparkle.style.setProperty(
        "--x",
        (Math.random()*300+200)+"px");

        sparkle.style.setProperty(
        "--y",
        (Math.random()*200-100)+"px");

        setTimeout(() => {

            sparkle.remove();

        },1200);

    },180);

    setTimeout(() => {

        clearInterval(interval);

    },35000);

}

/*==================================================
            PAGE FADE
==================================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition="opacity 1s";

    setTimeout(()=>{

        document.body.style.opacity="1";

    },100);

});