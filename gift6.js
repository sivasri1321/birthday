/* =====================================
   GIFT 6 - MAGIC STORY BOOK JAVASCRIPT
===================================== */


// PAGE TURNING SYSTEM

const pages = document.querySelectorAll(".page");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


let currentPage = 0;



function showPage(index){

    pages.forEach((page)=>{

        page.classList.remove("active");

    });


    pages[index].classList.add("active");


    // Button control

    if(index === 0){

        prevBtn.style.display="none";

    }

    else{

        prevBtn.style.display="inline-block";

    }


    if(index === pages.length-1){

        nextBtn.style.display="none";

    }

    else{

        nextBtn.style.display="inline-block";

    }

}



nextBtn.addEventListener("click",()=>{


    if(currentPage < pages.length-1){

        currentPage++;

        showPage(currentPage);

    }

});



prevBtn.addEventListener("click",()=>{


    if(currentPage > 0){

        currentPage--;

        showPage(currentPage);

    }

});


// INITIAL PAGE

showPage(currentPage);




// =====================================
// BIRTHDAY COUNTDOWN
// =====================================


// Change your birthday date here

let birthdayDate = new Date("21 February, 2027 00:00:00").getTime();



function countdown(){


    let now = new Date().getTime();


    let distance = birthdayDate - now;



    let days = Math.floor(
        distance/(1000*60*60*24)
    );


    let hours = Math.floor(
        (distance%(1000*60*60*24))
        /(1000*60*60)
    );


    let minutes = Math.floor(
        (distance%(1000*60*60))
        /(1000*60)
    );


    let seconds = Math.floor(
        (distance%(1000*60))
        /1000
    );



    document.getElementById("days").innerHTML =
    days.toString().padStart(2,"0");


    document.getElementById("hours").innerHTML =
    hours.toString().padStart(2,"0");


    document.getElementById("minutes").innerHTML =
    minutes.toString().padStart(2,"0");


    document.getElementById("seconds").innerHTML =
    seconds.toString().padStart(2,"0");



    if(distance < 0){


        document.getElementById("birthdayMessage")
        .innerHTML =
        "🎂 Happy Birthday My Special Person 💙";


    }


}



setInterval(countdown,1000);

countdown();





// =====================================
// MAGICAL FLOATING PARTICLES
// =====================================


const particleBox =
document.getElementById("particles");



function createParticle(){


    let particle =
    document.createElement("span");


    particle.innerHTML="✨";


    particle.style.position="absolute";


    particle.style.left =
    Math.random()*100+"%";


    particle.style.top =
    "100%";


    particle.style.fontSize =
    (Math.random()*20+10)+"px";


    particle.style.opacity =
    Math.random();



    particle.style.animation =
    "float 6s linear";



    particleBox.appendChild(particle);



    setTimeout(()=>{

        particle.remove();

    },6000);


}



setInterval(createParticle,500);





// =====================================
// BACKGROUND MUSIC
// =====================================


const music =
document.getElementById("bgMusic");



document.body.addEventListener(
"click",
()=>{


    if(music.paused){

        music.play();

    }


},
{once:true}

);