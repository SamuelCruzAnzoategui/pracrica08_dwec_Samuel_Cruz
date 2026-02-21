class Personaje {
  constructor(nombre, fase, divID) {
    this.nombre = nombre;
    this.fase = fase;
    this.div = document.getElementById(divID);
    console.log(`Se ha creado ${this.nombre} con fase ${this.fase}`);
  }

  salta(altura) {
    console.log(`${this.nombre} salta ${altura} metros`);
  }

  ataca(objetivo, poder) {
    console.log(`${this.nombre} ataca a ${objetivo.nombre}`);
    objetivo.recibeDanio(poder);
  }

  recibeDanio(danio) {
    this.fase -= danio;
    if (this.fase < 0) this.fase = 0;
    console.log(`${this.nombre} recibe ${danio} de daño. Fase actual: ${this.fase}`);
    this.actualizarColor();
  }

  actualizarColor() {
    if (this.fase <= 0) this.div.style.background = "gray";
  }
}

class Heroe extends Personaje {
  constructor(nombre, fase, divID) {
    super(nombre, fase, divID);
    console.log(`${this.nombre} es un héroe`);
  }

  subeFase(powerup) {
    if (this.fase < 4) {
      this.fase += powerup;
      if (this.fase > 4) this.fase = 4;
      console.log(`${this.nombre} sube a fase ${this.fase}`);
    } else {
      console.log(`${this.nombre} ya está en la fase máxima`);
    }
  }
}

class Villano extends Personaje {
  constructor(nombre, fase, divID) {
    super(nombre, fase, divID);
    console.log(`${this.nombre} es un villano`);
  }

  creaClon(n) {
    for (let i = 0; i < n; i++) {
      clones.push(`Clon ${i} de ${this.nombre}`);
    }
    console.log(`${this.nombre} ha creado ${n} clones`);
  }
}

let clones = [];

const Mario = new Heroe("Mario", 2, "heroe");
const Bowser = new Villano("Bowser", 10, "villano");

document.getElementById("atacar").onclick = () => {
  Mario.ataca(Bowser, 2);
  Bowser.ataca(Mario, 1);
};

document.getElementById("subir").onclick = () => {
  Mario.subeFase(1);
};

document.getElementById("clonar").onclick = () => {
  Bowser.creaClon(2);
};

document.getElementById("estado").onclick = () => {
  alert(`
    Estado del juego:

    Héroe: ${Mario.nombre}
    Fase: ${Mario.fase}

    Villano: ${Bowser.nombre}
    Fase: ${Bowser.fase}
    Clones: ${clones.length}
  `);
};
