const sections =
document.querySelectorAll(".section-page");

const continueButtons =
document.querySelectorAll(".continue-btn");

const topBtn =
document.querySelector(".top-btn");

const music =
document.getElementById("bg-music");

const musicBtn =
document.getElementById("musicBtn");

const glow =
document.querySelector(".cursor-glow");

/* ========================= */
/* CONFIG */
/* ========================= */

let currentSection = 0;

music.volume = 0.2;

/* ========================= */
/* ACTIVAR PRIMERA */
/* ========================= */

sections[0].classList.add("active");

/* ========================= */
/* CAMBIO CINEMATOGRÁFICO */
/* ========================= */

function showSection(index){

    /* OCULTAR ACTUAL */

    sections.forEach(section => {

        section.classList.remove("active");

    });

    /* MOSTRAR NUEVA */

    setTimeout(() => {

        sections[index]
        .classList.add("active");

    }, 300);

}

/* ========================= */
/* CONTINUAR */
/* ========================= */

continueButtons.forEach(button => {

    button.addEventListener("click", () => {

        playMusic();

        currentSection++;

        if(currentSection < sections.length){

            showSection(currentSection);

        }

    });

});

/* ========================= */
/* VOLVER ARRIBA */
/* ========================= */

topBtn.addEventListener("click", () => {

    currentSection = 0;

    showSection(currentSection);

});

/* ========================= */
/* MÚSICA */
/* ========================= */

function playMusic(){

    music.play();

    musicBtn.classList.add("playing");
    musicBtn.classList.remove("paused");
}

function pauseMusic(){

    music.pause();

    musicBtn.classList.remove("playing");
    musicBtn.classList.add("paused");
}

/* CLICK */

musicBtn.addEventListener("click", () => {

    if(music.paused){

        playMusic();

    }else{

        pauseMusic();

    }

});

/* ========================= */
/* CURSOR GLOW */
/* ========================= */

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

/* ========================= */
/* PARTÍCULAS */
/* ========================= */

tsParticles.load("particles-js", {

    background:{
        color:"transparent"
    },

    particles:{

        number:{
            value:45
        },

        color:{
            value:"#d4af37"
        },

        opacity:{
            value:0.15
        },

        size:{
            value:{
                min:1,
                max:3
            }
        },

        move:{
            enable:true,
            speed:0.5
        }

    }

});