const jugador = {
    vida: 100,

    subirVida() {
        if (this.vida < 100) {
            this.vida += 10;
            if (this.vida > 100) this.vida = 100;
        }
        actualizarDOM();
    },

    bajarVida() {
        if (this.vida > 0) {
            this.vida -= 10;
            if (this.vida < 0) this.vida = 0;
        }
        actualizarDOM();
    }
};

const vidaBarra = document.getElementById("vidaBarra");
const vidaTexto = document.getElementById("vidaTexto");

function actualizarDOM() {
    vidaTexto.textContent = jugador.vida;
    vidaBarra.style.width = jugador.vida + "%";

    if (jugador.vida > 60) {
        vidaBarra.style.background = "green";
    } else if (jugador.vida > 30) {
        vidaBarra.style.background = "orange";
    } else {
        vidaBarra.style.background = "red";
    }

    if (jugador.vida === 0) {
        alert("El jugador ha muerto");
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        jugador.subirVida();
    }
    if (e.key === "ArrowDown") {
        jugador.bajarVida();
    }
});
