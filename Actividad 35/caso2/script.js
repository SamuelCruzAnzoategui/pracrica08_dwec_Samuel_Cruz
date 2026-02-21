const bingus = {
    x: 200,
    y: 200,
    elemento: document.getElementById("bingus")
}

let posX = 200;
let posY = 200;

bingus.elemento.style.left = posX + "px";
bingus.elemento.style.top = posY + "px";

function teletransportar() {
    posX = Math.random() * (window.innerWidth - 80);
    posY = Math.random() * (window.innerHeight - 80);

    bingus.elemento.style.left = posX + "px";
    bingus.elemento.style.top = posY + "px";
}

bingus.elemento.addEventListener("click", teletransportar);