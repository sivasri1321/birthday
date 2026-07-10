/*==================================================
                GIFT 2 JAVASCRIPT
==================================================*/

const stars = document.querySelectorAll(".star");
const popup = document.getElementById("popup");
const secretText = document.getElementById("secretText");
const closeBtn = document.getElementById("closeBtn");
const nextGift = document.getElementById("nextGift");
const bgMusic = document.getElementById("bgMusic");

let openedStars = 0;

/*==================================================
                PLAY MUSIC
==================================================*/

window.addEventListener("load", () => {

    bgMusic.volume = 0.4;

    bgMusic.play().catch(() => {});

});

/*==================================================
            STAR CLICK EVENT
==================================================*/

stars.forEach((star)=>{

    star.addEventListener("click",()=>{

        // Secret Message
        secretText.innerHTML = star.dataset.msg;

        popup.style.display="flex";

        // Disable reopening same star

        if(!star.classList.contains("opened")){

            star.classList.add("opened");

            openedStars++;

            star.style.color="#7EC8FF";

            star.style.transform="scale(1.6)";

            createSparkles(star);

        }

        // All stars completed

        if(openedStars===stars.length){

            nextGift.style.display="inline-block";

            nextGift.style.animation="buttonPop .6s ease";

        }

    });

});

/*==================================================
            CLOSE POPUP
==================================================*/

closeBtn.addEventListener("click",()=>{

    popup.style.display="none";

});

/*==================================================
        CLOSE POPUP OUTSIDE CLICK
==================================================*/

popup.addEventListener("click",(e)=>{

    if(e.target===popup){

        popup.style.display="none";

    }

});

/*==================================================
            NEXT GIFT
==================================================*/

nextGift.addEventListener("click",()=>{

    nextGift.innerHTML="Loading...";

    setTimeout(()=>{

        window.location.href="gift3.html";

    },1000);

});

/*==================================================
            SPARKLES
==================================================*/

function createSparkles(star){

    for(let i=0;i<20;i++){

        const sparkle=document.createElement("div");

        sparkle.className="sparkle";

        document.body.appendChild(sparkle);

        const rect=star.getBoundingClientRect();

        sparkle.style.left=(rect.left+15)+"px";
        sparkle.style.top=(rect.top+15)+"px";

        sparkle.style.setProperty("--x",(Math.random()*180-90)+"px");
        sparkle.style.setProperty("--y",(Math.random()*180-90)+"px");

        setTimeout(()=>{

            sparkle.remove();

        },1200);

    }

}