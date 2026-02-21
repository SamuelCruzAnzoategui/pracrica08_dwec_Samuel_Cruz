class Personaje {
  constructor(nombre, vida, ataques) {
    this.nombre = nombre;
    this.vida = vida;
    this.vidaMax = vida;
    this.ataques = ataques;
  }

  atacar(indiceAtaque, objetivo) {
    const ataque = this.ataques[indiceAtaque];
    objetivo.recibirDanio(ataque.danio);
    return `${this.nombre} usa ${ataque.nombre} y causa ${ataque.danio} de daño`;
  }

  recibirDanio(danio) {
    this.vida -= danio;
    if (this.vida < 0) this.vida = 0;
  }

  estaVivo() {
    return this.vida > 0;
  }
}

class Heroe extends Personaje {
  constructor(nombre, vida, ataques, poderHeroe) {
    super(nombre, vida, ataques);
    this.poderHeroe = poderHeroe;
  }
}

class Villano extends Personaje {
  constructor(nombre, vida, ataques, poderVillano) {
    super(nombre, vida, ataques);
    this.poderVillano = poderVillano;
  }
}

const heroes = [
  new Heroe("Guerrero solar", 100, [
    { nombre: "Espadazo", danio: 10 },
    { nombre: "Patada", danio: 8 },
    { nombre: "Golpe solar (Especial)", danio: 20 }
  ], "Luz"),

  new Heroe("Maga blanca", 90, [
    { nombre: "Orbe mágico", danio: 12 },
    { nombre: "Rayo", danio: 10 },
    { nombre: "Tormenta arcana (Especial)", danio: 22 }
  ], "Magia"),

  new Heroe("Titán", 120, [
    { nombre: "Puñetazo", danio: 15 },
    { nombre: "Pisotón", danio: 12 },
    { nombre: "Impacto sísmico (Especial)", danio: 25 }
  ], "Fuerza")
];

const villanos = [
  new Villano("Sombra", 95, [
    { nombre: "Cuchilla oscura", danio: 10 },
    { nombre: "Veneno", danio: 9 },
    { nombre: "Maldición mortal (Especial)", danio: 21 }
  ], "Oscuridad"),

  new Villano("Destructor", 110, [
    { nombre: "Martillazo", danio: 14 },
    { nombre: "Carga", danio: 13 },
    { nombre: "Golpe aniquilador (Especial)", danio: 24 }
  ], "Caos"),

  new Villano("Bruja roja", 85, [
    { nombre: "Fuego oscuro", danio: 11 },
    { nombre: "Ritual", danio: 10 },
    { nombre: "Llama infernal (Especial)", danio: 23 }
  ], "Fuego")
];

let heroeActual = null;
let villanoActual = null;
let turnoHeroe = true;

const juegoDiv = document.getElementById("juego");

function renderSeleccion() {
  juegoDiv.innerHTML = `
    <h2>Selecciona tu héroe</h2>
    <div>
      ${heroes.map((h, i) => `
        <div class="carta heroe">
          <h3>${h.nombre}</h3>
          <p>Vida: ${h.vida}</p>
          <p>Poder: ${h.poderHeroe}</p>
          <button onclick="seleccionarHeroe(${i})">
            Elegir
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function seleccionarHeroe(indice) {
  heroeActual = heroes[indice];
  villanoActual = villanos[Math.floor(Math.random() * villanos.length)];
  turnoHeroe = true;
  renderCombate();
}

function renderCombate() {
  juegoDiv.innerHTML = `
    <div class="carta heroe">
      <h2>${heroeActual.nombre}</h2>
      <p>Vida: ${heroeActual.vida} / ${heroeActual.vidaMax}</p>
      ${heroeActual.ataques.map((a, i) => 
        `<button onclick="atacar(${i})" ${!turnoHeroe ? "disabled" : ""}>
          ${a.nombre}
        </button>`
      ).join("")}
    </div>

    <div class="carta villano">
      <h2>${villanoActual.nombre}</h2>
      <p>Vida: ${villanoActual.vida} / ${villanoActual.vidaMax}</p>
    </div>

    <div class="log" id="log"></div>
  `;
}

function atacar(indice) {
  if (!turnoHeroe) return;

  const mensaje = heroeActual.atacar(indice, villanoActual);
  turnoHeroe = false;
  renderCombate();
  document.getElementById("log").innerText = mensaje;

  if (!villanoActual.estaVivo()) {
    document.getElementById("log").innerText += " ¡Ganaste!";
    juegoDiv.querySelectorAll("button").forEach(btn => btn.disabled = true);
    return;
  }

  setTimeout(turnoVillano, 1000);
}

function turnoVillano() {
  const ataqueRandom = Math.floor(Math.random() * villanoActual.ataques.length);
  const mensaje = villanoActual.atacar(ataqueRandom, heroeActual);

  turnoHeroe = true;
  renderCombate();
  document.getElementById("log").innerText = mensaje;

  if (!heroeActual.estaVivo()) {
    document.getElementById("log").innerText += " ¡Perdiste!";
    juegoDiv.querySelectorAll("button").forEach(btn => btn.disabled = true);
    return;
  }
}

renderSeleccion();