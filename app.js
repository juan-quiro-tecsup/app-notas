const $ = id => document.getElementById(id);
const texto = $("texto"), lista = $("lista"), agregar = $("agregar"), deshacer = $("deshacer");
let notas = [], borrada = null;
try { notas = JSON.parse(localStorage.getItem("notas")) || []; } catch (e) {}

function guardar() {
  try { localStorage.setItem("notas", JSON.stringify(notas)); } catch (e) {}
}
function pintar() {
  lista.textContent = "";
  notas.forEach((nota, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const boton = document.createElement("button");
    span.textContent = nota;
    boton.textContent = "Eliminar";
    boton.className = "eliminar";
    boton.setAttribute("aria-label", "Eliminar nota: " + nota);
    boton.onclick = () => {
      borrada = { nota, i };
      notas.splice(i, 1);
      guardar(); pintar();
      $("mensaje").textContent = "Nota eliminada.";
      deshacer.hidden = false;
      deshacer.focus();
    };
    li.append(span, boton);
    lista.append(li);
  });
  $("vacio").hidden = notas.length > 0;
}
texto.addEventListener("input", () => agregar.disabled = !texto.value.trim());
$("formulario").addEventListener("submit", e => {
  e.preventDefault();
  if (!texto.value.trim()) return;
  notas.push(texto.value.trim());
  guardar(); pintar();
  texto.value = "";
  agregar.disabled = true;
  deshacer.hidden = true;
  $("mensaje").textContent = "Nota agregada.";
  texto.focus();
});
deshacer.onclick = () => {
  notas.splice(borrada.i, 0, borrada.nota);
  guardar(); pintar();
  deshacer.hidden = true;
  $("mensaje").textContent = "Nota recuperada.";
  texto.focus();
};
pintar();
