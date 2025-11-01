// ==========================
// JUEGO "¡CUIDA AL MINISTRO!"
// ==========================
const preguntas = [
  {
    texto: "¿Qué significa cuidar de los ministros de Dios?",
    opciones: [
      { texto: "Ignorarlos", correcta: false },
      { texto: "Orar y ayudarles", correcta: true },
      { texto: "Criticarlos", correcta: false }
    ]
  },
  {
    texto: "¿Qué ciudad ayudó mucho al apóstol Pablo?",
    opciones: [
      { texto: "Filipos", correcta: true },
      { texto: "Roma", correcta: false },
      { texto: "Jerusalén", correcta: false }
    ]
  },
  {
    texto: "¿Qué mujer preparó una habitación para el profeta Eliseo?",
    opciones: [
      { texto: "María", correcta: false },
      { texto: "Sunamita", correcta: true },
      { texto: "Débora", correcta: false }
    ]
  },
  {
    texto: "¿Qué dice 2 Corintios 9:7 que Dios ama?",
    opciones: [
      { texto: "Al dador alegre", correcta: true },
      { texto: "Al que se queja", correcta: false },
      { texto: "Al que guarda todo", correcta: false }
    ]
  },
  {
    texto: "¿Qué hizo Dios con la mujer Sunamita?",
    opciones: [
      { texto: "Le dio un hijo", correcta: true },
      { texto: "Le regaló oro", correcta: false },
      { texto: "Le dio una casa", correcta: false }
    ]
  },
  {
    texto: "¿Por qué Pablo estaba agradecido con los filipenses?",
    opciones: [
      { texto: "Porque le enviaron comida y ayuda", correcta: true },
      { texto: "Porque le ignoraron", correcta: false },
      { texto: "Porque le visitaron poco", correcta: false }
    ]
  },
  {
    texto: "¿Qué pasa cuando ayudamos a los ministros?",
    opciones: [
      { texto: "Perdemos", correcta: false },
      { texto: "Dios nos bendice", correcta: true },
      { texto: "Nos castiga", correcta: false }
    ]
  },
  {
    texto: "¿Qué ejemplo enseñó Jesús sobre la provisión?",
    opciones: [
      { texto: "El pan de cada día", correcta: true },
      { texto: "El mar Rojo", correcta: false },
      { texto: "Las plagas de Egipto", correcta: false }
    ]
  }
];

// ==========================
// VARIABLES Y ELEMENTOS
// ==========================
let indice = 0;
let bendiciones = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

// ==========================
// FUNCIONES PRINCIPALES
// ==========================
function mezclar(array) {
  return array.sort(() => Math.random() - 0.5);
}

function mostrarPregunta() {
  const actual = preguntas[indice];
  questionEl.textContent = actual.texto;
  optionsEl.innerHTML = "";

  const opcionesMezcladas = mezclar([...actual.opciones]);
  opcionesMezcladas.forEach(op => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = op.texto;
    btn.addEventListener("click", () => verificarRespuesta(btn, op.correcta));
    optionsEl.appendChild(btn);
  });
}

function verificarRespuesta(boton, esCorrecta) {
  const botones = document.querySelectorAll(".option");
  botones.forEach(b => b.style.pointerEvents = "none");

  if (esCorrecta) {
    boton.classList.add("correct");
    bendiciones++;
  } else {
    boton.classList.add("wrong");
  }

  scoreEl.textContent = "Bendiciones: " + bendiciones;
}

nextBtn.addEventListener("click", () => {
  indice++;
  if (indice < preguntas.length) {
    mostrarPregunta();
  } else {
    mostrarFinal();
  }
});

function mostrarFinal() {
  questionEl.textContent = "🎉 ¡Has terminado el juego!";
  optionsEl.innerHTML = `
    <p>Has ganado ${bendiciones} bendiciones.</p>
    <p>Dios cuida a quienes cuidan de sus siervos 💛</p>
    <button onclick="reiniciarJuego()">Reiniciar</button>
  `;
  nextBtn.style.display = "none";
}

function reiniciarJuego() {
  indice = 0;
  bendiciones = 0;
  scoreEl.textContent = "Bendiciones: 0";
  nextBtn.style.display = "block";
  mostrarPregunta();
}

// ==========================
// INICIO
// ==========================
mostrarPregunta();
