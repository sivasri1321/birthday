/*==================================================
            GIFT 1 JAVASCRIPT
==================================================*/

const envelope = document.getElementById("envelope");
const seal = document.getElementById("seal");
const topFlap = document.getElementById("topFlap");
const typing = document.getElementById("typing");
const nextBtn = document.getElementById("nextBtn");

const bgMusic = document.getElementById("bgMusic");
const sealSound = document.getElementById("sealSound");

/*==================================================
            LETTER MESSAGE
==================================================*/

const message = `My Dearest,

Happy Birthday to the most beautiful soul. 💙

I don't know how to express everything through words...

But today I just want you to smile,
forget every worry,
and enjoy every little moment.

You deserve happiness,
peace,
love,
and every beautiful thing this world can offer.

May this year bring endless memories,
new beginnings,
and countless reasons to smile.

Always remember...

You are special.
You are loved.
You are appreciated.

Happy Birthday once again...

With all my heart,

❤`;

let index = 0;

/*==================================================
            OPEN ENVELOPE
==================================================*/

seal.addEventListener("click", () => {

    seal.style.pointerEvents = "none";

    // Wax crack sound
    sealSound.currentTime = 0;
    sealSound.play().catch(()=>{});

    // Start background music
    setTimeout(() => {

        bgMusic.volume = 0.4;
        bgMusic.play().catch(()=>{});

    },600);

    // Crack animation
    seal.style.transform = "translateX(-50%) scale(0)";
    seal.style.opacity = "0";

    // Open envelope
    setTimeout(()=>{

        envelope.classList.add("open");

        createSparkles();

    },500)
    // Start typing
    setTimeout(()=>{

        typeLetter();

    },1700);

});

/*==================================================
            AUTO TYPING
==================================================*/

function typeLetter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        typing.scrollTop = typing.scrollHeight;

        index++;

        setTimeout(typeLetter,35);

    }

    else{

        nextBtn.style.display = "inline-block";

        nextBtn.style.opacity = "0";

        setTimeout(()=>{

            nextBtn.style.transition=".8s";
            nextBtn.style.opacity="1";

        },100);

    }

}

/*==================================================
            NEXT BUTTON
==================================================*/

nextBtn.addEventListener("click",()=>{

    nextBtn.innerHTML="Loading Next Surprise...";

    setTimeout(()=>{

        window.location.href="gift2.html";

    },1000);

});

/*==================================================
            SPARKLES
==================================================*/

function createSparkles(){

    for(let i=0;i<40;i++){

        const sparkle=document.createElement("div");

        sparkle.className="sparkle";

        sparkle.style.left=(window.innerWidth/2+(Math.random()*240-120))+"px";

        sparkle.style.top=(window.innerHeight/2+(Math.random()*180-90))+"px";

        sparkle.style.animationDuration=(1+Math.random())+"s";

        document.body.appendChild(sparkle);

        setTimeout(()=>{

            sparkle.remove();

        },1800);

    }

}

/*==================================================
            PAGE LOAD
==================================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition="opacity 1s";

    setTimeout(()=>{

        document.body.style.opacity="1";

    },100);

});