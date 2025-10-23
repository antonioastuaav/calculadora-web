let pantalla = document.getElementById('pantalla');

function agregar(valor) {
  pantalla.value += valor;
}

function limpiar() {
  pantalla.value = '';
}

function raizCuadrada() {
  const valor = parseFloat(pantalla.value);
  if (isNaN(valor)) {
    alert("Ingrese un número válido");
    return;
  }
  pantalla.value = Math.sqrt(valor);
}

async function calcular() {
  try {
    const response = await fetch('http://localhost:3000/calcular', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expresion: pantalla.value })
    });
    const data = await response.json();
    pantalla.value = data.resultado ?? "Error";
  } catch (error) {
    pantalla.value = "Error";
  }
}
