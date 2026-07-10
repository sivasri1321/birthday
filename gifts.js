/* ==========================================
        GIFTS PAGE JAVASCRIPT
========================================== */

// ==========================================
// GET ALL GIFT BOXES
// ==========================================

const giftBoxes = document.querySelectorAll(".gift-box");

// ==========================================
// CLICK EVENT
// ==========================================

giftBoxes.forEach(function(box){

    box.addEventListener("click",function(){

        // Disable multiple clicks

        giftBoxes.forEach(function(item){

            item.style.pointerEvents="none";

        });

        // Box Animation

        box.style.transform="translateY(-15px) scale(0.92)";

        // Open Lid

        const lid = box.querySelector(".lid");

        lid.style.transform="translateY(-28px) rotate(-15deg)";

        // Glow

        box.style.boxShadow="0 0 40px rgba(66,165,245,.9)";

        // Sparkles

        createSparkles(box);

        // Open Page

        setTimeout(function(){

            const page = box.getAttribute("data-link");

            window.location.href = page;

        },1000);

    });

});

// ==========================================
// SPARKLE EFFECT
// ==========================================

function createSparkles(box){

    for(let i=0;i<25;i++){

        const sparkle=document.createElement("span");

        sparkle.classList.add("sparkle");

        sparkle.style.left=Math.random()*220+"px";

        sparkle.style.top=Math.random()*180+"px";

        sparkle.style.animationDelay=(Math.random()*0.5)+"s";

        box.appendChild(sparkle);

        setTimeout(function(){

            sparkle.remove();

        },1000);

    }

}

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================

window.addEventListener("load",function(){

    document.body.style.opacity="0";

    document.body.style.transition="opacity .8s";

    setTimeout(function(){

        document.body.style.opacity="1";

    },100);

});