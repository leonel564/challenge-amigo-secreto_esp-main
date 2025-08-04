const listaAmigos = [];
const listaHTML = document.getElementById("listaAmigos");
const resultadoHTML = document.getElementById("resultado");

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);

    // Mostrar en la lista
    const li = document.createElement("li");
    li.textContent = nombre;
    listaHTML.appendChild(li);

    input.value = ""; // Limpiar campo
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    // Escoger un nombre al azar
    const indice = Math.floor(Math.random() * listaAmigos.length);
    const amigo = listaAmigos[indice];

    resultadoHTML.innerHTML = `<li>🎉 ¡El amigo secreto es: <strong>${amigo}</strong>!</li>`;
}
