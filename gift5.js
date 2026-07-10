/*==================================================
            GIFT 5 JAVASCRIPT
==================================================*/

const typing = document.getElementById("typing");
const replay = document.getElementById("replay");
const music = document.getElementById("music");

/*==================================================
                LETTER
==================================================*/

const letter = `Happy Birthday! 🎂💙

From the very beginning, every moment with you has been special.

Your smile brightens every day, your kindness inspires everyone around you, and your happiness means more than words can express.

May this birthday bring you endless joy, beautiful memories, good health, and all the success you dream of.

Thank you for being such an amazing person.

Keep smiling...
Keep shining...
Keep being yourself...

Happy Birthday once again!

With lots of love,
💙 SRI ❤️`;

/*==================================================
            TYPING EFFECT
==================================================*/

let index = 0;

function typeLetter(){

    if(index < letter.length){

        typing.innerHTML += letter.charAt(index);

        index++;

        setTimeout(typeLetter,40);

    }

}

window.onload = ()=>{

    music.volume = 0.4;

    music.play().catch(()=>{});

    typeLetter();

};

/*==================================================
            REPLAY
==================================================*/

replay.addEventListener("click",()=>{

    replay.innerHTML="Loading... 💙";

    setTimeout(()=>{

        window.location.href="index.html";

    },1000);

});

/*==================================================
            SIMPLE FIREWORKS
==================================================*/

const fireworks=document.getElementById("fireworks");

setInterval(()=>{

    const spark=document.createElement("div");

    spark.style.position="absolute";

    spark.style.left=Math.random()*100+"%";

    spark.style.top=Math.random()*60+"%";

    spark.style.width="15px";

    spark.style.height="15px";

    spark.style.borderRadius="50%";

    spark.style.background=`hsl(${Math.random()*360},100%,70%)`;

    spark.style.boxShadow="0 0 25px white";

    spark.style.animation="explode 1s ease forwards";

    fireworks.appendChild(spark);

    setTimeout(()=>{

        spark.remove();

    },1000);

},500);