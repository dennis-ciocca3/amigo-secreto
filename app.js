// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor ingrese un nombre");
    return;
  }

  amigos.push(nombre);
  mostrarLista();
  input.value = "";
}

function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agrega al menos un nombre para realizar el sorteo");
    return;
  }

  let indice = Math.floor(Math.random() * amigos.length);
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 Amigo secreto: <strong>${amigos[indice]}</strong></li>`;
}

