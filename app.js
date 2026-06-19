
// buscar pokemon index.html
async function buscarPokemon() {
  const numInput = document.getElementById("numero");
  const screen = document.getElementById("screen");

  if (!numInput || !screen) return;

  const num = numInput.value;

  if (!num) {
    screen.innerHTML = "<p>Ingresá un número</p>";
    return;
  }

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${num}`);
    const p = await res.json();

    screen.innerHTML = `
      <h2 style="text-transform:capitalize;">${p.name}</h2>
      <img src="${p.sprites.front_default}">
      <p><strong>ID:</strong> ${p.id}</p>
      <p><strong>Tipo:</strong> ${p.types.map(t=>t.type.name).join(", ")}</p>
      <button onclick="reiniciar()">🔄 Buscar otro</button>
    `;
  } catch (error) {
    screen.innerHTML = `<p>❌ Pokémon no encontrado</p>`;
  }
}

// reiniciar pantalla
function reiniciar() {
  window.location.reload();
}

// navegacion
function irLista() {
  window.location.href = "lista.html";
}

function volver() {
  window.location.href = "index.html";
}

// cargar lista html
async function cargarLista() {
  const cont = document.getElementById("lista");

  // Evita ejecutar si no estás en lista.html
  if (!cont) return;

  cont.innerHTML = "<p style='text-align:center;'>Cargando Pokémon...</p>";

  try {
    let fragment = document.createDocumentFragment();

    for (let i = 1; i <= 151; i++) {
      let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
      let p = await res.json();

      let div = document.createElement("div");
      div.className = "card";
      div.setAttribute("data-id", "#" + p.id);

      div.innerHTML = `
        <img src="${p.sprites.front_default}">
        <p>${p.name}</p>
      `;

      fragment.appendChild(div);
    }

    cont.innerHTML = "";
    cont.appendChild(fragment);

  } catch (error) {
    cont.innerHTML = "<p>Error cargando Pokémon</p>";
  }
}

// iniciar
cargarLista();