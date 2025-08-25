// Año automático
document.getElementById("year").textContent = new Date().getFullYear();

// --- Modo Oscuro/Claro ---
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Modo Claro" : "Modo Oscuro";
  themeBtn.setAttribute("aria-pressed", isDark);
});

// --- Traducción ---
const translations = {
  es: {
    "site.title": "Teoría Musical",
    "site.rights": "Todos los derechos reservados.",
    "nav.intro": "Introducción",
    "nav.notes": "Notas Musicales",
    "nav.scales": "Escalas",
    "nav.chords": "Acordes",
    "nav.activity": "Actividad",
    "nav.contact": "Contacto",
    "btn.theme": "Modo Oscuro",
    "intro.h2": "¿Qué es la teoría musical?",
    "intro.p": "La teoría musical es el estudio de los elementos fundamentales de la música...",
    "notes.h2": "Notas Musicales",
    "notes.p": "Las notas musicales son los sonidos básicos en la música occidental...",
    "scales.h2": "Escalas Musicales",
    "scales.p": "Una escala musical es una sucesión ordenada de notas...",
    "chords.h2": "Acordes",
    "chords.p": "Los acordes están formados por varias notas...",
    "activity.h2": "Actividad: Ordena las notas musicales",
    "activity.p": "Arrastra y suelta las notas para ordenarlas de forma ascendente:",
    "activity.verify": "Verificar orden",
    "activity.reset": "🔄 Reiniciar",
    "contact.h2": "Contacto",
    "contact.p": "¿Tienes dudas o sugerencias? Envíanos un mensaje:",
    "contact.nameLabel": "Nombre",
    "contact.emailLabel": "Correo electrónico",
    "contact.messageLabel": "Mensaje",
    "contact.send": "Enviar",
  },
  en: {
    "site.title": "Music Theory",
    "site.rights": "All rights reserved.",
    "nav.intro": "Introduction",
    "nav.notes": "Musical Notes",
    "nav.scales": "Scales",
    "nav.chords": "Chords",
    "nav.activity": "Activity",
    "nav.contact": "Contact",
    "btn.theme": "Dark Mode",
    "intro.h2": "What is music theory?",
    "intro.p": "Music theory is the study of the fundamental elements of music...",
    "notes.h2": "Musical Notes",
    "notes.p": "Musical notes are the basic sounds in Western music...",
    "scales.h2": "Musical Scales",
    "scales.p": "A musical scale is an ordered sequence of notes...",
    "chords.h2": "Chords",
    "chords.p": "Chords are formed by several notes played at the same time...",
    "activity.h2": "Activity: Order the musical notes",
    "activity.p": "Drag and drop the notes to order them ascending:",
    "activity.verify": "Check order",
    "activity.reset": "🔄 Reset",
    "contact.h2": "Contact",
    "contact.p": "Do you have questions or suggestions? Send us a message:",
    "contact.nameLabel": "Name",
    "contact.emailLabel": "Email",
    "contact.messageLabel": "Message",
    "contact.send": "Send",
  },
};

const langSelect = document.getElementById("lang");
function translate(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}
langSelect.addEventListener("change", (e) => translate(e.target.value));

// --- Actividad Notas ---
const listaNotas = document.getElementById("nota-lista");
const verificarBtn = document.getElementById("verificar-btn");
const reiniciarBtn = document.getElementById("reiniciar-btn");
const resultado = document.getElementById("resultado");

const ordenCorrecto = ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"];
const notaIcono = "🎵";
let draggedItem = null;

function barajar(array) {
  const copia = [...array];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}
function renderizarNotas(notas) {
  listaNotas.innerHTML = "";
  notas.forEach((nota) => {
    const li = document.createElement("li");
    li.textContent = `${nota} ${notaIcono}`;
    li.setAttribute("draggable", true);
    listaNotas.appendChild(li);

    li.addEventListener("dragstart", () => {
      draggedItem = li;
      li.classList.add("dragging");
    });
    li.addEventListener("dragend", () => {
      draggedItem = null;
      li.classList.remove("dragging");
    });
    li.addEventListener("dragover", (e) => {
      e.preventDefault();
      const bounding = li.getBoundingClientRect();
      const offset = e.clientY - bounding.top;
      if (offset > bounding.height / 2) {
        li.after(draggedItem);
      } else {
        li.before(draggedItem);
      }
    });
  });
}
function reiniciarActividad() {
  renderizarNotas(barajar(ordenCorrecto));
  resultado.textContent = "";
}
verificarBtn.addEventListener("click", () => {
  const items = Array.from(listaNotas.children);
  const notasUsuario = items.map((li) => li.textContent.replace(notaIcono, "").trim());
  let todoCorrecto = true;
  items.forEach((li, i) => {
    li.classList.remove("incorrecto");
    if (notasUsuario[i] !== ordenCorrecto[i]) {
      li.classList.add("incorrecto");
      todoCorrecto = false;
    }
  });
  resultado.textContent = todoCorrecto ? "✅ ¡Correcto!" : "❌ El orden no es correcto.";
  resultado.style.color = todoCorrecto ? "green" : "red";
});
reiniciarBtn.addEventListener("click", reiniciarActividad);
reiniciarActividad();

// --- Formulario ---
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  alert(`Gracias por tu mensaje, ${name}!`);
  form.reset();
});
